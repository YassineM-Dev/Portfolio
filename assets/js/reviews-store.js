/**
 * Shared Client Reviews Store — Yassine Portfolio
 * Backed by Firebase Cloud Firestore + invisible Firebase Anonymous Auth.
 * Enforces strictly ONE permanent, non-deletable review per visitor
 * (server-enforced at /reviews/{uid} + localStorage + Secure cookie guard)
 * and sends a silent owner notification email on new published reviews.
 */
(function () {
  "use strict";

  const FIREBASE_SDK_VERSION = "11.6.0";
  const FIREBASE_CONFIG = {
    apiKey: "AIzaSyBXORn6ibnx8IhjblinAwXolitpUFP_yIE",
    authDomain: "yassine-portfolio-review-857e0.firebaseapp.com",
    projectId: "yassine-portfolio-review-857e0",
    storageBucket: "yassine-portfolio-review-857e0.firebasestorage.app",
    messagingSenderId: "1064891554308",
    appId: "1:1064891554308:web:4af12deb04fee268953351",
  };

  const CACHE_KEY = "yassine_portfolio_reviews_cloud_v3";
  const SUBMITTED_KEY = "yassine_portfolio_my_review_v1";
  const SUBMITTED_COOKIE = "yassine_review_done";
  const COLLECTION_NAME = "reviews";
  const QUERY_LIMIT = 100;

  let cachedItems = readCache();
  let submittedReceipt = readSubmittedReceipt();
  let hasCloudSync = false;
  let dbInstance = null;
  let authInstance = null;
  let firestoreMod = null;
  let authMod = null;
  let currentUid = null;
  let initError = null;
  let lastSubmitAttemptAt = 0;
  const listeners = new Set();

  function readCookieFlag() {
    try {
      return document.cookie
        .split(";")
        .some((c) => c.trim().startsWith(`${SUBMITTED_COOKIE}=1`));
    } catch (e) {
      return false;
    }
  }

  function writeCookieFlag() {
    try {
      const maxAge = 60 * 60 * 24 * 365 * 2;
      const securePart = window.location && window.location.protocol === "https:" ? "; Secure" : "";
      document.cookie = `${SUBMITTED_COOKIE}=1; path=/; max-age=${maxAge}; SameSite=Lax${securePart}`;
    } catch (e) {}
  }

  function clearCookieFlag() {
    try {
      const securePart = window.location && window.location.protocol === "https:" ? "; Secure" : "";
      document.cookie = `${SUBMITTED_COOKIE}=; path=/; max-age=0; SameSite=Lax${securePart}`;
    } catch (e) {}
  }

  function readSubmittedReceipt() {
    try {
      const raw = localStorage.getItem(SUBMITTED_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object" && parsed.submitted === true) {
          return {
            submitted: true,
            id: typeof parsed.id === "string" ? parsed.id.slice(0, 128) : "",
            name: typeof parsed.name === "string" ? parsed.name.trim().slice(0, 80) : "",
            service: typeof parsed.service === "string" ? parsed.service.trim().slice(0, 80) : "",
            rating: parsed.rating ? Math.min(5, Math.max(1, Math.round(Number(parsed.rating) || 5))) : 0,
            comment: typeof parsed.comment === "string" ? parsed.comment.trim().slice(0, 1000) : "",
            date:
              typeof parsed.date === "string" && /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(parsed.date)
                ? parsed.date
                : "",
          };
        }
      }
    } catch (e) {}
    if (readCookieFlag()) {
      return { submitted: true };
    }
    return null;
  }

  function writeSubmittedReceipt(reviewObj) {
    const receipt = {
      submitted: true,
      id: reviewObj && reviewObj.id ? String(reviewObj.id) : "",
      name: reviewObj && reviewObj.name ? String(reviewObj.name) : "",
      service: reviewObj && reviewObj.service ? String(reviewObj.service) : "",
      rating: reviewObj && reviewObj.rating ? Number(reviewObj.rating) : 0,
      comment: reviewObj && reviewObj.comment ? String(reviewObj.comment) : "",
      date: reviewObj && reviewObj.date ? String(reviewObj.date) : formatIsoDate(new Date()),
    };
    submittedReceipt = receipt;
    try {
      localStorage.setItem(SUBMITTED_KEY, JSON.stringify(receipt));
    } catch (e) {}
    writeCookieFlag();
  }

  function clearSubmittedReceipt() {
    submittedReceipt = null;
    try {
      localStorage.removeItem(SUBMITTED_KEY);
    } catch (e) {}
    clearCookieFlag();
  }

  function syncStorageState() {
    submittedReceipt = readSubmittedReceipt();
    cachedItems = readCache();
  }

  function readCache() {
    try {
      const raw = localStorage.getItem(CACHE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed.map(normalizeReview).filter(isValidReview) : [];
    } catch (e) {
      return [];
    }
  }

  function writeCache(list) {
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify(list));
    } catch (e) {}
  }

  function notifyListeners() {
    listeners.forEach((fn) => {
      try {
        fn();
      } catch (e) {}
    });
  }

  function formatIsoDate(dateObj) {
    const d = dateObj instanceof Date && !Number.isNaN(dateObj.getTime()) ? dateObj : new Date();
    const yyyy = d.getUTCFullYear();
    const mm = String(d.getUTCMonth() + 1).padStart(2, "0");
    const dd = String(d.getUTCDate()).padStart(2, "0");
    return `${yyyy}-${mm}-${dd}`;
  }

  function getNotificationEmail() {
    const email =
      window.PORTFOLIO_DATA &&
      window.PORTFOLIO_DATA.profile &&
      typeof window.PORTFOLIO_DATA.profile.email === "string"
        ? window.PORTFOLIO_DATA.profile.email.trim()
        : "";
    if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return email;
    return "yassinemami41@gmail.com";
  }

  function notifyOwnerByEmail(review) {
    try {
      if (typeof fetch !== "function" || !review) return;
      const proto = window.location && window.location.protocol;
      const host = window.location && window.location.hostname;
      if (proto !== "https:" && proto !== "http:") return;
      if (!host || host === "localhost" || host === "127.0.0.1") return;

      const recipient = getNotificationEmail();
      if (!recipient) return;

      const rating = Math.min(5, Math.max(1, Math.round(Number(review.rating) || 5)));
      const stars = `${rating} / 5`;

      const formData = new FormData();
      formData.append("_subject", `New Portfolio Review (${stars}) — ${review.name}`);
      formData.append("_template", "table");
      formData.append("_captcha", "false");
      formData.append("Reviewer", review.name);
      formData.append("Rating", stars);
      formData.append("Service", review.service || "Not specified");
      formData.append("Review", review.comment);
      formData.append("Date", review.date || formatIsoDate(new Date()));
      formData.append("Document_ID", review.id || "");
      formData.append("Page", window.location.href);
      formData.append(
        "Manage_Reviews",
        "https://console.firebase.google.com/project/yassine-portfolio-review-857e0/firestore"
      );

      fetch(`https://formsubmit.co/ajax/${recipient}`, {
        method: "POST",
        referrerPolicy: "strict-origin-when-cross-origin",
        headers: {
          Accept: "application/json",
        },
        body: formData,
      }).catch(() => {});
    } catch (e) {}
  }

  function normalizeReview(item) {
    if (!item || typeof item !== "object") return null;
    const rating = Math.min(5, Math.max(1, Math.round(Number(item.rating) || 0)));
    let createdAtMs = Number(item.createdAtMs) || 0;
    if (!createdAtMs && item.createdAt) {
      if (typeof item.createdAt.toMillis === "function") {
        createdAtMs = item.createdAt.toMillis();
      } else if (typeof item.createdAt.seconds === "number") {
        createdAtMs = item.createdAt.seconds * 1000;
      }
    }
    const dateStr =
      typeof item.date === "string" && /^[0-9]{4}-[0-9]{2}-[0-9]{2}$/.test(item.date)
        ? item.date
        : formatIsoDate(createdAtMs ? new Date(createdAtMs) : new Date());

    return {
      id: String(item.id || ""),
      name: String(item.name || "").trim().slice(0, 80),
      service: String(item.service || "").trim().slice(0, 80),
      rating: rating,
      comment: String(item.comment || "").trim().slice(0, 1000),
      date: dateStr,
      createdAtMs: createdAtMs || Date.now(),
    };
  }

  function isValidReview(r) {
    return Boolean(r && r.name && r.comment && r.comment.length >= 2 && r.rating >= 1 && r.rating <= 5);
  }

  async function ensureAnonymousUid() {
    if (!authInstance || !authMod) return null;
    if (authInstance.currentUser && authInstance.currentUser.uid) {
      currentUid = authInstance.currentUser.uid;
      return currentUid;
    }

    const existing = await new Promise((resolve) => {
      const unsub = authMod.onAuthStateChanged(
        authInstance,
        (user) => {
          unsub();
          resolve(user || null);
        },
        () => {
          unsub();
          resolve(null);
        }
      );
    });

    if (existing && existing.uid) {
      currentUid = existing.uid;
      return currentUid;
    }

    const cred = await authMod.signInAnonymously(authInstance);
    currentUid = cred && cred.user ? cred.user.uid : null;
    return currentUid;
  }

  async function checkOwnRemoteReview(uid) {
    if (!uid || !dbInstance || !firestoreMod) return false;
    try {
      const snap = await firestoreMod.getDoc(firestoreMod.doc(dbInstance, COLLECTION_NAME, uid));
      if (snap.exists()) {
        const raw = snap.data({ serverTimestamps: "estimate" }) || {};
        writeSubmittedReceipt({
          id: snap.id,
          name: raw.name,
          service: raw.service,
          rating: raw.rating,
          comment: raw.comment,
          date: raw.date,
        });
        notifyListeners();
        return true;
      }
      if (submittedReceipt && (!submittedReceipt.id || submittedReceipt.id === uid)) {
        clearSubmittedReceipt();
        notifyListeners();
      }
    } catch (err) {
      console.error("Failed checking existing reviewer document:", err);
    }
    return false;
  }

  async function initCloudFirestore() {
    try {
      const [appMod, fsMod, aMod] = await Promise.all([
        import(`https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-app.js`),
        import(`https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-firestore.js`),
        import(`https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-auth.js`),
      ]);

      const app =
        appMod.getApps().length > 0 ? appMod.getApps()[0] : appMod.initializeApp(FIREBASE_CONFIG);
      const db = fsMod.getFirestore(app);
      const auth = aMod.getAuth(app);

      dbInstance = db;
      authInstance = auth;
      firestoreMod = fsMod;
      authMod = aMod;

      const reviewsQuery = fsMod.query(
        fsMod.collection(db, COLLECTION_NAME),
        fsMod.orderBy("createdAt", "desc"),
        fsMod.limit(QUERY_LIMIT)
      );

      fsMod.onSnapshot(
        reviewsQuery,
        (snapshot) => {
          const fresh = [];
          let foundOwn = false;
          snapshot.forEach((docSnap) => {
            const raw = docSnap.data({ serverTimestamps: "estimate" }) || {};
            const norm = normalizeReview({
              id: docSnap.id,
              name: raw.name,
              service: raw.service,
              rating: raw.rating,
              comment: raw.comment,
              date: raw.date,
              createdAt: raw.createdAt,
            });
            if (isValidReview(norm)) {
              fresh.push(norm);
              if (currentUid && docSnap.id === currentUid) {
                foundOwn = true;
                writeSubmittedReceipt(norm);
              }
            }
          });

          if (currentUid && !foundOwn && hasCloudSync && submittedReceipt && submittedReceipt.id === currentUid) {
            clearSubmittedReceipt();
          }

          fresh.sort((a, b) => (b.createdAtMs || 0) - (a.createdAtMs || 0));
          cachedItems = fresh;
          hasCloudSync = true;
          writeCache(fresh);
          notifyListeners();
        },
        (err) => {
          initError = err;
          console.error("Firestore reviews listener error:", err);
        }
      );

      try {
        const uid = await ensureAnonymousUid();
        if (uid) {
          await checkOwnRemoteReview(uid);
        }
      } catch (authErr) {
        initError = authErr;
        console.error("Anonymous auth init error:", authErr);
      }

      return true;
    } catch (err) {
      initError = err;
      console.error("Failed to initialize Firestore reviews:", err);
      return false;
    }
  }

  const readyPromise = initCloudFirestore();

  function hasSubmitted() {
    if (submittedReceipt && submittedReceipt.submitted) return true;
    if (readCookieFlag()) {
      submittedReceipt = { submitted: true };
      return true;
    }
    if (currentUid && cachedItems.some((item) => item.id === currentUid)) {
      const mine = cachedItems.find((item) => item.id === currentUid);
      if (mine) writeSubmittedReceipt(mine);
      return true;
    }
    return false;
  }

  function getSubmittedReview() {
    if (!hasSubmitted()) return null;
    if (submittedReceipt && submittedReceipt.comment) return submittedReceipt;
    if (currentUid) {
      const mine = cachedItems.find((item) => item.id === currentUid);
      if (mine) {
        writeSubmittedReceipt(mine);
        return submittedReceipt;
      }
    }
    return submittedReceipt;
  }

  function getAll() {
    const map = new Map();
    const merged = [];

    cachedItems.forEach((item) => {
      if (isValidReview(item) && !map.has(item.id)) {
        map.set(item.id, true);
        merged.push(item);
      }
    });

    const seedItems =
      window.PORTFOLIO_DATA && Array.isArray(window.PORTFOLIO_DATA.reviews)
        ? window.PORTFOLIO_DATA.reviews.map(normalizeReview).filter(isValidReview)
        : [];

    seedItems.forEach((seed) => {
      if (!map.has(seed.id)) {
        map.set(seed.id, true);
        merged.push(seed);
      }
    });

    return merged;
  }

  async function add(entry) {
    if (hasSubmitted()) {
      return { ok: false, reason: "already-submitted" };
    }

    const nowMs = Date.now();
    if (nowMs - lastSubmitAttemptAt < 2500) {
      return { ok: false, reason: "network" };
    }
    lastSubmitAttemptAt = nowMs;

    const rating = Math.round(Number(entry && entry.rating));
    const name = String((entry && entry.name) || "").trim();
    const service = String((entry && entry.service) || "").trim();
    const comment = String((entry && entry.comment) || "").trim();

    if (
      !name ||
      name.length > 80 ||
      service.length > 80 ||
      comment.length < 2 ||
      comment.length > 1000 ||
      !(rating >= 1 && rating <= 5)
    ) {
      return { ok: false, reason: "validation" };
    }

    const initialized = await readyPromise;
    if (!initialized || !dbInstance || !firestoreMod || !authInstance || !authMod) {
      return { ok: false, reason: "network", error: initError };
    }

    let uid = null;
    try {
      uid = await ensureAnonymousUid();
    } catch (authErr) {
      console.error("Failed anonymous sign-in before review publish:", authErr);
      return { ok: false, reason: "network", error: authErr };
    }

    if (!uid) {
      return { ok: false, reason: "network" };
    }

    const alreadyOnServer = await checkOwnRemoteReview(uid);
    if (alreadyOnServer) {
      return { ok: false, reason: "already-submitted" };
    }

    const isoDate = formatIsoDate(new Date());
    const payload = {
      name: name,
      service: service,
      rating: rating,
      comment: comment,
      date: isoDate,
      createdAt: firestoreMod.serverTimestamp(),
    };

    try {
      const reviewRef = firestoreMod.doc(dbInstance, COLLECTION_NAME, uid);
      await firestoreMod.setDoc(reviewRef, payload);

      const publishedReview = {
        id: uid,
        name: name,
        service: service,
        rating: rating,
        comment: comment,
        date: isoDate,
      };
      writeSubmittedReceipt(publishedReview);
      notifyOwnerByEmail(publishedReview);
      notifyListeners();
      return { ok: true, id: uid };
    } catch (err) {
      if (err && err.code === "permission-denied") {
        const existsNow = await checkOwnRemoteReview(uid);
        if (existsNow) {
          return { ok: false, reason: "already-submitted" };
        }
      }
      console.error("Failed to publish review to Firestore:", err);
      return { ok: false, reason: "network", error: err };
    }
  }

  function isOwnReview(reviewId) {
    if (!reviewId) return false;
    const idStr = String(reviewId);
    if (currentUid && idStr === currentUid) return true;
    if (submittedReceipt && submittedReceipt.id && idStr === submittedReceipt.id) return true;
    return false;
  }

  async function deleteOwn() {
    const initialized = await readyPromise;
    if (!initialized || !dbInstance || !firestoreMod || !authInstance || !authMod) {
      return { ok: false, reason: "network", error: initError };
    }

    let uid = null;
    try {
      uid = await ensureAnonymousUid();
    } catch (authErr) {
      console.error("Failed anonymous sign-in before review delete:", authErr);
      return { ok: false, reason: "network", error: authErr };
    }

    if (!uid) {
      return { ok: false, reason: "network" };
    }

    try {
      const reviewRef = firestoreMod.doc(dbInstance, COLLECTION_NAME, uid);
      await firestoreMod.deleteDoc(reviewRef);

      cachedItems = cachedItems.filter((item) => item.id !== uid);
      writeCache(cachedItems);
      clearSubmittedReceipt();
      lastSubmitAttemptAt = 0;
      notifyListeners();
      return { ok: true, id: uid };
    } catch (err) {
      console.error("Failed to delete own review from Firestore:", err);
      return {
        ok: false,
        reason: err && err.code === "permission-denied" ? "forbidden" : "network",
        error: err,
      };
    }
  }

  function subscribe(listener) {
    if (typeof listener !== "function") return function () {};
    listeners.add(listener);
    return function () {
      listeners.delete(listener);
    };
  }

  function getStats(list) {
    const items = Array.isArray(list) ? list : getAll();
    const breakdown = { 5: 0, 4: 0, 3: 0, 2: 0, 1: 0 };
    let total = 0;

    items.forEach((r) => {
      const score = Math.min(5, Math.max(1, Math.round(Number(r.rating) || 1)));
      breakdown[score] += 1;
      total += score;
    });

    const count = items.length;
    const average = count > 0 ? total / count : 0;
    return { count, average, breakdown };
  }

  function starIcon(filled, size) {
    const s = size || 15;
    return `<svg class="star-svg ${filled ? "is-filled" : ""}" width="${s}" height="${s}" viewBox="0 0 24 24" fill="${filled ? "currentColor" : "none"}" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"></polygon></svg>`;
  }

  function renderStars(rating, size) {
    const rounded = Math.round(Number(rating) || 0);
    let html = "";
    for (let i = 1; i <= 5; i++) {
      html += starIcon(i <= rounded, size || 15);
    }
    return `<span class="stars-row" aria-label="${rounded} out of 5 stars">${html}</span>`;
  }

  window.REVIEWS_STORE = Object.freeze({
    CACHE_KEY,
    SUBMITTED_KEY,
    ready: readyPromise,
    isSynced: () => hasCloudSync,
    syncStorageState,
    hasSubmitted,
    getSubmittedReview,
    isOwnReview,
    getAll,
    add,
    deleteOwn,
    subscribe,
    getStats,
    starIcon,
    renderStars,
  });
})();
