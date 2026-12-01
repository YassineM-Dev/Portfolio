/**
 * Shared Client Reviews Store — Yassine Portfolio
 * Backed by Firebase Cloud Firestore + invisible Firebase Anonymous Auth.
 * Enforces strictly ONE permanent review per visitor UID AND per email address
 * (server-enforced via /reviews/{uid} + write-only /reviewEmailLocks/{sha256},
 * with zero email PII stored publicly), plus rating-aware automatic thank-you
 * and owner alert emails.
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

  // Paste your deployed Google Apps Script Web App URL here
  // (from email-mailer/Code.gs deployed under yassinemami41@gmail.com)
  // to send automatic rating-aware thank-you letters FROM yassinemami41@gmail.com.
  const REVIEW_EMAIL_WEBHOOK_URL = "";

  const CACHE_KEY = "yassine_portfolio_reviews_cloud_v3";
  const SUBMITTED_KEY = "yassine_portfolio_my_review_v1";
  const SUBMITTED_COOKIE = "yassine_review_done";
  const COLLECTION_NAME = "reviews";
  const EMAIL_LOCKS_COLLECTION = "reviewEmailLocks";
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

  function readSubmittedReceipt() {
    try {
      const raw = localStorage.getItem(SUBMITTED_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") return parsed;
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

  function isValidEmail(val) {
    return typeof val === "string" && val.length >= 5 && val.length <= 160 && /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(val);
  }

  function sha256FallbackHex(ascii) {
    function rightRotate(value, amount) {
      return (value >>> amount) | (value << (32 - amount));
    }
    const maxWord = Math.pow(2, 32);
    const words = [];
    const bytes = new TextEncoder().encode(ascii);
    const bitLen = bytes.length * 8;
    const hash = [
      0x6a09e667, 0xbb67ae85, 0x3c6ef372, 0xa54ff53a,
      0x510e527f, 0x9b05688c, 0x1f83d9ab, 0x5be0cd19,
    ];
    const k = [
      0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
      0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
      0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
      0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
      0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
      0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
      0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
      0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
    ];

    for (let i = 0; i < bytes.length; i++) {
      words[i >> 2] = (words[i >> 2] || 0) | (bytes[i] << ((3 - (i & 3)) * 8));
    }
    words[bytes.length >> 2] = (words[bytes.length >> 2] || 0) | (0x80 << ((3 - (bytes.length & 3)) * 8));
    const paddedLen = (((bytes.length + 9) + 63) >> 6) * 16;
    while (words.length < paddedLen - 2) words.push(0);
    words.push(Math.floor(bitLen / maxWord));
    words.push(bitLen >>> 0);

    const w = new Array(64);
    for (let j = 0; j < words.length; j += 16) {
      let [a, b, c, d, e, f, g, h] = hash;
      for (let i = 0; i < 64; i++) {
        if (i < 16) {
          w[i] = words[j + i] | 0;
        } else {
          const s0 = rightRotate(w[i - 15], 7) ^ rightRotate(w[i - 15], 18) ^ (w[i - 15] >>> 3);
          const s1 = rightRotate(w[i - 2], 17) ^ rightRotate(w[i - 2], 19) ^ (w[i - 2] >>> 10);
          w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
        }
        const S1 = rightRotate(e, 6) ^ rightRotate(e, 11) ^ rightRotate(e, 25);
        const ch = (e & f) ^ (~e & g);
        const temp1 = (h + S1 + ch + k[i] + w[i]) | 0;
        const S0 = rightRotate(a, 2) ^ rightRotate(a, 13) ^ rightRotate(a, 22);
        const maj = (a & b) ^ (a & c) ^ (b & c);
        const temp2 = (S0 + maj) | 0;

        h = g;
        g = f;
        f = e;
        e = (d + temp1) | 0;
        d = c;
        c = b;
        b = a;
        a = (temp1 + temp2) | 0;
      }
      hash[0] = (hash[0] + a) | 0;
      hash[1] = (hash[1] + b) | 0;
      hash[2] = (hash[2] + c) | 0;
      hash[3] = (hash[3] + d) | 0;
      hash[4] = (hash[4] + e) | 0;
      hash[5] = (hash[5] + f) | 0;
      hash[6] = (hash[6] + g) | 0;
      hash[7] = (hash[7] + h) | 0;
    }

    return hash.map((v) => (v >>> 0).toString(16).padStart(8, "0")).join("");
  }

  async function sha256Hex(str) {
    try {
      if (window.crypto && window.crypto.subtle && typeof window.crypto.subtle.digest === "function") {
        const encoded = new TextEncoder().encode(str);
        const digest = await window.crypto.subtle.digest("SHA-256", encoded);
        return Array.from(new Uint8Array(digest))
          .map((b) => b.toString(16).padStart(2, "0"))
          .join("");
      }
    } catch (e) {}
    return sha256FallbackHex(str);
  }

  function getNotificationEmail() {
    const email =
      window.PORTFOLIO_DATA &&
      window.PORTFOLIO_DATA.profile &&
      typeof window.PORTFOLIO_DATA.profile.email === "string"
        ? window.PORTFOLIO_DATA.profile.email.trim()
        : "";
    if (isValidEmail(email)) return email;
    return "yassinemami41@gmail.com";
  }

  function notifyReviewMailer(review, reviewerEmail, lang) {
    try {
      if (typeof fetch !== "function" || !review) return;
      const proto = window.location && window.location.protocol;
      const host = window.location && window.location.hostname;
      if (proto !== "https:" && proto !== "http:") return;
      if (!host || host === "localhost" || host === "127.0.0.1") return;

      const webhookUrl = REVIEW_EMAIL_WEBHOOK_URL.trim();
      if (webhookUrl) {
        // Primary path: Google Apps Script Web App sends tailored thank-you / improvement
        // auto-reply directly FROM yassinemami41@gmail.com + owner alert.
        fetch(webhookUrl, {
          method: "POST",
          headers: {
            "Content-Type": "text/plain;charset=utf-8",
          },
          body: JSON.stringify({
            docId: review.id || "",
            email: reviewerEmail || "",
            lang: lang === "fr" ? "fr" : "en",
            pageUrl: window.location.href,
          }),
        }).catch(() => {});
        return;
      }

      // Fallback path before Apps Script URL is connected: owner alert via FormSubmit
      const recipient = getNotificationEmail();
      if (!recipient) return;

      const rating = Math.min(5, Math.max(1, Math.round(Number(review.rating) || 5)));
      const stars = `${rating} / 5`;

      const formData = new FormData();
      formData.append("_subject", `New Portfolio Review (${stars}) — ${review.name}`);
      formData.append("_template", "table");
      formData.append("_captcha", "false");
      formData.append("Reviewer", review.name);
      formData.append("Reviewer_Email", reviewerEmail || "Not provided");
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
                writeSubmittedReceipt(norm);
              }
            }
          });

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
    const email = String((entry && entry.email) || "").trim().toLowerCase();
    const service = String((entry && entry.service) || "").trim();
    const comment = String((entry && entry.comment) || "").trim();
    const lang = entry && entry.lang === "fr" ? "fr" : "en";

    if (
      !name ||
      name.length > 80 ||
      !isValidEmail(email) ||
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

    const emailHash = await sha256Hex(email);
    const isoDate = formatIsoDate(new Date());
    const nowTimestamp = firestoreMod.serverTimestamp();

    const payload = {
      name: name,
      service: service,
      rating: rating,
      comment: comment,
      date: isoDate,
      createdAt: nowTimestamp,
    };

    const emailLockPayload = {
      uid: uid,
      createdAt: nowTimestamp,
    };

    try {
      const batch = firestoreMod.writeBatch(dbInstance);
      const reviewRef = firestoreMod.doc(dbInstance, COLLECTION_NAME, uid);
      const emailLockRef = firestoreMod.doc(dbInstance, EMAIL_LOCKS_COLLECTION, emailHash);

      batch.set(reviewRef, payload);
      batch.set(emailLockRef, emailLockPayload);
      await batch.commit();

      const publishedReview = {
        id: uid,
        name: name,
        service: service,
        rating: rating,
        comment: comment,
        date: isoDate,
      };
      writeSubmittedReceipt(publishedReview);
      notifyReviewMailer(publishedReview, email, lang);
      notifyListeners();
      return { ok: true, id: uid };
    } catch (err) {
      if (err && err.code === "permission-denied") {
        const existsNow = await checkOwnRemoteReview(uid);
        if (existsNow) {
          return { ok: false, reason: "already-submitted" };
        }
        return { ok: false, reason: "email-already-used" };
      }
      console.error("Failed to publish review to Firestore:", err);
      return { ok: false, reason: "network", error: err };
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

  window.REVIEWS_STORE = {
    CACHE_KEY,
    SUBMITTED_KEY,
    STORAGE_KEY: CACHE_KEY,
    STATE_KEY: CACHE_KEY,
    ready: readyPromise,
    isSynced: () => hasCloudSync,
    hasSubmitted,
    getSubmittedReview,
    getAll,
    add,
    subscribe,
    getStats,
    starIcon,
    renderStars,
  };
})();
