/**
 * Shared Client Reviews Store — Yassine Portfolio
 * Backed by Firebase Cloud Firestore (real-time global sync + immutable non-deletable rules).
 * Local storage is used strictly as a read-through cache for instant first paint.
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
  const COLLECTION_NAME = "reviews";
  const QUERY_LIMIT = 100;

  let cachedItems = readCache();
  let hasCloudSync = false;
  let dbInstance = null;
  let firestoreMod = null;
  let initError = null;
  const listeners = new Set();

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

  async function initCloudFirestore() {
    try {
      const [appMod, fsMod] = await Promise.all([
        import(`https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-app.js`),
        import(`https://www.gstatic.com/firebasejs/${FIREBASE_SDK_VERSION}/firebase-firestore.js`),
      ]);

      const app =
        appMod.getApps().length > 0 ? appMod.getApps()[0] : appMod.initializeApp(FIREBASE_CONFIG);
      const db = fsMod.getFirestore(app);
      dbInstance = db;
      firestoreMod = fsMod;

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

      return true;
    } catch (err) {
      initError = err;
      console.error("Failed to initialize Firestore reviews:", err);
      return false;
    }
  }

  const readyPromise = initCloudFirestore();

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
    if (!initialized || !dbInstance || !firestoreMod) {
      return { ok: false, reason: "network", error: initError };
    }

    const payload = {
      name: name,
      service: service,
      rating: rating,
      comment: comment,
      date: formatIsoDate(new Date()),
      createdAt: firestoreMod.serverTimestamp(),
    };

    try {
      const docRef = await firestoreMod.addDoc(
        firestoreMod.collection(dbInstance, COLLECTION_NAME),
        payload
      );
      return { ok: true, id: docRef.id };
    } catch (err) {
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
    STORAGE_KEY: CACHE_KEY,
    STATE_KEY: CACHE_KEY,
    ready: readyPromise,
    isSynced: () => hasCloudSync,
    getAll,
    add,
    subscribe,
    getStats,
    starIcon,
    renderStars,
  };
})();
