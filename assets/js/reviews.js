(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  const STORE = window.REVIEWS_STORE;
  if (!DATA || !STORE) return;

  const IS_DIRECT_PAGE = document.body && document.body.dataset.directReview === "true";
  const DIRECT_REVIEW_URL = "https://yassinem-dev.github.io/Portfolio/review/";

  const UI_STRINGS = {
    en: {
      "reviewsPage.pageTitle": "Client Reviews — Yassine",
      "reviewsPage.directPageTitle": "Leave a Review — Yassine",
      "reviewsPage.back": "Back to Portfolio",
      "reviewsPage.kicker": "Client Feedback",
      "reviewsPage.title": "All Client Reviews",
      "reviewsPage.directHeading": "Leave a Review",
      "reviewsPage.directSubtitle":
        "Share your experience working with Yassine. Published reviews are visible to everyone, and you can delete and replace yours anytime.",
      "reviewsPage.directFormTitle": "Rate Your Experience",
      "reviewsPage.copyLink": "Copy Review Link",
      "reviewsPage.linkCopied": "Link Copied",
      "reviewsPage.leaveBtn": "Leave a Review",
      "reviewsPage.ratingLabel": "Rating (1 to 5 stars)",
      "reviewsPage.nameLabel": "Your Name",
      "reviewsPage.serviceLabel": "Service (optional)",
      "reviewsPage.commentLabel": "Your Review",
      "reviewsPage.namePlaceholder": "Your name",
      "reviewsPage.servicePlaceholder": "PC Optimiser, Video Editing, Dev, Discord Setup, PC Analyser...",
      "reviewsPage.commentPlaceholder": "Share your experience...",
      "reviewsPage.submit": "Submit Review",
      "reviewsPage.publishing": "Publishing...",
      "reviewsPage.cancel": "Cancel",
      "reviewsPage.error": "Please select 1–5 stars, enter your name, and write at least 2 characters.",
      "reviewsPage.networkError": "Could not publish right now. Please check your connection and try again.",
      "reviewsPage.saved": "Review published for everyone.",
      "reviewsPage.alreadyTitle": "Thank you for your review",
      "reviewsPage.alreadyBadge": "1 / 1 Submitted",
      "reviewsPage.alreadySubmitted":
        "You have already published your review. You can delete it anytime to write a new one.",
      "reviewsPage.deleteOwn": "Delete & Write New",
      "reviewsPage.deleteShort": "Delete",
      "reviewsPage.confirmDelete": "Confirm Delete",
      "reviewsPage.deleting": "Deleting...",
      "reviewsPage.deleted": "Your previous review was deleted. You can now publish a new one.",
      "reviewsPage.deleteError": "Could not delete your review right now. Please try again.",
      "reviewsPage.yourReview": "Your review",
      "reviewsPage.submittedBtn": "Review Submitted",
      "reviewsPage.all": "All",
      "reviewsPage.reviewSingular": "review",
      "reviewsPage.reviewPlural": "reviews",
      "reviewsPage.emptyTitle": "No reviews yet",
      "reviewsPage.emptyDesc": "Click “Leave a Review” above to publish the first 1–5 star rating.",
      "reviewsPage.emptyFilterTitle": "No reviews with this rating",
      "reviewsPage.emptyFilterDesc": "Try selecting another star filter or view all reviews.",
    },
    fr: {
      "reviewsPage.pageTitle": "Avis clients — Yassine",
      "reviewsPage.directPageTitle": "Laisser un avis — Yassine",
      "reviewsPage.back": "Retour au portfolio",
      "reviewsPage.kicker": "Retours clients",
      "reviewsPage.title": "Tous les avis clients",
      "reviewsPage.directHeading": "Laisser un avis",
      "reviewsPage.directSubtitle":
        "Partagez votre expérience avec Yassine. Les avis publiés sont visibles par tous, et vous pouvez supprimer et remplacer le vôtre à tout moment.",
      "reviewsPage.directFormTitle": "Évaluez votre expérience",
      "reviewsPage.copyLink": "Copier le lien d'avis",
      "reviewsPage.linkCopied": "Lien copié",
      "reviewsPage.leaveBtn": "Laisser un avis",
      "reviewsPage.ratingLabel": "Note (1 à 5 étoiles)",
      "reviewsPage.nameLabel": "Votre nom",
      "reviewsPage.serviceLabel": "Service (optionnel)",
      "reviewsPage.commentLabel": "Votre avis",
      "reviewsPage.namePlaceholder": "Votre nom",
      "reviewsPage.servicePlaceholder": "Optimisation PC, Montage, Dev, Serveur Discord, Analyse PC...",
      "reviewsPage.commentPlaceholder": "Partagez votre expérience...",
      "reviewsPage.submit": "Publier l'avis",
      "reviewsPage.publishing": "Publication...",
      "reviewsPage.cancel": "Annuler",
      "reviewsPage.error": "Veuillez choisir 1 à 5 étoiles, saisir votre nom et écrire au moins 2 caractères.",
      "reviewsPage.networkError": "Impossible de publier pour le moment. Vérifiez votre connexion et réessayez.",
      "reviewsPage.saved": "Avis publié pour tout le monde.",
      "reviewsPage.alreadyTitle": "Merci pour votre avis",
      "reviewsPage.alreadyBadge": "1 / 1 Publié",
      "reviewsPage.alreadySubmitted":
        "Vous avez déjà publié votre avis. Vous pouvez le supprimer à tout moment pour en publier un nouveau.",
      "reviewsPage.deleteOwn": "Supprimer et réécrire",
      "reviewsPage.deleteShort": "Supprimer",
      "reviewsPage.confirmDelete": "Confirmer",
      "reviewsPage.deleting": "Suppression...",
      "reviewsPage.deleted": "Votre ancien avis a été supprimé. Vous pouvez maintenant en publier un nouveau.",
      "reviewsPage.deleteError": "Impossible de supprimer votre avis pour le moment. Réessayez.",
      "reviewsPage.yourReview": "Votre avis",
      "reviewsPage.submittedBtn": "Avis publié",
      "reviewsPage.all": "Tous",
      "reviewsPage.reviewSingular": "avis",
      "reviewsPage.reviewPlural": "avis",
      "reviewsPage.emptyTitle": "Aucun avis pour le moment",
      "reviewsPage.emptyDesc": "Cliquez sur « Laisser un avis » ci-dessus pour publier la première note.",
      "reviewsPage.emptyFilterTitle": "Aucun avis pour cette note",
      "reviewsPage.emptyFilterDesc": "Essayez un autre filtre d'étoiles ou affichez tous les avis.",
    },
  };

  let currentLang = getSavedLang();
  let activeStar = "all";
  let selectedRating = 0;
  let hoveredRating = 0;
  let submittingReview = false;
  let confirmingDeleteOwn = false;
  let deletingOwn = false;
  let closeTimer = 0;
  const PAGE_LOADED_AT = Date.now();

  const els = {
    brandName: document.getElementById("brand-name"),
    footerName: document.getElementById("footer-name"),
    footerYear: document.getElementById("footer-year"),
    langToggle: document.getElementById("lang-toggle"),
    themeToggle: document.getElementById("theme-toggle"),
    countBadge: document.getElementById("all-reviews-count"),
    avgScore: document.getElementById("page-avg-score"),
    avgStars: document.getElementById("page-avg-stars"),
    totalLabel: document.getElementById("page-total-label"),
    breakdown: document.getElementById("page-rating-breakdown"),
    filters: document.getElementById("rating-filters"),
    grid: document.getElementById("all-reviews-grid"),
    copyLinkBtn: document.getElementById("copy-review-link"),
    copyLinkLabel: document.getElementById("copy-review-link-label"),
    toggleComposer: document.getElementById("toggle-review-composer"),
    closeComposer: document.getElementById("close-review-composer"),
    composerForm: document.getElementById("page-review-form"),
    composerTitle: document.getElementById("composer-title"),
    starPicker: document.getElementById("page-star-picker"),
    ratingReadout: document.getElementById("page-rating-readout"),
    inputName: document.getElementById("page-review-name"),
    inputService: document.getElementById("page-review-service"),
    inputComment: document.getElementById("page-review-comment"),
    inputWebsite: document.getElementById("page-review-website"),
    submitBtn: document.getElementById("page-review-submit"),
    cancelBtn: document.getElementById("page-review-cancel"),
    status: document.getElementById("page-review-status"),
  };

  function getSavedLang() {
    try {
      const saved = localStorage.getItem("yassine_lang");
      if (saved === "en" || saved === "fr") return saved;
    } catch (e) {}
    return "en";
  }

  function t(key) {
    return (UI_STRINGS[currentLang] && UI_STRINGS[currentLang][key]) || UI_STRINGS.en[key] || key;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function padCount(n) {
    return String(n).padStart(2, "0");
  }

  function trashIcon() {
    return `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6M14 11v6"></path><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path></svg>`;
  }

  function formatDate(iso) {
    try {
      const d = new Date(iso + "T00:00:00");
      if (Number.isNaN(d.getTime())) return iso;
      return d.toLocaleDateString(currentLang === "fr" ? "fr-FR" : "en-US", {
        year: "numeric",
        month: "short",
        day: "numeric",
      });
    } catch (e) {
      return iso;
    }
  }

  function updateStarPickerUI() {
    if (!els.starPicker) return;
    const displayValue = hoveredRating || selectedRating;
    els.starPicker.querySelectorAll(".star-btn").forEach((btn) => {
      const val = Number(btn.getAttribute("data-value"));
      btn.classList.toggle("is-lit", val <= displayValue);
      btn.setAttribute("aria-checked", val === selectedRating ? "true" : "false");
    });
    if (els.ratingReadout) {
      els.ratingReadout.textContent = `${selectedRating} / 5`;
    }
  }

  function openComposer() {
    if (!els.composerForm) return;
    if (closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = 0;
    }
    els.composerForm.hidden = false;
    els.status.textContent = "";
    els.status.className = "form-status";
    if (els.composerTitle) {
      els.composerTitle.textContent = t(IS_DIRECT_PAGE ? "reviewsPage.directFormTitle" : "reviewsPage.leaveBtn");
    }
    els.submitBtn.textContent = t("reviewsPage.submit");
    els.composerForm.reset();
    selectedRating = 0;
    hoveredRating = 0;
    updateStarPickerUI();
    els.composerForm.scrollIntoView({ behavior: "smooth", block: "nearest" });
    els.inputName.focus();
  }

  function closeComposer() {
    if (!els.composerForm || IS_DIRECT_PAGE) return;
    if (closeTimer) {
      clearTimeout(closeTimer);
      closeTimer = 0;
    }
    selectedRating = 0;
    hoveredRating = 0;
    els.composerForm.reset();
    els.composerForm.hidden = true;
    els.status.textContent = "";
    els.status.className = "form-status";
    updateStarPickerUI();
  }

  function syncComposerLockUI() {
    if (!els.composerForm) return;
    const locked = typeof STORE.hasSubmitted === "function" && STORE.hasSubmitted();
    els.composerForm.classList.toggle("is-review-locked", locked);

    if (els.toggleComposer) {
      els.toggleComposer.disabled = locked;
      els.toggleComposer.textContent = t(locked ? "reviewsPage.submittedBtn" : "reviewsPage.leaveBtn");
    }

    let lockBox = els.composerForm.querySelector(".review-locked-state");
    if (!locked) {
      if (lockBox) lockBox.remove();
      return;
    }

    if (!lockBox) {
      lockBox = document.createElement("div");
      lockBox.className = "review-locked-state";
      els.composerForm.appendChild(lockBox);
    }

    const mine = typeof STORE.getSubmittedReview === "function" ? STORE.getSubmittedReview() : null;
    const minePreview =
      mine && mine.comment
        ? `
          <div class="review-locked-preview">
            <div class="latest-review-head">
              <span class="mono latest-review-kicker">${escapeHtml(mine.name || "")}</span>
              ${STORE.renderStars(mine.rating || 5, 13)}
            </div>
            <p class="latest-review-text">&ldquo;${escapeHtml(mine.comment)}&rdquo;</p>
          </div>
        `
        : "";

    const deleteControls = confirmingDeleteOwn
      ? `
        <button type="button" class="btn btn-danger" data-delete-own-confirm="1"${deletingOwn ? " disabled" : ""}>
          ${trashIcon()}
          <span>${escapeHtml(t(deletingOwn ? "reviewsPage.deleting" : "reviewsPage.confirmDelete"))}</span>
        </button>
        <button type="button" class="btn btn-secondary" data-delete-own-cancel="1"${deletingOwn ? " disabled" : ""}>
          <span>${escapeHtml(t("reviewsPage.cancel"))}</span>
        </button>
      `
      : `
        <button type="button" class="btn btn-danger-subtle" data-delete-own-init="1">
          ${trashIcon()}
          <span>${escapeHtml(t("reviewsPage.deleteOwn"))}</span>
        </button>
      `;

    lockBox.innerHTML = `
      <div class="review-locked-head">
        <span class="review-locked-icon" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
        </span>
        <span class="badge-outline mono">${escapeHtml(t("reviewsPage.alreadyBadge"))}</span>
      </div>
      <h2 class="review-locked-title">${escapeHtml(t("reviewsPage.alreadyTitle"))}</h2>
      <p class="review-locked-desc">${escapeHtml(t("reviewsPage.alreadySubmitted"))}</p>
      ${minePreview}
      <div class="review-locked-actions">
        ${deleteControls}
      </div>
      <p class="form-status" id="page-delete-status" role="status" aria-live="polite"></p>
    `;
  }

  function renderPage() {
    document.title = t(IS_DIRECT_PAGE ? "reviewsPage.directPageTitle" : "reviewsPage.pageTitle");
    document.documentElement.lang = currentLang;
    els.brandName.textContent = DATA.profile.name;
    els.footerName.textContent = DATA.profile.name;
    els.footerYear.textContent = String(new Date().getFullYear());
    els.langToggle.textContent = currentLang === "en" ? "FR" : "EN";

    document.querySelectorAll("[data-i18n]").forEach((node) => {
      node.textContent = t(node.getAttribute("data-i18n"));
    });

    els.inputName.placeholder = t("reviewsPage.namePlaceholder");
    els.inputService.placeholder = t("reviewsPage.servicePlaceholder");
    els.inputComment.placeholder = t("reviewsPage.commentPlaceholder");
    if (!submittingReview) {
      els.submitBtn.textContent = t("reviewsPage.submit");
    }

    syncComposerLockUI();

    const reviews = STORE.getAll();
    const stats = STORE.getStats(reviews);

    els.countBadge.textContent = padCount(stats.count);
    els.avgScore.textContent = stats.count > 0 ? `${stats.average.toFixed(1)} / 5` : "—";
    els.avgStars.innerHTML = STORE.renderStars(stats.average, 17);
    const word = stats.count === 1 ? t("reviewsPage.reviewSingular") : t("reviewsPage.reviewPlural");
    els.totalLabel.textContent = `${stats.count} ${word}`;

    // Breakdown bars 5 -> 1
    let barsHtml = "";
    for (let star = 5; star >= 1; star--) {
      const n = stats.breakdown[star] || 0;
      const pct = stats.count > 0 ? Math.round((n / stats.count) * 100) : 0;
      barsHtml += `
        <div class="breakdown-row">
          <span class="breakdown-star mono">${star} ${STORE.starIcon(true, 12)}</span>
          <div class="breakdown-track">
            <div class="breakdown-fill" style="width: ${pct}%"></div>
          </div>
          <span class="breakdown-count mono">${n}</span>
        </div>
      `;
    }
    els.breakdown.innerHTML = barsHtml;

    // Filter tabs
    const filterButtons = [{ key: "all", label: t("reviewsPage.all") }];
    for (let star = 5; star >= 1; star--) {
      filterButtons.push({
        key: String(star),
        label: `${star} ${STORE.starIcon(true, 12)}`,
        rawHtml: true,
      });
    }

    els.filters.innerHTML = filterButtons
      .map(
        (btn) => `
        <button
          type="button"
          class="filter-btn filter-star-btn ${activeStar === btn.key ? "is-active" : ""}"
          role="tab"
          aria-selected="${activeStar === btn.key ? "true" : "false"}"
          data-star="${btn.key}"
        >
          ${btn.rawHtml ? btn.label : escapeHtml(btn.label)}
        </button>
      `
      )
      .join("");

    // Filtered list (permanent, non-deletable public reviews)
    const filtered =
      activeStar === "all"
        ? reviews
        : reviews.filter((r) => String(r.rating) === activeStar);

    if (filtered.length === 0) {
      const isFiltered = activeStar !== "all" && reviews.length > 0;
      els.grid.innerHTML = `
        <div class="reviews-empty-card">
          <h3>${escapeHtml(t(isFiltered ? "reviewsPage.emptyFilterTitle" : "reviewsPage.emptyTitle"))}</h3>
          <p>${escapeHtml(t(isFiltered ? "reviewsPage.emptyFilterDesc" : "reviewsPage.emptyDesc"))}</p>
          <button type="button" class="btn btn-primary" data-open-composer="1">${escapeHtml(t("reviewsPage.leaveBtn"))}</button>
        </div>
      `;
      return;
    }

    els.grid.innerHTML = filtered
      .map((rev) => {
        const isMine = typeof STORE.isOwnReview === "function" && STORE.isOwnReview(rev.id);
        const ownerBar = isMine
          ? `
            <div class="review-card-owner-bar">
              <span class="review-owner-pill mono">${escapeHtml(t("reviewsPage.yourReview"))}</span>
              <div class="review-owner-actions">
                ${
                  confirmingDeleteOwn
                    ? `
                      <button type="button" class="review-inline-btn is-confirm-btn" data-delete-own-confirm="1"${deletingOwn ? " disabled" : ""}>
                        ${trashIcon()}
                        <span>${escapeHtml(t(deletingOwn ? "reviewsPage.deleting" : "reviewsPage.confirmDelete"))}</span>
                      </button>
                      <button type="button" class="review-inline-btn" data-delete-own-cancel="1"${deletingOwn ? " disabled" : ""}>
                        <span>${escapeHtml(t("reviewsPage.cancel"))}</span>
                      </button>
                    `
                    : `
                      <button type="button" class="review-inline-btn is-danger-btn" data-delete-own-init="1">
                        ${trashIcon()}
                        <span>${escapeHtml(t("reviewsPage.deleteShort"))}</span>
                      </button>
                    `
                }
              </div>
            </div>
          `
          : "";

        return `
        <article class="review-item-card" data-review-id="${escapeHtml(rev.id)}">
          <div class="review-item-top">
            ${STORE.renderStars(rev.rating, 15)}
            <span class="review-item-score mono">${rev.rating}.0 / 5</span>
          </div>
          <p class="review-item-comment">${escapeHtml(rev.comment)}</p>
          <div class="review-item-footer">
            <div>
              <span class="review-item-author">${escapeHtml(rev.name)}</span>
              ${rev.service ? `<span class="review-item-service mono">${escapeHtml(rev.service)}</span>` : ""}
            </div>
            <time class="review-item-date mono">${escapeHtml(formatDate(rev.date))}</time>
          </div>
          ${ownerBar}
        </article>
      `;
      })
      .join("");
  }

  function setupEvents() {
    els.filters.addEventListener("click", (event) => {
      const btn = event.target.closest(".filter-btn");
      if (!btn) return;
      activeStar = btn.getAttribute("data-star") || "all";
      renderPage();
    });

    if (els.toggleComposer) {
      els.toggleComposer.addEventListener("click", () => {
        if (!els.composerForm.hidden) {
          closeComposer();
        } else {
          openComposer();
        }
      });
    }

    if (els.closeComposer) els.closeComposer.addEventListener("click", closeComposer);
    if (els.cancelBtn) els.cancelBtn.addEventListener("click", closeComposer);

    if (els.copyLinkBtn) {
      els.copyLinkBtn.addEventListener("click", async () => {
        try {
          await navigator.clipboard.writeText(DIRECT_REVIEW_URL);
        } catch (e) {
          const area = document.createElement("textarea");
          area.value = DIRECT_REVIEW_URL;
          area.style.position = "fixed";
          area.style.opacity = "0";
          document.body.appendChild(area);
          area.select();
          document.execCommand("copy");
          document.body.removeChild(area);
        }
        if (els.copyLinkLabel) {
          els.copyLinkLabel.textContent = t("reviewsPage.linkCopied");
          setTimeout(() => {
            els.copyLinkLabel.textContent = t("reviewsPage.copyLink");
          }, 1800);
        }
      });
    }

    async function handleDeleteOwnClick(event) {
      if (event.target.closest("[data-delete-own-init]")) {
        confirmingDeleteOwn = true;
        renderPage();
        return true;
      }
      if (event.target.closest("[data-delete-own-cancel]")) {
        confirmingDeleteOwn = false;
        renderPage();
        return true;
      }
      if (event.target.closest("[data-delete-own-confirm]")) {
        if (deletingOwn || typeof STORE.deleteOwn !== "function") return true;
        deletingOwn = true;
        renderPage();
        try {
          const res = await STORE.deleteOwn();
          deletingOwn = false;
          if (!res || !res.ok) {
            confirmingDeleteOwn = false;
            renderPage();
            const errEl = document.getElementById("page-delete-status") || els.status;
            if (errEl) {
              errEl.textContent = t("reviewsPage.deleteError");
              errEl.className = "form-status is-error";
            }
            return true;
          }
          confirmingDeleteOwn = false;
          renderPage();
          if (IS_DIRECT_PAGE) {
            els.composerForm.reset();
            selectedRating = 0;
            hoveredRating = 0;
            updateStarPickerUI();
            els.composerForm.scrollIntoView({ behavior: "smooth", block: "nearest" });
            els.inputName.focus({ preventScroll: true });
          } else {
            openComposer();
          }
          els.status.textContent = t("reviewsPage.deleted");
          els.status.className = "form-status is-success";
        } finally {
          deletingOwn = false;
        }
        return true;
      }
      return false;
    }

    els.composerForm.addEventListener("click", (event) => {
      void handleDeleteOwnClick(event);
    });

    els.grid.addEventListener("click", (event) => {
      if (event.target.closest("[data-delete-own-init], [data-delete-own-cancel], [data-delete-own-confirm]")) {
        void handleDeleteOwnClick(event);
        return;
      }
      const openBtn = event.target.closest("[data-open-composer]");
      if (openBtn) {
        openComposer();
      }
    });

    els.starPicker.addEventListener("mouseover", (event) => {
      const btn = event.target.closest(".star-btn");
      if (!btn) return;
      hoveredRating = Number(btn.getAttribute("data-value")) || 0;
      updateStarPickerUI();
    });

    els.starPicker.addEventListener("mouseleave", () => {
      hoveredRating = 0;
      updateStarPickerUI();
    });

    els.starPicker.addEventListener("click", (event) => {
      const btn = event.target.closest(".star-btn");
      if (!btn) return;
      selectedRating = Number(btn.getAttribute("data-value")) || 0;
      hoveredRating = 0;
      updateStarPickerUI();
    });

    els.composerForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      if (submittingReview) return;

      // Anti-bot honeypot & instant-submit guard
      if ((els.inputWebsite && els.inputWebsite.value.trim() !== "") || Date.now() - PAGE_LOADED_AT < 1200) {
        return;
      }

      const payload = {
        name: els.inputName.value.trim(),
        service: els.inputService.value.trim(),
        rating: selectedRating,
        comment: els.inputComment.value.trim(),
      };

      if (!payload.name || payload.comment.length < 2 || !(payload.rating >= 1 && payload.rating <= 5)) {
        els.status.textContent = t("reviewsPage.error");
        els.status.className = "form-status is-error";
        return;
      }

      submittingReview = true;
      els.submitBtn.disabled = true;
      els.submitBtn.textContent = t("reviewsPage.publishing");
      els.status.textContent = "";
      els.status.className = "form-status";

      try {
        const result = await STORE.add(payload);
        if (!result || !result.ok) {
          if (result && result.reason === "already-submitted") {
            renderPage();
            return;
          }
          const msgKey =
            result && result.reason === "validation" ? "reviewsPage.error" : "reviewsPage.networkError";
          els.status.textContent = t(msgKey);
          els.status.className = "form-status is-error";
          return;
        }

        els.composerForm.reset();
        selectedRating = 0;
        hoveredRating = 0;
        updateStarPickerUI();
        activeStar = "all";
        renderPage();
      } finally {
        submittingReview = false;
        els.submitBtn.disabled = false;
        els.submitBtn.textContent = t("reviewsPage.submit");
      }
    });

    els.themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("yassine_theme", next);
      } catch (e) {}
    });

    els.langToggle.addEventListener("click", () => {
      currentLang = currentLang === "en" ? "fr" : "en";
      try {
        localStorage.setItem("yassine_lang", currentLang);
      } catch (e) {}
      renderPage();
    });

    if (typeof STORE.subscribe === "function") {
      STORE.subscribe(renderPage);
    }

    window.addEventListener("storage", (event) => {
      if (event.key === STORE.CACHE_KEY || event.key === STORE.SUBMITTED_KEY) {
        if (typeof STORE.syncStorageState === "function") {
          STORE.syncStorageState();
        }
        confirmingDeleteOwn = false;
        renderPage();
      }
    });

    window.addEventListener("pageshow", () => {
      if (typeof STORE.syncStorageState === "function") {
        STORE.syncStorageState();
      }
      renderPage();
    });
  }

  function setupCursorGlow() {
    const spotlight = document.getElementById("bg-spotlight");
    if (!spotlight) return;
    let targetX = window.innerWidth * 0.5;
    let targetY = window.innerHeight * 0.3;
    let currentX = targetX;
    let currentY = targetY;
    let rafId = null;

    function animate() {
      currentX += (targetX - currentX) * 0.14;
      currentY += (targetY - currentY) * 0.14;
      spotlight.style.setProperty("--mx", `${currentX.toFixed(1)}px`);
      spotlight.style.setProperty("--my", `${currentY.toFixed(1)}px`);
      if (Math.abs(targetX - currentX) > 0.3 || Math.abs(targetY - currentY) > 0.3) {
        rafId = requestAnimationFrame(animate);
      } else {
        rafId = null;
      }
    }

    window.addEventListener(
      "pointermove",
      (event) => {
        targetX = event.clientX;
        targetY = event.clientY;
        if (!spotlight.classList.contains("is-active")) {
          currentX = targetX;
          currentY = targetY;
          spotlight.style.setProperty("--mx", `${currentX}px`);
          spotlight.style.setProperty("--my", `${currentY}px`);
          spotlight.classList.add("is-active");
        }
        if (!rafId) rafId = requestAnimationFrame(animate);
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", () => {
      spotlight.classList.remove("is-active");
    });
  }

  renderPage();
  setupEvents();
  setupCursorGlow();

  if (!IS_DIRECT_PAGE) {
    const params = new URLSearchParams(window.location.search);
    if (params.get("write") === "1" || window.location.hash === "#leave-review") {
      openComposer();
    }
  }
})();
