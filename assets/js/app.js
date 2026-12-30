(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const UI_STRINGS = {
    en: {
      "nav.projects": "Projects",
      "nav.services": "Services",
      "nav.editing": "Editing",
      "nav.skills": "Skills",
      "nav.about": "About",
      "nav.reviews": "Reviews",
      "nav.contact": "Contact",
      "hero.ctaProjects": "View Projects",
      "hero.ctaContact": "Get in Touch",
      "metrics.projects": "Projects",
      "metrics.focus": "Focus",
      "metrics.location": "Location",
      "projects.kicker": "Selected Work",
      "projects.title": "Projects",
      "projects.all": "All",
      "projects.details": "View details",
      "projects.live": "Live",
      "projects.download": "Download",
      "projects.downloadInstaller": "Download Installer (.exe)",
      "projects.visitLive": "Open Live Site",
      "projects.code": "GitHub",
      "services.kicker": "What I Offer",
      "services.title": "Services",
      "services.cta": "Request a Service",
      "services.request": "Request this service",
      "editing.kicker": "Video Editing",
      "editing.title": "Video Editor",
      "editing.availability": "Open for clients",
      "editing.workWithMe": "Work With Me",
      "editing.toolsLabel": "Workflow & Tools",
      "editing.ctaKicker": "Collaborate",
      "editing.contactBtn": "Contact Me to Work Together",
      "editing.prefillMessage": "Hi Yassine, I'd like to work with you on a video editing project.",
      "skills.kicker": "Expertise",
      "skills.title": "Skills & Languages",
      "skills.coreTitle": "Core Skills",
      "skills.langTitle": "Programming Languages",
      "about.kicker": "Background",
      "about.title": "About",
      "about.ownerKicker": "Founder",
      "about.ownerTitle": "Owner Of",
      "reviews.kicker": "Client Feedback",
      "reviews.title": "Client Reviews",
      "reviews.viewAll": "View All Reviews",
      "reviews.formTitle": "Leave a Review",
      "reviews.ratingLabel": "Rating (1 to 5 stars)",
      "reviews.nameLabel": "Your Name",
      "reviews.serviceLabel": "Service (optional)",
      "reviews.commentLabel": "Your Review",
      "reviews.namePlaceholder": "Your name",
      "reviews.servicePlaceholder": "PC Optimiser, Video Editing, Dev, Discord Setup, PC Analyser...",
      "reviews.commentPlaceholder": "Share your experience...",
      "reviews.submit": "Submit Review",
      "reviews.publishing": "Publishing...",
      "reviews.error": "Please choose 1–5 stars, enter your name, and write at least 2 characters.",
      "reviews.networkError": "Could not publish right now. Please check your connection and try again.",
      "reviews.saved": "Review published for everyone.",
      "reviews.alreadyTitle": "Thank you for your review",
      "reviews.alreadyBadge": "1 / 1 Submitted",
      "reviews.alreadySubmitted": "You have already published your review. You can delete it anytime to write a new one.",
      "reviews.deleteOwn": "Delete & Write New",
      "reviews.confirmDelete": "Confirm Delete",
      "reviews.cancel": "Cancel",
      "reviews.deleting": "Deleting...",
      "reviews.deleted": "Your previous review was deleted. You can now publish a new one.",
      "reviews.deleteError": "Could not delete your review right now. Please try again.",
      "reviews.seeAllLink": "View all reviews",
      "reviews.reviewSingular": "review",
      "reviews.reviewPlural": "reviews",
      "reviews.latestLabel": "Latest review",
      "reviews.empty": "No reviews yet — be the first to rate and share feedback.",
      "contact.kicker": "Contact",
      "contact.title": "Let's work together.",
      "contact.desc":
        "Have a project in mind, a question about my work, or an opportunity to discuss? Send a direct message or copy my email below.",
      "contact.copy": "Copy",
      "contact.copied": "Copied",
      "form.name": "Name",
      "form.email": "Email",
      "form.message": "Message",
      "form.namePlaceholder": "Your name",
      "form.emailPlaceholder": "you@example.com",
      "form.messagePlaceholder": "Tell me about your project...",
      "form.submit": "Send Message",
      "form.error": "Please fill in your name, a valid email, and a message.",
      "form.sent": "Opening your email client to send the message.",
      "footer.top": "Back to top",
      "modal.highlights": "Key Highlights",
      "modal.stack": "Technologies",
      "modal.openLive": "Open Live Project",
      "modal.download": "Download App",
      "modal.viewCode": "View on GitHub",
      "modal.noLinks": "Private project — get in touch for a live demo or custom setup.",
    },
    fr: {
      "nav.projects": "Projets",
      "nav.services": "Services",
      "nav.editing": "Montage",
      "nav.skills": "Compétences",
      "nav.about": "À propos",
      "nav.reviews": "Avis",
      "nav.contact": "Contact",
      "hero.ctaProjects": "Voir les projets",
      "hero.ctaContact": "Me contacter",
      "metrics.projects": "Projets",
      "metrics.focus": "Domaine",
      "metrics.location": "Localisation",
      "projects.kicker": "Sélection",
      "projects.title": "Projets",
      "projects.all": "Tous",
      "projects.details": "Voir les détails",
      "projects.live": "Aperçu",
      "projects.download": "Télécharger",
      "projects.downloadInstaller": "Télécharger l'installateur (.exe)",
      "projects.visitLive": "Ouvrir le site",
      "projects.code": "GitHub",
      "services.kicker": "Prestations",
      "services.title": "Services",
      "services.cta": "Demander un service",
      "services.request": "Demander ce service",
      "editing.kicker": "Montage vidéo",
      "editing.title": "Monteur Vidéo",
      "editing.availability": "Disponible",
      "editing.workWithMe": "Travailler avec moi",
      "editing.toolsLabel": "Outils & Workflow",
      "editing.ctaKicker": "Collaboration",
      "editing.contactBtn": "Me contacter pour collaborer",
      "editing.prefillMessage": "Bonjour Yassine, j'aimerais collaborer avec vous sur un projet de montage vidéo.",
      "skills.kicker": "Savoir-faire",
      "skills.title": "Compétences & Langages",
      "skills.coreTitle": "Compétences clés",
      "skills.langTitle": "Langages de programmation",
      "about.kicker": "Parcours",
      "about.title": "À propos",
      "about.ownerKicker": "Fondateur",
      "about.ownerTitle": "Propriétaire de",
      "reviews.kicker": "Retours clients",
      "reviews.title": "Avis clients",
      "reviews.viewAll": "Voir tous les avis",
      "reviews.formTitle": "Laisser un avis",
      "reviews.ratingLabel": "Note (1 à 5 étoiles)",
      "reviews.nameLabel": "Votre nom",
      "reviews.serviceLabel": "Service (optionnel)",
      "reviews.commentLabel": "Votre avis",
      "reviews.namePlaceholder": "Votre nom",
      "reviews.servicePlaceholder": "Optimisation PC, Montage, Dev, Serveur Discord, Analyse PC...",
      "reviews.commentPlaceholder": "Partagez votre expérience...",
      "reviews.submit": "Publier l'avis",
      "reviews.publishing": "Publication...",
      "reviews.error": "Veuillez choisir 1 à 5 étoiles, saisir votre nom et écrire au moins 2 caractères.",
      "reviews.networkError": "Impossible de publier pour le moment. Vérifiez votre connexion et réessayez.",
      "reviews.saved": "Avis publié pour tout le monde.",
      "reviews.alreadyTitle": "Merci pour votre avis",
      "reviews.alreadyBadge": "1 / 1 Publié",
      "reviews.alreadySubmitted": "Vous avez déjà publié votre avis. Vous pouvez le supprimer à tout moment pour en publier un nouveau.",
      "reviews.deleteOwn": "Supprimer et réécrire",
      "reviews.confirmDelete": "Confirmer",
      "reviews.cancel": "Annuler",
      "reviews.deleting": "Suppression...",
      "reviews.deleted": "Votre ancien avis a été supprimé. Vous pouvez maintenant en publier un nouveau.",
      "reviews.deleteError": "Impossible de supprimer votre avis pour le moment. Réessayez.",
      "reviews.seeAllLink": "Voir tous les avis",
      "reviews.reviewSingular": "avis",
      "reviews.reviewPlural": "avis",
      "reviews.latestLabel": "Dernier avis",
      "reviews.empty": "Aucun avis pour le moment — soyez le premier à laisser un retour.",
      "contact.kicker": "Contact",
      "contact.title": "Travaillons ensemble.",
      "contact.desc":
        "Un projet en tête, une question sur mes réalisations ou une opportunité à discuter ? Envoyez un message ou copiez mon e-mail ci-dessous.",
      "contact.copy": "Copier",
      "contact.copied": "Copié",
      "form.name": "Nom",
      "form.email": "E-mail",
      "form.message": "Message",
      "form.namePlaceholder": "Votre nom",
      "form.emailPlaceholder": "vous@exemple.com",
      "form.messagePlaceholder": "Parlez-moi de votre projet...",
      "form.submit": "Envoyer",
      "form.error": "Veuillez saisir votre nom, un e-mail valide et un message.",
      "form.sent": "Ouverture de votre client de messagerie pour envoyer le message.",
      "footer.top": "Haut de page",
      "modal.highlights": "Points clés",
      "modal.stack": "Technologies",
      "modal.openLive": "Ouvrir le projet",
      "modal.download": "Télécharger l'application",
      "modal.viewCode": "Voir sur GitHub",
      "modal.noLinks": "Projet privé — contactez-moi pour une démonstration ou une mise en place sur mesure.",
    },
  };

  let currentLang = getSavedLang();
  let activeCategory = "all";
  let selectedRating = 0;
  let hoveredRating = 0;
  let lastFocusedElement = null;
  let confirmingDeleteHome = false;
  let deletingOwnHome = false;
  const PAGE_LOADED_AT = Date.now();

  const els = {
    brandName: document.getElementById("brand-name"),
    footerName: document.getElementById("footer-name"),
    footerYear: document.getElementById("footer-year"),
    heroEyebrow: document.getElementById("hero-eyebrow"),
    heroEyebrowText: document.getElementById("hero-eyebrow-text"),
    navIndicator: document.getElementById("nav-indicator"),
    heroLocalTime: document.getElementById("hero-local-time"),
    scrollProgressBar: document.getElementById("scroll-progress-bar"),
    bttRingFill: document.getElementById("btt-ring-fill"),
    bgGrid: document.querySelector(".bg-grid"),
    backToTop: document.getElementById("back-to-top"),
    heroAvailability: document.getElementById("hero-availability"),
    heroHeadline: document.getElementById("hero-headline"),
    heroSubheadline: document.getElementById("hero-subheadline"),
    metricProjectCount: document.getElementById("metric-project-count"),
    metricFocus: document.getElementById("metric-focus"),
    metricLocation: document.getElementById("metric-location"),
    projectsCount: document.getElementById("projects-count"),
    projectFilters: document.getElementById("project-filters"),
    projectsSliderShell: document.getElementById("projects-slider-shell"),
    projectsViewport: document.getElementById("projects-viewport"),
    projectsGrid: document.getElementById("projects-grid"),
    sliderControls: document.getElementById("slider-controls"),
    sliderIndicator: document.getElementById("slider-indicator"),
    sliderActiveTitle: document.getElementById("slider-active-title"),
    sliderDots: document.getElementById("slider-dots"),
    sliderAutoplay: document.getElementById("slider-autoplay"),
    sliderPrev: document.getElementById("slider-prev"),
    sliderNext: document.getElementById("slider-next"),
    servicesCount: document.getElementById("services-count"),
    servicesSliderShell: document.getElementById("services-slider-shell"),
    servicesViewport: document.getElementById("services-viewport"),
    servicesGrid: document.getElementById("services-grid"),
    servicesSliderControls: document.getElementById("services-slider-controls"),
    servicesIndicator: document.getElementById("services-indicator"),
    servicesActiveTitle: document.getElementById("services-active-title"),
    servicesDots: document.getElementById("services-dots"),
    servicesAutoplay: document.getElementById("services-autoplay"),
    servicesPrev: document.getElementById("services-prev"),
    servicesNext: document.getElementById("services-next"),
    coreSkillsCount: document.getElementById("core-skills-count"),
    coreSkillsList: document.getElementById("core-skills-list"),
    languagesCount: document.getElementById("languages-count"),
    languagesGrid: document.getElementById("languages-grid"),
    editorLead: document.getElementById("editor-lead"),
    editorServicesGrid: document.getElementById("editor-services-grid"),
    editorToolsList: document.getElementById("editor-tools-list"),
    editorCtaTitle: document.getElementById("editor-cta-title"),
    editorCtaDesc: document.getElementById("editor-cta-desc"),
    editorPerksList: document.getElementById("editor-perks-list"),
    editorDirectLinks: document.getElementById("editor-direct-links"),
    editorHeaderCta: document.getElementById("editor-header-cta"),
    editorContactCta: document.getElementById("editor-contact-cta"),
    aboutCopy: document.getElementById("about-copy"),
    ownerOfList: document.getElementById("owner-of-list"),
    reviewsCountBadge: document.getElementById("reviews-count-badge"),
    homeAvgScore: document.getElementById("home-avg-score"),
    homeAvgStars: document.getElementById("home-avg-stars"),
    homeTotalLabel: document.getElementById("home-total-label"),
    homeRatingBreakdown: document.getElementById("home-rating-breakdown"),
    latestReviewBox: document.getElementById("latest-review-box"),
    reviewForm: document.getElementById("review-form"),
    starPicker: document.getElementById("star-picker"),
    reviewRatingReadout: document.getElementById("review-rating-readout"),
    reviewName: document.getElementById("review-name"),
    reviewService: document.getElementById("review-service"),
    reviewComment: document.getElementById("review-comment"),
    reviewWebsite: document.getElementById("review-website"),
    reviewStatus: document.getElementById("review-status"),
    contactEmail: document.getElementById("contact-email"),
    copyEmailBtn: document.getElementById("copy-email-btn"),
    copyEmailLabel: document.getElementById("copy-email-label"),
    socialLinks: document.getElementById("social-links"),
    contactForm: document.getElementById("contact-form"),
    inputName: document.getElementById("input-name"),
    inputEmail: document.getElementById("input-email"),
    inputMessage: document.getElementById("input-message"),
    contactWebsite: document.getElementById("contact-website"),
    formStatus: document.getElementById("form-status"),
    langToggle: document.getElementById("lang-toggle"),
    themeToggle: document.getElementById("theme-toggle"),
    mobileMenuBtn: document.getElementById("mobile-menu-btn"),
    primaryNav: document.getElementById("primary-nav"),
    modal: document.getElementById("project-modal"),
    modalClose: document.getElementById("modal-close"),
    modalIndex: document.getElementById("modal-index"),
    modalYear: document.getElementById("modal-year"),
    modalCategory: document.getElementById("modal-category"),
    modalPreview: document.getElementById("modal-preview"),
    modalTitle: document.getElementById("modal-title"),
    modalStatus: document.getElementById("modal-status"),
    modalDescription: document.getElementById("modal-description"),
    modalHighlights: document.getElementById("modal-highlights"),
    modalStack: document.getElementById("modal-stack"),
    modalActions: document.getElementById("modal-actions"),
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

  function localized(value) {
    if (value && typeof value === "object" && !Array.isArray(value)) {
      return value[currentLang] || value.en || "";
    }
    return value || "";
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function safeUrl(raw, allowMailto) {
    const val = String(raw || "").trim();
    if (!val) return "";
    if (/^https?:\/\//i.test(val)) return val;
    if (allowMailto && /^mailto:/i.test(val)) return val;
    if (/^(\/|\.\.?\/|assets\/|#)/.test(val) && !/^\/\//.test(val)) return val;
    return "";
  }

  function padCount(n) {
    return String(n).padStart(2, "0");
  }

  function arrowUpRightIcon() {
    return `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7"></path><path d="M7 7h10v10"></path></svg>`;
  }

  function arrowRightIcon() {
    return `<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M5 12h14"></path><path d="m12 5 7 7-7 7"></path></svg>`;
  }

  function downloadIcon() {
    return `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" y1="15" x2="12" y2="3"></line></svg>`;
  }

  function trashIcon() {
    return `<svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path><path d="M10 11v6M14 11v6"></path><path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2"></path></svg>`;
  }

  function serviceIcon(kind) {
    const attrs = `width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"`;
    switch (kind) {
      case "gauge":
        return `<svg ${attrs}><path d="m12 14 4-4"></path><path d="M3.34 19a10 10 0 1 1 17.32 0"></path></svg>`;
      case "film":
        return `<svg ${attrs}><rect x="2" y="4" width="20" height="16" rx="2"></rect><path d="M7 4v16M17 4v16M2 9h5M17 9h5M2 15h5M17 15h5"></path></svg>`;
      case "code":
        return `<svg ${attrs}><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>`;
      case "shield":
        return `<svg ${attrs}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path><path d="m9 12 2 2 4-4"></path></svg>`;
      case "cpu":
        return `<svg ${attrs}><rect x="4" y="4" width="16" height="16" rx="2"></rect><rect x="9" y="9" width="6" height="6"></rect><path d="M9 1v3M15 1v3M9 20v3M15 20v3M20 9h3M20 14h3M1 9h3M1 14h3"></path></svg>`;
      default:
        return `<svg ${attrs}><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>`;
    }
  }

  function renderProjectPreview(project) {
    const safeImg = safeUrl(project.image);
    if (safeImg) {
      return `<img src="${escapeHtml(safeImg)}" alt="${escapeHtml(project.title)} preview" loading="lazy" />`;
    }

    if (project.visualType === "algostudio") {
      return `
        <div class="preview-canvas" aria-hidden="true">
          <div class="mock-window">
            <div class="mock-topbar">
              <div class="mock-dots"><span></span><span></span><span></span></div>
              <span class="mock-path">algostudio / main.algo</span>
            </div>
            <div class="ide-stage">
              <div class="ide-editor">
                <div class="ide-line"><span class="ide-ln">1</span><span><em class="ide-kw">Algorithme</em> Somme</span></div>
                <div class="ide-line"><span class="ide-ln">2</span><span><em class="ide-kw">Début</em></span></div>
                <div class="ide-line"><span class="ide-ln">3</span><span>&nbsp;&nbsp;S <em class="ide-op">&larr;</em> 0</span></div>
                <div class="ide-line is-active"><span class="ide-ln">4</span><span>&nbsp;&nbsp;<em class="ide-kw">Pour</em> i <em class="ide-kw">de</em> 1 <em class="ide-kw">&agrave;</em> n <em class="ide-kw">Faire</em></span></div>
                <div class="ide-line"><span class="ide-ln">5</span><span>&nbsp;&nbsp;&nbsp;&nbsp;S <em class="ide-op">&larr;</em> S + i</span></div>
                <div class="ide-line"><span class="ide-ln">6</span><span><em class="ide-kw">Fin</em></span></div>
              </div>
              <div class="ide-side">
                <span class="ide-side-title">TDO / Trace</span>
                <div class="ide-tdo-row"><span>S</span><em>Entier</em></div>
                <div class="ide-tdo-row"><span>i</span><em>Entier</em></div>
                <div class="ide-tdo-row"><span>n</span><em>Entier</em></div>
                <div class="ide-exec-badge">Exec OK</div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (project.visualType === "compresseur") {
      return `
        <div class="preview-canvas" aria-hidden="true">
          <div class="mock-window">
            <div class="mock-topbar">
              <div class="mock-dots"><span></span><span></span><span></span></div>
              <span class="mock-path">compresseur / libx264 &middot; crf 18</span>
            </div>
            <div class="comp-stage">
              <div class="comp-flow">
                <div class="comp-box">
                  <span class="comp-label">Source Video</span>
                  <span class="comp-size">48.2 MB</span>
                </div>
                <div class="comp-arrow">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M5 12h14"></path>
                    <path d="m12 5 7 7-7 7"></path>
                  </svg>
                </div>
                <div class="comp-box is-output">
                  <span class="comp-label">60 / 120 FPS</span>
                  <span class="comp-size">9.6 MB</span>
                </div>
              </div>
              <div class="comp-meter-wrap">
                <div class="comp-meter-head">
                  <span>FFmpeg CRF compression</span>
                  <span class="comp-saving">-80%</span>
                </div>
                <div class="comp-track">
                  <div class="comp-fill"></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (project.visualType === "bac-sheet") {
      const sections = [
        { code: "INFO", label: "Informatique", active: true },
        { code: "MATH", label: "Mathématiques" },
        { code: "SCI", label: "Sciences Exp." },
        { code: "TECH", label: "Technique" },
        { code: "ECO", label: "Économie" },
        { code: "LET", label: "Lettres" },
      ];
      const gridMarkup = sections
        .map(
          (s) => `
            <div class="edu-tile ${s.active ? "is-active" : ""}">
              <span class="edu-code">${s.code}</span>
              <span class="edu-name">${s.label}</span>
            </div>
          `
        )
        .join("");

      return `
        <div class="preview-canvas" aria-hidden="true">
          <div class="mock-window">
            <div class="mock-topbar">
              <div class="mock-dots"><span></span><span></span><span></span></div>
              <span class="mock-path">bac-for-all / sections</span>
            </div>
            <div class="edu-stage">
              <div class="edu-grid">${gridMarkup}</div>
              <div class="edu-footer">
                <span>6 Sections &middot; 65 Summaries</span>
                <span class="edu-live-pill">Live</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (project.visualType === "gaming-portfolio") {
      return `
        <div class="preview-canvas" aria-hidden="true">
          <div class="mock-window">
            <div class="mock-topbar">
              <div class="mock-dots"><span></span><span></span><span></span></div>
              <span class="mock-path">joyboy / creator-hub</span>
            </div>
            <div class="gp-stage">
              <div class="gp-header">
                <div class="gp-avatar mono">JB</div>
                <div class="gp-identity">
                  <span class="gp-name">JOYBOY</span>
                  <span class="gp-roles mono">Gaming &middot; Editing &middot; Content</span>
                </div>
              </div>
              <div class="gp-links">
                <div class="gp-link-row">
                  <span>Store &mdash; Presets &amp; Packs</span>
                  <span class="gp-arrow mono">&nearr;</span>
                </div>
                <div class="gp-link-row is-subtle">
                  <span>TikTok &middot; Instagram &middot; Discord</span>
                  <span class="gp-arrow mono">&nearr;</span>
                </div>
              </div>
              <div class="gp-footer">
                <span>Canvas &middot; WebP</span>
                <span class="edu-live-pill">Live</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (project.visualType === "routine") {
      return `
        <div class="preview-canvas" aria-hidden="true">
          <div class="mock-window">
            <div class="mock-topbar">
              <div class="mock-dots"><span></span><span></span><span></span></div>
              <span class="mock-path">routine-app / AR &middot; FR &middot; EN</span>
            </div>
            <div class="rt-stage">
              <div class="rt-list">
                <div class="rt-row is-done">
                  <span class="rt-check">&#10003;</span>
                  <span class="rt-task">Morning Study &amp; Revision</span>
                  <span class="rt-time mono">07:30</span>
                </div>
                <div class="rt-row is-done">
                  <span class="rt-check">&#10003;</span>
                  <span class="rt-task">Daily Prayer Tracker</span>
                  <span class="rt-time mono">5 / 5</span>
                </div>
                <div class="rt-row is-active">
                  <span class="rt-dot"></span>
                  <span class="rt-task">Dev &amp; Content Block</span>
                  <span class="rt-time mono">18:00</span>
                </div>
              </div>
              <div class="rt-footer">
                <span>Windows &middot; Android &middot; iOS</span>
                <span class="edu-live-pill">Ready</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (project.visualType === "optimise") {
      return `
        <div class="preview-canvas" aria-hidden="true">
          <div class="mock-window">
            <div class="mock-topbar">
              <div class="mock-dots"><span></span><span></span><span></span></div>
              <span class="mock-path">optimise-panel / win-x64 &middot; wpf</span>
            </div>
            <div class="opt-stage">
              <div class="opt-modes">
                <span class="opt-mode">Lite</span>
                <span class="opt-mode">Normal</span>
                <span class="opt-mode is-active">Full Optimise</span>
              </div>
              <div class="opt-grid">
                <div class="opt-stat">
                  <span class="opt-stat-label">Network</span>
                  <span class="opt-stat-val">DNS 1.1.1.1</span>
                </div>
                <div class="opt-stat">
                  <span class="opt-stat-label">Safety</span>
                  <span class="opt-stat-val">Restore Point</span>
                </div>
              </div>
              <div class="opt-footer">
                <span>Clean &middot; Processes &middot; FPS</span>
                <span class="edu-live-pill">Ready</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (project.visualType === "discord-bot") {
      return `
        <div class="preview-canvas" aria-hidden="true">
          <div class="mock-window">
            <div class="mock-topbar">
              <div class="mock-dots"><span></span><span></span><span></span></div>
              <span class="mock-path">discord-system-bot / cogs &middot; slash</span>
            </div>
            <div class="bot-stage">
              <div class="bot-grid">
                <div class="bot-tile is-active">
                  <span class="bot-code">MOD</span>
                  <span class="bot-name">Moderation</span>
                </div>
                <div class="bot-tile">
                  <span class="bot-code">SEC</span>
                  <span class="bot-name">Protection</span>
                </div>
                <div class="bot-tile">
                  <span class="bot-code">SYS</span>
                  <span class="bot-name">Tickets &amp; Logs</span>
                </div>
                <div class="bot-tile">
                  <span class="bot-code">AUTO</span>
                  <span class="bot-name">Roles &amp; Alerts</span>
                </div>
              </div>
              <div class="bot-footer">
                <span>Python &middot; discord.py &middot; SQLite</span>
                <span class="edu-live-pill">Online</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (project.visualType === "discord-nuke") {
      return `
        <div class="preview-canvas" aria-hidden="true">
          <div class="mock-window">
            <div class="mock-topbar">
              <div class="mock-dots"><span></span><span></span><span></span></div>
              <span class="mock-path">discord-nuke-bot / private &middot; async</span>
            </div>
            <div class="nuke-stage">
              <div class="nuke-banner">
                <span class="nuke-badge">PRIVATE BUILD</span>
                <span class="nuke-scope">Controlled Testing</span>
              </div>
              <div class="opt-grid">
                <div class="opt-stat">
                  <span class="opt-stat-label">Engine</span>
                  <span class="opt-stat-val">AsyncIO &middot; API</span>
                </div>
                <div class="opt-stat">
                  <span class="opt-stat-label">Scope</span>
                  <span class="opt-stat-val">Reset &amp; Stress Test</span>
                </div>
              </div>
              <div class="nuke-footer">
                <span>Python &middot; discord.py &middot; PyInstaller</span>
                <span class="nuke-pill">Private</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="preview-canvas" aria-hidden="true">
        <div class="mock-window">
          <div class="mock-topbar">
            <div class="mock-dots"><span></span><span></span><span></span></div>
            <span class="mock-path">${escapeHtml(project.id || "project")}</span>
          </div>
          <div class="fallback-stage">
            <span class="fallback-index">${escapeHtml(project.index || "00")}</span>
            <span class="fallback-label">${escapeHtml(localized(project.category))}</span>
          </div>
        </div>
      </div>
    `;
  }

  function renderProfile() {
    const p = DATA.profile;
    document.title = `${p.name} — Portfolio`;
    document.documentElement.lang = currentLang;

    els.brandName.textContent = p.name;
    els.footerName.textContent = p.name;
    els.footerYear.textContent = String(new Date().getFullYear());
    if (els.heroEyebrowText) {
      els.heroEyebrowText.textContent = localized(p.eyebrow);
    } else if (els.heroEyebrow) {
      els.heroEyebrow.textContent = localized(p.eyebrow);
    }
    els.heroAvailability.textContent = localized(p.availability);
    els.heroHeadline.textContent = localized(p.headline);
    els.heroSubheadline.textContent = localized(p.subheadline);
    els.metricProjectCount.textContent = padCount(DATA.projects.length);
    els.metricFocus.textContent = localized(p.focus);
    els.metricLocation.textContent = localized(p.location);
    els.contactEmail.textContent = p.email;
    els.langToggle.textContent = currentLang === "en" ? "FR" : "EN";

    // Static i18n text nodes
    document.querySelectorAll("[data-i18n]").forEach((node) => {
      const key = node.getAttribute("data-i18n");
      node.textContent = t(key);
    });

    // Placeholders
    els.inputName.placeholder = t("form.namePlaceholder");
    els.inputEmail.placeholder = t("form.emailPlaceholder");
    els.inputMessage.placeholder = t("form.messagePlaceholder");
    if (els.reviewName) els.reviewName.placeholder = t("reviews.namePlaceholder");
    if (els.reviewService) els.reviewService.placeholder = t("reviews.servicePlaceholder");
    if (els.reviewComment) els.reviewComment.placeholder = t("reviews.commentPlaceholder");

    // About paragraphs
    const paragraphs = localized(p.about);
    els.aboutCopy.innerHTML = Array.isArray(paragraphs)
      ? paragraphs.map((line) => `<p>${escapeHtml(line)}</p>`).join("")
      : "";

    // Services infinite 360 spotlight slider
    renderServicesSlider();

    // Video Editor & Collaboration section
    if (DATA.editor) {
      const ed = DATA.editor;
      if (els.editorLead) els.editorLead.textContent = localized(ed.lead);
      if (els.editorCtaTitle) els.editorCtaTitle.textContent = localized(ed.ctaTitle);
      if (els.editorCtaDesc) els.editorCtaDesc.textContent = localized(ed.ctaDesc);

      if (els.editorServicesGrid && Array.isArray(ed.services)) {
        els.editorServicesGrid.innerHTML = ed.services
          .map(
            (svc) => `
            <div class="editor-service-tile">
              <span class="editor-service-index mono">${escapeHtml(svc.index)}</span>
              <h3 class="editor-service-title">${escapeHtml(localized(svc.title))}</h3>
              <p class="editor-service-desc">${escapeHtml(localized(svc.desc))}</p>
            </div>
          `
          )
          .join("");
      }

      if (els.editorToolsList && Array.isArray(ed.tools)) {
        els.editorToolsList.innerHTML = ed.tools
          .map((tool) => `<span class="tag">${escapeHtml(tool)}</span>`)
          .join("");
      }

      if (els.editorPerksList) {
        const perks = localized(ed.perks);
        els.editorPerksList.innerHTML = Array.isArray(perks)
          ? perks
              .map(
                (perk) => `
                <li class="editor-perk-item">
                  <svg class="editor-perk-icon" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <polyline points="20 6 9 17 4 12"></polyline>
                  </svg>
                  <span>${escapeHtml(perk)}</span>
                </li>
              `
              )
              .join("")
          : "";
      }

      if (els.editorDirectLinks && Array.isArray(ed.links)) {
        els.editorDirectLinks.innerHTML = ed.links
          .map((link) => {
            const href = safeUrl(link.url, true);
            if (!href) return "";
            const isMail = /^mailto:/i.test(href);
            const attrs = isMail ? "" : ' target="_blank" rel="noopener noreferrer"';
            return `
              <a class="editor-direct-link" href="${escapeHtml(href)}"${attrs}>
                <span class="editor-direct-main">
                  <span class="editor-direct-label">${escapeHtml(localized(link.label))}</span>
                  <span class="editor-direct-handle mono">${escapeHtml(link.handle)}</span>
                </span>
                <span class="owner-card-arrow" aria-hidden="true">${arrowUpRightIcon()}</span>
              </a>
            `;
          })
          .join("");
      }
    }

    // Core Skills (percentage bars)
    if (els.coreSkillsList && Array.isArray(DATA.coreSkills)) {
      if (els.coreSkillsCount) {
        els.coreSkillsCount.textContent = padCount(DATA.coreSkills.length);
      }
      els.coreSkillsList.innerHTML = DATA.coreSkills
        .map(
          (skill) => `
          <div class="skill-bar-item">
            <div class="skill-bar-head">
              <span class="skill-bar-name">${escapeHtml(localized(skill.name))}</span>
              <span class="skill-bar-pct mono">${escapeHtml(skill.level)}%</span>
            </div>
            <div class="skill-bar-track" role="progressbar" aria-label="${escapeHtml(localized(skill.name))}" aria-valuenow="${escapeHtml(skill.level)}" aria-valuemin="0" aria-valuemax="100">
              <div class="skill-bar-fill" style="--pct: ${Number(skill.level) || 0}%"></div>
            </div>
          </div>
        `
        )
        .join("");
    }

    // Programming Languages
    if (els.languagesGrid && Array.isArray(DATA.languages)) {
      if (els.languagesCount) {
        els.languagesCount.textContent = padCount(DATA.languages.length);
      }
      els.languagesGrid.innerHTML = DATA.languages
        .map(
          (lang, idx) => `
          <div class="lang-tile">
            <span class="lang-index mono">${padCount(idx + 1)}</span>
            <span class="lang-name">${escapeHtml(lang)}</span>
          </div>
        `
        )
        .join("");
    }

    // Owner Of
    if (els.ownerOfList && Array.isArray(DATA.ownerOf)) {
      els.ownerOfList.innerHTML = DATA.ownerOf
        .map((item) => {
          const href = safeUrl(item.url);
          if (!href) return "";
          return `
          <a class="owner-card" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">
            <div class="owner-card-main">
              <div class="owner-card-top">
                <span class="owner-card-name">${escapeHtml(item.name)}</span>
                <span class="owner-card-badge mono">${escapeHtml(item.badge)}</span>
              </div>
              <p class="owner-card-role">${escapeHtml(localized(item.role))}</p>
            </div>
            <span class="owner-card-arrow" aria-hidden="true">${arrowUpRightIcon()}</span>
          </a>
        `;
        })
        .join("");
    }

    // Social links
    els.socialLinks.innerHTML = p.links
      .map((link) => {
        const href = safeUrl(link.url);
        if (!href) return "";
        return `
        <a class="social-link social-pill" href="${escapeHtml(href)}" target="_blank" rel="noopener noreferrer">
          <span>${escapeHtml(link.label)}</span>
          ${link.handle ? `<span class="social-handle mono">${escapeHtml(link.handle)}</span>` : ""}
          ${arrowUpRightIcon()}
        </a>
      `;
      })
      .join("");
  }

  function updateStarPickerUI() {
    if (!els.starPicker) return;
    const displayValue = hoveredRating || selectedRating;
    els.starPicker.querySelectorAll(".star-btn").forEach((btn) => {
      const val = Number(btn.getAttribute("data-value"));
      const isLit = val <= displayValue;
      btn.classList.toggle("is-lit", isLit);
      btn.setAttribute("aria-checked", val === selectedRating ? "true" : "false");
    });
    if (els.reviewRatingReadout) {
      els.reviewRatingReadout.textContent = `${selectedRating} / 5`;
    }
  }

  function renderReviewsSummary() {
    const STORE = window.REVIEWS_STORE;
    if (!STORE || !els.homeAvgScore) return;

    const reviews = STORE.getAll();
    const stats = STORE.getStats(reviews);

    if (els.reviewsCountBadge) {
      els.reviewsCountBadge.textContent = padCount(stats.count);
    }
    els.homeAvgScore.textContent = stats.count > 0 ? `${stats.average.toFixed(1)} / 5` : "—";
    els.homeAvgStars.innerHTML = STORE.renderStars(stats.average, 16);
    const word = stats.count === 1 ? t("reviews.reviewSingular") : t("reviews.reviewPlural");
    els.homeTotalLabel.textContent = `${stats.count} ${word}`;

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
    els.homeRatingBreakdown.innerHTML = barsHtml;

    if (reviews.length > 0) {
      const latest = reviews[0];
      els.latestReviewBox.innerHTML = `
        <div class="latest-review-head">
          <span class="mono latest-review-kicker">${escapeHtml(t("reviews.latestLabel"))}</span>
          ${STORE.renderStars(latest.rating, 13)}
        </div>
        <p class="latest-review-text">&ldquo;${escapeHtml(latest.comment)}&rdquo;</p>
        <div class="latest-review-author mono">
          <span>${escapeHtml(latest.name)}</span>
          ${latest.service ? `<span>&middot; ${escapeHtml(latest.service)}</span>` : ""}
        </div>
      `;
    } else {
      els.latestReviewBox.innerHTML = `<p class="latest-review-empty">${escapeHtml(t("reviews.empty"))}</p>`;
    }

    syncHomeReviewLockUI();
  }

  function syncHomeReviewLockUI() {
    const STORE = window.REVIEWS_STORE;
    if (!STORE || !els.reviewForm) return;
    const locked = typeof STORE.hasSubmitted === "function" && STORE.hasSubmitted();
    els.reviewForm.classList.toggle("is-review-locked", locked);

    let lockBox = els.reviewForm.querySelector(".review-locked-state");
    if (!locked) {
      if (lockBox) lockBox.remove();
      return;
    }

    if (!lockBox) {
      lockBox = document.createElement("div");
      lockBox.className = "review-locked-state";
      els.reviewForm.appendChild(lockBox);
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

    const deleteControls = confirmingDeleteHome
      ? `
        <button type="button" class="btn btn-danger" data-delete-own-confirm="1"${deletingOwnHome ? " disabled" : ""}>
          ${trashIcon()}
          <span>${escapeHtml(t(deletingOwnHome ? "reviews.deleting" : "reviews.confirmDelete"))}</span>
        </button>
        <button type="button" class="btn btn-secondary" data-delete-own-cancel="1"${deletingOwnHome ? " disabled" : ""}>
          <span>${escapeHtml(t("reviews.cancel"))}</span>
        </button>
      `
      : `
        <button type="button" class="btn btn-danger-subtle" data-delete-own-init="1">
          ${trashIcon()}
          <span>${escapeHtml(t("reviews.deleteOwn"))}</span>
        </button>
      `;

    lockBox.innerHTML = `
      <div class="review-locked-head">
        <span class="review-locked-icon" aria-hidden="true">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
        </span>
        <span class="badge-outline mono">${escapeHtml(t("reviews.alreadyBadge"))}</span>
      </div>
      <h3 class="review-locked-title">${escapeHtml(t("reviews.alreadyTitle"))}</h3>
      <p class="review-locked-desc">${escapeHtml(t("reviews.alreadySubmitted"))}</p>
      ${minePreview}
      <div class="review-locked-actions">
        ${deleteControls}
        <a href="reviews.html" class="btn btn-secondary">
          <span>${escapeHtml(t("reviews.seeAllLink"))}</span>
          ${arrowRightIcon()}
        </a>
      </div>
      <p class="form-status" id="home-delete-status" role="status" aria-live="polite"></p>
    `;
  }

  function getCategories() {
    const map = new Map();
    DATA.projects.forEach((project) => {
      const key = project.category && project.category.key ? project.category.key : "other";
      if (!map.has(key)) {
        map.set(key, localized(project.category));
      }
    });
    return Array.from(map.entries());
  }

  function renderFilters() {
    const categories = getCategories();
    const buttons = [
      { key: "all", label: t("projects.all") },
      ...categories.map(([key, label]) => ({ key, label })),
    ];

    els.projectFilters.innerHTML = buttons
      .map(
        (btn) => `
        <button
          type="button"
          class="filter-btn ${activeCategory === btn.key ? "is-active" : ""}"
          role="tab"
          aria-selected="${activeCategory === btn.key ? "true" : "false"}"
          data-category="${escapeHtml(btn.key)}"
        >
          ${escapeHtml(btn.label)}
        </button>
      `
      )
      .join("");
  }

  function buildProjectCardHtml(project, realIndex, isClone) {
    const extLinks = [];
    const safeRepo = safeUrl(project.repoUrl);
    const safeDownload = safeUrl(project.downloadUrl);
    const safeLive = safeUrl(project.liveUrl);

    if (safeRepo) {
      extLinks.push(
        `<a class="ext-link" href="${escapeHtml(safeRepo)}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("projects.code"))} ${arrowUpRightIcon()}</a>`
      );
    }

    let primaryCta = "";
    if (safeDownload) {
      primaryCta = `
        <a class="btn btn-primary card-cta-btn" href="${escapeHtml(safeDownload)}" download rel="noopener noreferrer">
          ${downloadIcon()}
          <span>${escapeHtml(t("projects.downloadInstaller"))}</span>
        </a>
      `;
    } else if (safeLive) {
      primaryCta = `
        <a class="btn btn-secondary card-cta-btn" href="${escapeHtml(safeLive)}" target="_blank" rel="noopener noreferrer">
          <span>${escapeHtml(t("projects.visitLive"))}</span>
          ${arrowUpRightIcon()}
        </a>
      `;
    }

    const cloneAttrs = isClone ? ` data-clone="true" aria-hidden="true"` : "";

    return `
      <article class="project-card" data-project-id="${escapeHtml(project.id)}" data-real-index="${realIndex}"${cloneAttrs}>
        <div class="card-preview" data-open-modal="${escapeHtml(project.id)}">
          ${renderProjectPreview(project)}
        </div>
        <div class="card-body">
          <div class="card-meta mono">
            <span class="card-meta-left">
              <span>${escapeHtml(project.index)}</span>
              <span>/</span>
              <span>${escapeHtml(project.year)}</span>
            </span>
            <span class="card-category">${escapeHtml(localized(project.category))}</span>
          </div>

          <h3 class="card-title">
            <button type="button" class="card-title-btn" data-open-modal="${escapeHtml(project.id)}"${isClone ? ' tabindex="-1"' : ""}>
              ${escapeHtml(project.title)}
            </button>
          </h3>

          <p class="card-summary">${escapeHtml(localized(project.summary))}</p>

          <div class="tag-list">
            ${project.stack.map((tech) => `<span class="tag">${escapeHtml(tech)}</span>`).join("")}
          </div>

          ${primaryCta ? `<div class="card-cta-wrap">${primaryCta}</div>` : ""}

          <div class="card-footer">
            <button type="button" class="card-action-link" data-open-modal="${escapeHtml(project.id)}"${isClone ? ' tabindex="-1"' : ""}>
              <span>${escapeHtml(t("projects.details"))}</span>
              ${arrowRightIcon()}
            </button>
            ${extLinks.length ? `<div class="card-ext-links">${extLinks.join("")}</div>` : ""}
          </div>
        </div>
      </article>
    `;
  }

  function renderProjects() {
    const filtered =
      activeCategory === "all"
        ? DATA.projects
        : DATA.projects.filter((p) => p.category && p.category.key === activeCategory);

    stopSliderAnimation();
    sliderFilteredProjects = filtered;
    sliderRealCount = filtered.length;
    sliderInfinite = sliderRealCount > 1;

    els.projectsCount.textContent = padCount(filtered.length);

    if (sliderRealCount === 0) {
      els.projectsGrid.innerHTML = "";
    } else if (sliderInfinite) {
      const totalTrack = sliderRealCount + SLIDER_CLONE_COUNT * 2;
      const parts = [];
      for (let k = 0; k < totalTrack; k++) {
        const realIdx = (((k - SLIDER_CLONE_COUNT) % sliderRealCount) + sliderRealCount) % sliderRealCount;
        const isClone = k < SLIDER_CLONE_COUNT || k >= SLIDER_CLONE_COUNT + sliderRealCount;
        parts.push(buildProjectCardHtml(filtered[realIdx], realIdx, isClone));
      }
      els.projectsGrid.innerHTML = parts.join("");
    } else {
      els.projectsGrid.innerHTML = buildProjectCardHtml(filtered[0], 0, false);
    }

    sliderTrackIndex = sliderInfinite ? SLIDER_CLONE_COUNT : 0;
    sliderAutoplayElapsed = 0;
    sliderLastActiveIndex = -1;
    snapTrackToIndex(sliderTrackIndex);
    requestAnimationFrame(() => {
      snapTrackToIndex(sliderTrackIndex);
    });
  }

  const SERVICES_AUTOPLAY_MS = 4600;
  const SERVICES_CLONE_COUNT = 3;
  const SERVICES_ANIM_MS = 560;

  let servicesItems = [];
  let servicesRealCount = 0;
  let servicesInfinite = false;
  let servicesTrackIndex = 0;
  let servicesCurrentX = 0;
  let servicesAnimRaf = 0;
  let servicesAnimating = false;
  let servicesAutoplayEnabled = true;
  let servicesHoverPaused = false;
  let servicesDragging = false;
  let servicesAutoplayElapsed = 0;
  let servicesLastFrame = 0;
  let servicesLastActiveIndex = -1;

  function renderServicePreview(svc) {
    if (svc.id === "pc-optimiser") {
      return `
        <div class="preview-canvas" aria-hidden="true">
          <div class="mock-window">
            <div class="mock-topbar">
              <div class="mock-dots"><span></span><span></span><span></span></div>
              <span class="mock-path">pc-optimiser / telemetry &middot; win-x64</span>
            </div>
            <div class="svc-stage">
              <div class="svc-meter-list">
                <div class="svc-meter-row">
                  <div class="svc-meter-head">
                    <span>FPS Stability &amp; Frame Pacing</span>
                    <span class="svc-meter-val">+42%</span>
                  </div>
                  <div class="svc-meter-bar"><div class="svc-meter-fill" style="width: 92%;"></div></div>
                </div>
                <div class="svc-meter-row">
                  <div class="svc-meter-head">
                    <span>Input &amp; Network Latency</span>
                    <span class="svc-meter-val">-38%</span>
                  </div>
                  <div class="svc-meter-bar"><div class="svc-meter-fill" style="width: 84%;"></div></div>
                </div>
                <div class="svc-meter-row">
                  <div class="svc-meter-head">
                    <span>System Debloat &amp; Startup Clean</span>
                    <span class="svc-meter-val">100%</span>
                  </div>
                  <div class="svc-meter-bar"><div class="svc-meter-fill" style="width: 98%;"></div></div>
                </div>
              </div>
              <div class="svc-stage-footer">
                <span>Restore Point &middot; DNS 1.1.1.1</span>
                <span class="edu-live-pill">Safe</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (svc.id === "video-editor") {
      return `
        <div class="preview-canvas" aria-hidden="true">
          <div class="mock-window">
            <div class="mock-topbar">
              <div class="mock-dots"><span></span><span></span><span></span></div>
              <span class="mock-path">video-studio / 4k &middot; 120fps &middot; cc</span>
            </div>
            <div class="svc-stage">
              <div class="svc-nle-tracks">
                <div class="svc-nle-playhead"></div>
                <div class="svc-nle-row">
                  <span class="nle-label mono">V2</span>
                  <div class="svc-nle-lane">
                    <span class="svc-nle-clip is-accent" style="left: 6%; width: 38%;">Color Grade</span>
                    <span class="svc-nle-clip is-accent" style="left: 48%; width: 44%;">Velocity &amp; VFX</span>
                  </div>
                </div>
                <div class="svc-nle-row">
                  <span class="nle-label mono">V1</span>
                  <div class="svc-nle-lane">
                    <span class="svc-nle-clip" style="left: 0%; width: 30%;">Hook</span>
                    <span class="svc-nle-clip" style="left: 32%; width: 40%;">Main Cut</span>
                    <span class="svc-nle-clip" style="left: 74%; width: 26%;">Outro</span>
                  </div>
                </div>
                <div class="svc-nle-row">
                  <span class="nle-label mono">A1</span>
                  <div class="svc-nle-lane">
                    <span class="svc-nle-clip" style="left: 0%; width: 100%;">Beat Sync &middot; SFX &middot; Mastering</span>
                  </div>
                </div>
              </div>
              <div class="svc-stage-footer">
                <span>After Effects &middot; Premiere Pro</span>
                <span class="edu-live-pill">120 FPS</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (svc.id === "developer") {
      return `
        <div class="preview-canvas" aria-hidden="true">
          <div class="mock-window">
            <div class="mock-topbar">
              <div class="mock-dots"><span></span><span></span><span></span></div>
              <span class="mock-path">dev-studio / app.ts &middot; .net8</span>
            </div>
            <div class="svc-stage">
              <div class="svc-code-lines">
                <div class="svc-code-line"><span class="svc-code-num">01</span><span><span class="svc-code-kw">export async function</span> buildApp() {</span></div>
                <div class="svc-code-line is-active"><span class="svc-code-num">02</span><span>&nbsp;&nbsp;<span class="svc-code-kw">const</span> stack = ["C#", "TS", "Python"];<span class="svc-code-caret"></span></span></div>
                <div class="svc-code-line"><span class="svc-code-num">03</span><span>&nbsp;&nbsp;<span class="svc-code-kw">return</span> deploy({ speed: "60fps", clean: true });</span></div>
                <div class="svc-code-line"><span class="svc-code-num">04</span><span>}</span></div>
              </div>
              <div class="svc-stage-footer">
                <span>Desktop &middot; Web &middot; Bots &amp; APIs</span>
                <span class="edu-live-pill">0 Errors</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (svc.id === "discord-setup") {
      return `
        <div class="preview-canvas" aria-hidden="true">
          <div class="mock-window">
            <div class="mock-topbar">
              <div class="mock-dots"><span></span><span></span><span></span></div>
              <span class="mock-path">discord-setup / architecture &middot; security</span>
            </div>
            <div class="svc-stage">
              <div class="svc-dc-layout">
                <div class="svc-dc-box">
                  <span class="svc-dc-title">Channels</span>
                  <span class="svc-dc-chan is-active"># verify-rules</span>
                  <span class="svc-dc-chan"># support-tickets</span>
                  <span class="svc-dc-chan"># audit-security</span>
                </div>
                <div class="svc-dc-box">
                  <span class="svc-dc-title">Roles &amp; Guard</span>
                  <div class="svc-dc-roles">
                    <span class="svc-dc-role">@Owner</span>
                    <span class="svc-dc-role">@Mod</span>
                    <span class="svc-dc-role">@VIP</span>
                    <span class="svc-dc-role">AutoRole</span>
                  </div>
                </div>
              </div>
              <div class="svc-stage-footer">
                <span>Permissions &middot; Tickets &middot; Bots</span>
                <span class="edu-live-pill">Anti-Nuke</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    if (svc.id === "pc-analyser") {
      return `
        <div class="preview-canvas" aria-hidden="true">
          <div class="mock-window">
            <div class="mock-topbar">
              <div class="mock-dots"><span></span><span></span><span></span></div>
              <span class="mock-path">pc-analyser / hardware-audit</span>
            </div>
            <div class="svc-stage">
              <div class="svc-scan-wrap">
                <div class="svc-scan-beam"></div>
                <div class="svc-diag-grid">
                  <div class="svc-diag-cell">
                    <span class="svc-diag-k">CPU Thermals</span>
                    <span class="svc-diag-v">42&deg;C &middot; Optimal</span>
                  </div>
                  <div class="svc-diag-cell">
                    <span class="svc-diag-k">GPU Load</span>
                    <span class="svc-diag-v">54&deg;C &middot; Healthy</span>
                  </div>
                  <div class="svc-diag-cell">
                    <span class="svc-diag-k">Bottleneck</span>
                    <span class="svc-diag-v">0% Detected</span>
                  </div>
                  <div class="svc-diag-cell">
                    <span class="svc-diag-k">Processes</span>
                    <span class="svc-diag-v">Audited &middot; Clean</span>
                  </div>
                </div>
              </div>
              <div class="svc-stage-footer">
                <span>Hardware &middot; Thermals &middot; Crash Audit</span>
                <span class="edu-live-pill">Verified</span>
              </div>
            </div>
          </div>
        </div>
      `;
    }

    return `
      <div class="preview-canvas" aria-hidden="true">
        <div class="mock-window">
          <div class="mock-topbar">
            <div class="mock-dots"><span></span><span></span><span></span></div>
            <span class="mock-path">custom-solutions / tailored-bundle</span>
          </div>
          <div class="svc-stage">
            <div class="svc-bundle-grid">
              <div class="svc-bundle-node is-accent"><span class="svc-bundle-dot"></span><span>Custom Bots</span></div>
              <div class="svc-bundle-node"><span class="svc-bundle-dot"></span><span>Editing Packs</span></div>
              <div class="svc-bundle-node"><span class="svc-bundle-dot"></span><span>Tech Support</span></div>
              <div class="svc-bundle-node is-accent"><span class="svc-bundle-dot"></span><span>Full Bundles</span></div>
            </div>
            <div class="svc-stage-footer">
              <span>Multi-Service &middot; Fast Delivery</span>
              <span class="edu-live-pill">Custom</span>
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function buildServiceCardHtml(svc, realIndex, isClone) {
    const cloneAttrs = isClone ? ` data-clone="true" aria-hidden="true"` : "";
    const tabAttr = isClone ? ' tabindex="-1"' : "";
    const serviceLabel = currentLang === "fr" ? "Service" : "Service";
    return `
      <article class="service-card" data-service-id="${escapeHtml(svc.id)}" data-real-index="${realIndex}"${cloneAttrs}>
        <div class="card-preview service-preview">
          ${renderServicePreview(svc)}
        </div>
        <div class="service-card-body">
          <div class="card-meta mono">
            <span class="card-meta-left">
              <span>${escapeHtml(svc.index)}</span>
              <span>/</span>
              <span>${escapeHtml(serviceLabel)}</span>
            </span>
            <span class="service-icon-box" aria-hidden="true">${serviceIcon(svc.icon)}</span>
          </div>
          <h3 class="card-title">${escapeHtml(localized(svc.title))}</h3>
          <p class="card-summary">${escapeHtml(localized(svc.desc))}</p>
          <div class="tag-list">
            ${(Array.isArray(svc.tags) ? svc.tags : []).map((tag) => `<span class="tag">${escapeHtml(tag)}</span>`).join("")}
          </div>
          <div class="card-cta-wrap">
            <a href="#contact" class="btn btn-secondary card-cta-btn" data-service-prefill="${escapeHtml(svc.id)}"${tabAttr}>
              <span>${escapeHtml(t("services.request"))}</span>
              ${arrowRightIcon()}
            </a>
          </div>
        </div>
      </article>
    `;
  }

  function getServicesCards() {
    return els.servicesGrid ? Array.from(els.servicesGrid.querySelectorAll(".service-card")) : [];
  }

  function getServicesGeometry() {
    const cards = getServicesCards();
    if (!cards.length || !els.servicesViewport || !els.servicesGrid) {
      return { cards, vpW: 0, cardW: 0, gap: 20, step: 0 };
    }
    const vpW = els.servicesViewport.clientWidth;
    const cardW = cards[0].offsetWidth;
    const gap = parseFloat(window.getComputedStyle(els.servicesGrid).gap) || 20;
    return { cards, vpW, cardW, gap, step: cardW + gap };
  }

  function getServicesTrackXForIndex(trackIdx, geom) {
    const g = geom || getServicesGeometry();
    return (g.vpW - g.cardW) / 2 - trackIdx * g.step;
  }

  function servicesTrackToRealIndex(trackIdx) {
    if (servicesRealCount <= 0) return 0;
    if (!servicesInfinite) return Math.min(servicesRealCount - 1, Math.max(0, trackIdx));
    return (((trackIdx - SERVICES_CLONE_COUNT) % servicesRealCount) + servicesRealCount) % servicesRealCount;
  }

  function stopServicesAnimation() {
    if (servicesAnimRaf) {
      cancelAnimationFrame(servicesAnimRaf);
      servicesAnimRaf = 0;
    }
    servicesAnimating = false;
    if (els.servicesGrid) els.servicesGrid.classList.remove("is-animating");
  }

  function applyServicesTrackTransform(x, activeTrackOverride) {
    servicesCurrentX = x;
    if (!els.servicesGrid) return;
    els.servicesGrid.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;

    const g = getServicesGeometry();
    if (!g.cards.length || !g.step) return;

    const vpCenter = g.vpW / 2;
    let closestIdx = 0;
    let closestDist = Infinity;

    g.cards.forEach((card, idx) => {
      const cardCenter = x + idx * g.step + g.cardW / 2;
      const normDist = Math.abs(cardCenter - vpCenter) / g.step;
      if (normDist < closestDist) {
        closestDist = normDist;
        closestIdx = idx;
      }

      const near = Math.max(0, 1 - Math.min(1, normDist));
      const farT = Math.max(0, Math.min(1, normDist - 1));

      const scale = normDist <= 1 ? 0.9 + 0.1 * near : 0.9 - 0.05 * farT;
      const opacity = normDist <= 1 ? 0.5 + 0.5 * near : 0.5 - 0.22 * farT;
      const liftY = normDist <= 1 ? 6 * (1 - near) : 6 + 4 * farT;
      const sat = normDist <= 1 ? 0.7 + 0.3 * near : 0.7 - 0.2 * farT;

      card.style.setProperty("--card-scale", scale.toFixed(4));
      card.style.setProperty("--card-opacity", opacity.toFixed(4));
      card.style.setProperty("--card-y", `${liftY.toFixed(2)}px`);
      card.style.setProperty("--card-sat", sat.toFixed(4));
    });

    const focusIdx = typeof activeTrackOverride === "number" ? activeTrackOverride : closestIdx;
    g.cards.forEach((card, idx) => {
      const dist = Math.abs(idx - focusIdx);
      card.classList.toggle("is-selected", dist === 0);
      card.classList.toggle("is-side", dist === 1);
      card.classList.toggle("is-far", dist >= 2);
    });

    if (servicesDragging) {
      updateServicesSliderUI(servicesTrackToRealIndex(focusIdx));
    }
  }

  function normalizeServicesInfiniteTrack() {
    if (!servicesInfinite || servicesRealCount <= 1 || !els.servicesGrid) return;
    const minReal = SERVICES_CLONE_COUNT;
    const maxReal = SERVICES_CLONE_COUNT + servicesRealCount - 1;
    if (servicesTrackIndex >= minReal && servicesTrackIndex <= maxReal) return;

    const g = getServicesGeometry();
    if (!g.step) return;
    const realIdx = servicesTrackToRealIndex(servicesTrackIndex);
    const wrappedIdx = SERVICES_CLONE_COUNT + realIdx;
    const deltaTracks = wrappedIdx - servicesTrackIndex;
    servicesTrackIndex = wrappedIdx;
    const wrappedX = servicesCurrentX - deltaTracks * g.step;

    els.servicesGrid.classList.add("is-instant");
    applyServicesTrackTransform(wrappedX, servicesTrackIndex);
    void els.servicesGrid.offsetWidth;
    els.servicesGrid.classList.remove("is-instant");
  }

  function snapServicesTrackToIndex(trackIdx) {
    stopServicesAnimation();
    servicesTrackIndex = trackIdx;
    const g = getServicesGeometry();
    if (!g.cards.length || !g.step) {
      updateServicesSliderUI(0);
      return;
    }
    const targetX = getServicesTrackXForIndex(trackIdx, g);
    els.servicesGrid.classList.add("is-instant");
    applyServicesTrackTransform(targetX, trackIdx);
    void els.servicesGrid.offsetWidth;
    els.servicesGrid.classList.remove("is-instant");
    updateServicesSliderUI(servicesTrackToRealIndex(trackIdx));
  }

  function animateServicesToTrackIndex(targetTrackIdx, durationMs) {
    const g = getServicesGeometry();
    if (!g.cards.length || !g.step) return;

    stopServicesAnimation();
    servicesTrackIndex = targetTrackIdx;
    servicesAutoplayElapsed = 0;

    updateServicesSliderUI(servicesTrackToRealIndex(targetTrackIdx));

    const startX = servicesCurrentX;
    const endX = getServicesTrackXForIndex(targetTrackIdx, g);
    const deltaX = endX - startX;
    const duration = typeof durationMs === "number" ? durationMs : SERVICES_ANIM_MS;

    if (Math.abs(deltaX) < 0.5 || duration <= 0) {
      applyServicesTrackTransform(endX, targetTrackIdx);
      normalizeServicesInfiniteTrack();
      return;
    }

    servicesAnimating = true;
    els.servicesGrid.classList.add("is-animating");
    const startTime = performance.now();

    function step(now) {
      const tNorm = Math.min(1, (now - startTime) / duration);
      const eased = 1 - Math.pow(1 - tNorm, 3.6);
      applyServicesTrackTransform(startX + deltaX * eased);

      if (tNorm < 1) {
        servicesAnimRaf = requestAnimationFrame(step);
      } else {
        servicesAnimRaf = 0;
        servicesAnimating = false;
        applyServicesTrackTransform(endX, targetTrackIdx);
        normalizeServicesInfiniteTrack();
        void els.servicesGrid.offsetWidth;
        els.servicesGrid.classList.remove("is-animating");
      }
    }

    servicesAnimRaf = requestAnimationFrame(step);
  }

  function stepServicesBy(delta) {
    if (servicesRealCount <= 1) return;
    normalizeServicesInfiniteTrack();
    const cards = getServicesCards();
    const nextIdx = servicesTrackIndex + delta;
    if (nextIdx >= 0 && nextIdx < cards.length) {
      animateServicesToTrackIndex(nextIdx);
    }
  }

  function goToRealServiceSlide(targetRealIdx) {
    if (servicesRealCount <= 1) return;
    normalizeServicesInfiniteTrack();
    const currentReal = servicesTrackToRealIndex(servicesTrackIndex);
    const target = ((targetRealIdx % servicesRealCount) + servicesRealCount) % servicesRealCount;
    if (target === currentReal) {
      animateServicesToTrackIndex(servicesTrackIndex, 340);
      return;
    }

    let delta = target - currentReal;
    if (delta > servicesRealCount / 2) delta -= servicesRealCount;
    if (delta < -servicesRealCount / 2) delta += servicesRealCount;

    const cards = getServicesCards();
    const candidate = servicesTrackIndex + delta;
    if (candidate >= 0 && candidate < cards.length) {
      const dur = Math.abs(delta) > 1 ? Math.round(SERVICES_ANIM_MS * 1.15) : SERVICES_ANIM_MS;
      animateServicesToTrackIndex(candidate, dur);
    } else {
      animateServicesToTrackIndex(SERVICES_CLONE_COUNT + target);
    }
  }

  function updateServicesProgressFill() {
    if (!els.servicesDots) return;
    const activeDot = els.servicesDots.querySelector(".slider-dot.is-active");
    if (!activeDot) return;
    const ratio =
      !servicesAutoplayEnabled || servicesRealCount <= 1
        ? 1
        : Math.min(1, Math.max(0.06, servicesAutoplayElapsed / SERVICES_AUTOPLAY_MS));
    activeDot.style.setProperty("--progress", ratio.toFixed(3));
  }

  function updateServicesSliderUI(forcedRealIndex) {
    if (!els.servicesSliderControls) return;
    const total = servicesRealCount;
    const activeIndex =
      typeof forcedRealIndex === "number" ? forcedRealIndex : servicesTrackToRealIndex(servicesTrackIndex);

    if (total === 0) {
      els.servicesSliderControls.hidden = true;
      return;
    }
    els.servicesSliderControls.hidden = false;

    const slideChanged = servicesLastActiveIndex !== activeIndex;
    if (els.servicesIndicator) {
      els.servicesIndicator.textContent = `${padCount(activeIndex + 1)} / ${padCount(total)}`;
    }
    if (els.servicesActiveTitle && servicesItems[activeIndex]) {
      const nextTitle = localized(servicesItems[activeIndex].title) || "";
      if (els.servicesActiveTitle.textContent !== nextTitle) {
        els.servicesActiveTitle.textContent = nextTitle;
        if (servicesLastActiveIndex !== -1) {
          els.servicesActiveTitle.classList.remove("is-swapping");
          void els.servicesActiveTitle.offsetWidth;
          els.servicesActiveTitle.classList.add("is-swapping");
        }
      }
    }

    if (els.servicesViewport) {
      els.servicesViewport.classList.toggle("has-left-fade", servicesInfinite);
      els.servicesViewport.classList.toggle("has-right-fade", servicesInfinite);
    }

    if (els.servicesDots) {
      if (els.servicesDots.children.length !== total) {
        let dotsHtml = "";
        for (let i = 0; i < total; i++) {
          dotsHtml += `<button type="button" class="slider-dot ${i === activeIndex ? "is-active" : ""}" data-slide="${i}" role="tab" aria-selected="${i === activeIndex ? "true" : "false"}" aria-label="Service ${i + 1}"><span class="slider-dot-fill"></span></button>`;
        }
        els.servicesDots.innerHTML = dotsHtml;
      } else if (slideChanged) {
        Array.from(els.servicesDots.children).forEach((dot, i) => {
          const isActive = i === activeIndex;
          dot.classList.toggle("is-active", isActive);
          dot.setAttribute("aria-selected", isActive ? "true" : "false");
          if (!isActive) dot.style.removeProperty("--progress");
        });
      }
    }
    servicesLastActiveIndex = activeIndex;
    updateServicesProgressFill();

    const canSlide = total > 1;
    if (els.servicesPrev) els.servicesPrev.disabled = !canSlide;
    if (els.servicesNext) els.servicesNext.disabled = !canSlide;
    if (els.servicesAutoplay) {
      els.servicesAutoplay.disabled = !canSlide;
      els.servicesAutoplay.classList.toggle("is-paused", !servicesAutoplayEnabled);
      els.servicesAutoplay.setAttribute("aria-pressed", servicesAutoplayEnabled ? "false" : "true");
    }
  }

  function setupServicesAutoplay() {
    function frame(now) {
      if (!servicesLastFrame) servicesLastFrame = now;
      const dt = Math.min(100, now - servicesLastFrame);
      servicesLastFrame = now;

      const modalOpen = els.modal && !els.modal.hidden;
      const shouldRun =
        servicesAutoplayEnabled &&
        !servicesHoverPaused &&
        !servicesDragging &&
        !servicesAnimating &&
        !modalOpen &&
        !document.hidden &&
        servicesRealCount > 1;

      if (shouldRun) {
        servicesAutoplayElapsed += dt;
        if (servicesAutoplayElapsed >= SERVICES_AUTOPLAY_MS) {
          servicesAutoplayElapsed = 0;
          stepServicesBy(1);
        } else {
          updateServicesProgressFill();
        }
      }

      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function renderServicesSlider() {
    if (!els.servicesGrid || !Array.isArray(DATA.services)) return;
    const prevReal = servicesRealCount > 0 ? servicesTrackToRealIndex(servicesTrackIndex) : 0;

    stopServicesAnimation();
    servicesItems = DATA.services;
    servicesRealCount = servicesItems.length;
    servicesInfinite = servicesRealCount > 1;

    if (els.servicesCount) {
      els.servicesCount.textContent = padCount(servicesRealCount);
    }

    if (servicesRealCount === 0) {
      els.servicesGrid.innerHTML = "";
    } else if (servicesInfinite) {
      const totalTrack = servicesRealCount + SERVICES_CLONE_COUNT * 2;
      const parts = [];
      for (let k = 0; k < totalTrack; k++) {
        const realIdx = (((k - SERVICES_CLONE_COUNT) % servicesRealCount) + servicesRealCount) % servicesRealCount;
        const isClone = k < SERVICES_CLONE_COUNT || k >= SERVICES_CLONE_COUNT + servicesRealCount;
        parts.push(buildServiceCardHtml(servicesItems[realIdx], realIdx, isClone));
      }
      els.servicesGrid.innerHTML = parts.join("");
    } else {
      els.servicesGrid.innerHTML = buildServiceCardHtml(servicesItems[0], 0, false);
    }

    const startReal = prevReal < servicesRealCount ? prevReal : 0;
    servicesTrackIndex = servicesInfinite ? SERVICES_CLONE_COUNT + startReal : 0;
    servicesAutoplayElapsed = 0;
    servicesLastActiveIndex = -1;
    snapServicesTrackToIndex(servicesTrackIndex);
    requestAnimationFrame(() => {
      snapServicesTrackToIndex(servicesTrackIndex);
    });
  }

  const AUTOPLAY_MS = 5500;
  const SLIDER_CLONE_COUNT = 3;
  const SLIDER_ANIM_MS = 580;

  let sliderFilteredProjects = [];
  let sliderRealCount = 0;
  let sliderInfinite = false;
  let sliderTrackIndex = 0;
  let sliderCurrentX = 0;
  let sliderAnimRaf = 0;
  let sliderAnimating = false;
  let sliderAutoplayEnabled = true;
  let sliderHoverPaused = false;
  let sliderDragging = false;
  let sliderAutoplayElapsed = 0;
  let sliderLastFrame = 0;
  let sliderLastActiveIndex = -1;

  function getSliderCards() {
    return els.projectsGrid ? Array.from(els.projectsGrid.querySelectorAll(".project-card")) : [];
  }

  function getSliderGeometry() {
    const cards = getSliderCards();
    if (!cards.length || !els.projectsViewport || !els.projectsGrid) {
      return { cards, vpW: 0, cardW: 0, gap: 20, step: 0 };
    }
    const vpW = els.projectsViewport.clientWidth;
    const cardW = cards[0].offsetWidth;
    const gap = parseFloat(window.getComputedStyle(els.projectsGrid).gap) || 20;
    return { cards, vpW, cardW, gap, step: cardW + gap };
  }

  function getTrackXForIndex(trackIdx, geom) {
    const g = geom || getSliderGeometry();
    return (g.vpW - g.cardW) / 2 - trackIdx * g.step;
  }

  function trackToRealIndex(trackIdx) {
    if (sliderRealCount <= 0) return 0;
    if (!sliderInfinite) return Math.min(sliderRealCount - 1, Math.max(0, trackIdx));
    return (((trackIdx - SLIDER_CLONE_COUNT) % sliderRealCount) + sliderRealCount) % sliderRealCount;
  }

  function stopSliderAnimation() {
    if (sliderAnimRaf) {
      cancelAnimationFrame(sliderAnimRaf);
      sliderAnimRaf = 0;
    }
    sliderAnimating = false;
    if (els.projectsGrid) els.projectsGrid.classList.remove("is-animating");
  }

  function applyTrackTransform(x, activeTrackOverride) {
    sliderCurrentX = x;
    if (!els.projectsGrid) return;
    els.projectsGrid.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;

    const g = getSliderGeometry();
    if (!g.cards.length || !g.step) return;

    const vpCenter = g.vpW / 2;
    let closestIdx = 0;
    let closestDist = Infinity;

    g.cards.forEach((card, idx) => {
      const cardCenter = x + idx * g.step + g.cardW / 2;
      const normDist = Math.abs(cardCenter - vpCenter) / g.step;
      if (normDist < closestDist) {
        closestDist = normDist;
        closestIdx = idx;
      }

      // Smooth continuous spotlight curves synced pixel-for-pixel with motion
      const near = Math.max(0, 1 - Math.min(1, normDist));
      const farT = Math.max(0, Math.min(1, normDist - 1));

      const scale = normDist <= 1 ? 0.9 + 0.1 * near : 0.9 - 0.05 * farT;
      const opacity = normDist <= 1 ? 0.5 + 0.5 * near : 0.5 - 0.22 * farT;
      const liftY = normDist <= 1 ? 6 * (1 - near) : 6 + 4 * farT;
      const sat = normDist <= 1 ? 0.7 + 0.3 * near : 0.7 - 0.2 * farT;

      card.style.setProperty("--card-scale", scale.toFixed(4));
      card.style.setProperty("--card-opacity", opacity.toFixed(4));
      card.style.setProperty("--card-y", `${liftY.toFixed(2)}px`);
      card.style.setProperty("--card-sat", sat.toFixed(4));
    });

    const focusIdx = typeof activeTrackOverride === "number" ? activeTrackOverride : closestIdx;
    g.cards.forEach((card, idx) => {
      const dist = Math.abs(idx - focusIdx);
      card.classList.toggle("is-selected", dist === 0);
      card.classList.toggle("is-side", dist === 1);
      card.classList.toggle("is-far", dist >= 2);
    });

    if (sliderDragging) {
      updateSliderUI(trackToRealIndex(focusIdx));
    }
  }

  function normalizeInfiniteTrack() {
    if (!sliderInfinite || sliderRealCount <= 1 || !els.projectsGrid) return;
    const minReal = SLIDER_CLONE_COUNT;
    const maxReal = SLIDER_CLONE_COUNT + sliderRealCount - 1;
    if (sliderTrackIndex >= minReal && sliderTrackIndex <= maxReal) return;

    const g = getSliderGeometry();
    if (!g.step) return;
    const realIdx = trackToRealIndex(sliderTrackIndex);
    const wrappedIdx = SLIDER_CLONE_COUNT + realIdx;
    const deltaTracks = wrappedIdx - sliderTrackIndex;
    sliderTrackIndex = wrappedIdx;
    const wrappedX = sliderCurrentX - deltaTracks * g.step;

    // Atomic zero-transition swap so the clone->real loop boundary is 100% invisible
    els.projectsGrid.classList.add("is-instant");
    applyTrackTransform(wrappedX, sliderTrackIndex);
    void els.projectsGrid.offsetWidth;
    els.projectsGrid.classList.remove("is-instant");
  }

  function snapTrackToIndex(trackIdx) {
    stopSliderAnimation();
    sliderTrackIndex = trackIdx;
    const g = getSliderGeometry();
    if (!g.cards.length || !g.step) {
      updateSliderUI(0);
      return;
    }
    const targetX = getTrackXForIndex(trackIdx, g);
    els.projectsGrid.classList.add("is-instant");
    applyTrackTransform(targetX, trackIdx);
    void els.projectsGrid.offsetWidth;
    els.projectsGrid.classList.remove("is-instant");
    updateSliderUI(trackToRealIndex(trackIdx));
  }

  function animateToTrackIndex(targetTrackIdx, durationMs) {
    const g = getSliderGeometry();
    if (!g.cards.length || !g.step) return;

    stopSliderAnimation();
    sliderTrackIndex = targetTrackIdx;
    sliderAutoplayElapsed = 0;

    updateSliderUI(trackToRealIndex(targetTrackIdx));

    const startX = sliderCurrentX;
    const endX = getTrackXForIndex(targetTrackIdx, g);
    const deltaX = endX - startX;

    if (Math.abs(deltaX) < 0.5) {
      applyTrackTransform(endX, targetTrackIdx);
      normalizeInfiniteTrack();
      return;
    }

    const duration = durationMs || SLIDER_ANIM_MS;
    const startTime = performance.now();
    sliderAnimating = true;
    els.projectsGrid.classList.add("is-animating");

    // Smooth ease-out curve: snappy launch with a silky frictionless settle
    const ease = (t) => 1 - Math.pow(1 - t, 3.6);

    const tick = (now) => {
      const elapsed = now - startTime;
      const t = Math.min(1, elapsed / duration);
      const curX = startX + deltaX * ease(t);
      applyTrackTransform(curX);

      if (t < 1) {
        sliderAnimRaf = requestAnimationFrame(tick);
      } else {
        sliderAnimRaf = 0;
        sliderAnimating = false;
        applyTrackTransform(endX, targetTrackIdx);
        normalizeInfiniteTrack();
        void els.projectsGrid.offsetWidth;
        els.projectsGrid.classList.remove("is-animating");
      }
    };

    sliderAnimRaf = requestAnimationFrame(tick);
  }

  function stepSliderBy(delta) {
    if (sliderRealCount <= 1) return;
    normalizeInfiniteTrack();
    const cards = getSliderCards();
    const nextIdx = sliderTrackIndex + delta;
    if (nextIdx >= 0 && nextIdx < cards.length) {
      animateToTrackIndex(nextIdx);
    } else {
      const realIdx = trackToRealIndex(nextIdx);
      animateToTrackIndex(SLIDER_CLONE_COUNT + realIdx);
    }
  }

  function goToRealSlide(targetRealIdx) {
    if (sliderRealCount <= 1) return;
    normalizeInfiniteTrack();
    const currentReal = trackToRealIndex(sliderTrackIndex);
    const target = ((targetRealIdx % sliderRealCount) + sliderRealCount) % sliderRealCount;
    if (target === currentReal) {
      animateToTrackIndex(sliderTrackIndex, 340);
      return;
    }

    // Choose shortest circular direction around the infinite loop
    let delta = target - currentReal;
    if (delta > sliderRealCount / 2) delta -= sliderRealCount;
    if (delta < -sliderRealCount / 2) delta += sliderRealCount;

    const cards = getSliderCards();
    const candidate = sliderTrackIndex + delta;
    if (candidate >= 0 && candidate < cards.length) {
      const dur = Math.abs(delta) > 1 ? Math.round(SLIDER_ANIM_MS * 1.15) : SLIDER_ANIM_MS;
      animateToTrackIndex(candidate, dur);
    } else {
      animateToTrackIndex(SLIDER_CLONE_COUNT + target);
    }
  }

  function updateSliderProgressFill() {
    if (!els.sliderDots) return;
    const activeDot = els.sliderDots.querySelector(".slider-dot.is-active");
    if (!activeDot) return;
    const ratio =
      !sliderAutoplayEnabled || sliderRealCount <= 1
        ? 1
        : Math.min(1, Math.max(0.06, sliderAutoplayElapsed / AUTOPLAY_MS));
    activeDot.style.setProperty("--progress", ratio.toFixed(3));
  }

  function updateSliderUI(forcedRealIndex) {
    if (!els.sliderControls) return;
    const total = sliderRealCount;
    const activeIndex =
      typeof forcedRealIndex === "number" ? forcedRealIndex : trackToRealIndex(sliderTrackIndex);

    if (total === 0) {
      els.sliderControls.hidden = true;
      return;
    }
    els.sliderControls.hidden = false;

    const slideChanged = sliderLastActiveIndex !== activeIndex;
    els.sliderIndicator.textContent = `${padCount(activeIndex + 1)} / ${padCount(total)}`;
    if (els.sliderActiveTitle && sliderFilteredProjects[activeIndex]) {
      const nextTitle = sliderFilteredProjects[activeIndex].title || "";
      if (els.sliderActiveTitle.textContent !== nextTitle) {
        els.sliderActiveTitle.textContent = nextTitle;
        if (sliderLastActiveIndex !== -1) {
          els.sliderActiveTitle.classList.remove("is-swapping");
          void els.sliderActiveTitle.offsetWidth;
          els.sliderActiveTitle.classList.add("is-swapping");
        }
      }
    }

    // Soft side fade masks on both edges whenever infinite flanking cards exist
    if (els.projectsViewport) {
      els.projectsViewport.classList.toggle("has-left-fade", sliderInfinite);
      els.projectsViewport.classList.toggle("has-right-fade", sliderInfinite);
    }

    // Rebuild dot nodes only when slide count changes so active pill width animates smoothly
    if (els.sliderDots.children.length !== total) {
      let dotsHtml = "";
      for (let i = 0; i < total; i++) {
        dotsHtml += `<button type="button" class="slider-dot ${i === activeIndex ? "is-active" : ""}" data-slide="${i}" role="tab" aria-selected="${i === activeIndex ? "true" : "false"}" aria-label="Slide ${i + 1}"><span class="slider-dot-fill"></span></button>`;
      }
      els.sliderDots.innerHTML = dotsHtml;
    } else if (slideChanged) {
      Array.from(els.sliderDots.children).forEach((dot, i) => {
        const isActive = i === activeIndex;
        dot.classList.toggle("is-active", isActive);
        dot.setAttribute("aria-selected", isActive ? "true" : "false");
        if (!isActive) dot.style.removeProperty("--progress");
      });
    }
    sliderLastActiveIndex = activeIndex;

    updateSliderProgressFill();

    const canSlide = total > 1;
    els.sliderPrev.disabled = !canSlide;
    els.sliderNext.disabled = !canSlide;
    if (els.sliderAutoplay) {
      els.sliderAutoplay.disabled = !canSlide;
      els.sliderAutoplay.classList.toggle("is-paused", !sliderAutoplayEnabled);
      els.sliderAutoplay.setAttribute("aria-pressed", sliderAutoplayEnabled ? "false" : "true");
    }
  }

  function setupSliderAutoplay() {
    function frame(now) {
      if (!sliderLastFrame) sliderLastFrame = now;
      const dt = Math.min(100, now - sliderLastFrame);
      sliderLastFrame = now;

      const modalOpen = els.modal && !els.modal.hidden;
      const shouldRun =
        sliderAutoplayEnabled &&
        !sliderHoverPaused &&
        !sliderDragging &&
        !sliderAnimating &&
        !modalOpen &&
        !document.hidden &&
        sliderRealCount > 1;

      if (shouldRun) {
        sliderAutoplayElapsed += dt;
        if (sliderAutoplayElapsed >= AUTOPLAY_MS) {
          sliderAutoplayElapsed = 0;
          stepSliderBy(1);
        } else {
          updateSliderProgressFill();
        }
      }

      requestAnimationFrame(frame);
    }
    requestAnimationFrame(frame);
  }

  function openModal(projectId) {
    const project = DATA.projects.find((p) => p.id === projectId);
    if (!project) return;

    lastFocusedElement = document.activeElement;
    els.modal.dataset.activeProject = project.id;

    els.modalIndex.textContent = project.index;
    els.modalYear.textContent = project.year;
    els.modalCategory.textContent = localized(project.category);
    els.modalPreview.innerHTML = renderProjectPreview(project);
    els.modalTitle.textContent = project.title;
    els.modalStatus.textContent = localized(project.status);
    els.modalDescription.textContent = localized(project.description);

    const highlights = localized(project.highlights);
    els.modalHighlights.innerHTML = Array.isArray(highlights)
      ? highlights.map((item) => `<li>${escapeHtml(item)}</li>`).join("")
      : "";

    els.modalStack.innerHTML = project.stack
      .map((tech) => `<span class="tag">${escapeHtml(tech)}</span>`)
      .join("");

    const actions = [];
    if (Array.isArray(project.downloads) && project.downloads.length > 0) {
      project.downloads.forEach((dl, idx) => {
        const href = dl ? safeUrl(dl.url) : "";
        if (!href) return;
        const cls = idx === 0 ? "btn btn-primary" : "btn btn-secondary";
        actions.push(
          `<a class="${cls}" href="${escapeHtml(href)}" rel="noopener noreferrer">${downloadIcon()} <span>${escapeHtml(dl.label || t("modal.download"))}</span></a>`
        );
      });
    } else if (safeUrl(project.downloadUrl)) {
      actions.push(
        `<a class="btn btn-primary" href="${escapeHtml(safeUrl(project.downloadUrl))}" rel="noopener noreferrer">${downloadIcon()} <span>${escapeHtml(t("modal.download"))}</span></a>`
      );
    }
    if (safeUrl(project.liveUrl)) {
      actions.push(
        `<a class="btn ${actions.length ? "btn-secondary" : "btn-primary"}" href="${escapeHtml(safeUrl(project.liveUrl))}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("modal.openLive"))} ${arrowUpRightIcon()}</a>`
      );
    }
    if (safeUrl(project.repoUrl)) {
      actions.push(
        `<a class="btn btn-secondary" href="${escapeHtml(safeUrl(project.repoUrl))}" target="_blank" rel="noopener noreferrer">${escapeHtml(t("modal.viewCode"))} ${arrowUpRightIcon()}</a>`
      );
    }
    const fallbackNote = project.privateNote ? localized(project.privateNote) : t("modal.noLinks");
    els.modalActions.innerHTML = actions.length
      ? actions.join("")
      : `<p class="modal-note mono">${escapeHtml(fallbackNote)}</p>`;

    els.modal.hidden = false;
    els.modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");

    requestAnimationFrame(() => {
      els.modal.classList.add("is-open");
      els.modalClose.focus();
    });
  }

  function closeModal() {
    if (els.modal.hidden) return;
    els.modal.classList.remove("is-open");
    els.modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");

    setTimeout(() => {
      els.modal.hidden = true;
      delete els.modal.dataset.activeProject;
      if (lastFocusedElement && typeof lastFocusedElement.focus === "function") {
        lastFocusedElement.focus();
      }
    }, 180);
  }

  function setupEvents() {
    // Filter tabs
    els.projectFilters.addEventListener("click", (event) => {
      const btn = event.target.closest(".filter-btn");
      if (!btn) return;
      activeCategory = btn.getAttribute("data-category") || "all";
      renderFilters();
      renderProjects();
    });

    // Projects infinite slider navigation, autoplay, drag/swipe, wheel, and hover sheen
    if (els.sliderPrev && els.sliderNext && els.sliderDots && els.projectsGrid) {
      els.sliderPrev.addEventListener("click", () => {
        stepSliderBy(-1);
      });

      els.sliderNext.addEventListener("click", () => {
        stepSliderBy(1);
      });

      if (els.sliderAutoplay) {
        els.sliderAutoplay.addEventListener("click", () => {
          sliderAutoplayEnabled = !sliderAutoplayEnabled;
          if (sliderAutoplayEnabled) sliderAutoplayElapsed = 0;
          updateSliderUI();
        });
      }

      els.sliderDots.addEventListener("click", (event) => {
        const dot = event.target.closest(".slider-dot");
        if (!dot) return;
        goToRealSlide(Number(dot.getAttribute("data-slide")) || 0);
      });

      if (els.projectsSliderShell) {
        els.projectsSliderShell.addEventListener("mouseenter", () => {
          sliderHoverPaused = true;
        });
        els.projectsSliderShell.addEventListener("mouseleave", () => {
          sliderHoverPaused = false;
        });
        els.projectsSliderShell.addEventListener("focusin", () => {
          sliderHoverPaused = true;
        });
        els.projectsSliderShell.addEventListener("focusout", () => {
          sliderHoverPaused = false;
        });
      }

      // Mouse drag & touch swipe on the infinite GPU track
      let pointerActive = false;
      let dragAxis = null;
      let dragPointerId = null;
      let dragStartX = 0;
      let dragStartY = 0;
      let dragStartTrackX = 0;
      let dragStartIndex = 0;
      let dragLastX = 0;
      let dragLastTime = 0;
      let dragVelocity = 0;
      let suppressClickUntil = 0;

      els.projectsGrid.addEventListener("pointerdown", (event) => {
        if (sliderRealCount <= 1) return;
        if (event.pointerType === "mouse" && event.button !== 0) return;
        if (event.target.closest("a, button")) return;
        stopSliderAnimation();
        normalizeInfiniteTrack();
        pointerActive = true;
        dragAxis = null;
        dragPointerId = event.pointerId;
        dragStartX = event.clientX;
        dragStartY = event.clientY;
        dragStartTrackX = sliderCurrentX;
        dragStartIndex = sliderTrackIndex;
        dragLastX = event.clientX;
        dragLastTime = performance.now();
        dragVelocity = 0;
      });

      window.addEventListener("pointermove", (event) => {
        if (!pointerActive || event.pointerId !== dragPointerId) return;
        const dx = event.clientX - dragStartX;
        const dy = event.clientY - dragStartY;

        if (!dragAxis) {
          if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
          if (Math.abs(dy) > Math.abs(dx)) {
            pointerActive = false;
            return;
          }
          dragAxis = "x";
          sliderDragging = true;
          els.projectsGrid.classList.add("is-dragging");
        }

        const now = performance.now();
        const dt = Math.max(1, now - dragLastTime);
        dragVelocity = (event.clientX - dragLastX) / dt;
        dragLastX = event.clientX;
        dragLastTime = now;

        const g = getSliderGeometry();
        let nextX = dragStartTrackX + dx;
        if (sliderInfinite && g.step > 0) {
          const loopW = sliderRealCount * g.step;
          const minX = getTrackXForIndex(SLIDER_CLONE_COUNT + sliderRealCount, g);
          const maxX = getTrackXForIndex(SLIDER_CLONE_COUNT - 1, g);
          while (nextX < minX) {
            nextX += loopW;
            dragStartTrackX += loopW;
            dragStartIndex -= sliderRealCount;
          }
          while (nextX > maxX) {
            nextX -= loopW;
            dragStartTrackX -= loopW;
            dragStartIndex += sliderRealCount;
          }
        }
        applyTrackTransform(nextX);
      });

      const endDrag = (event) => {
        if (!pointerActive) return;
        if (event && event.pointerId != null && event.pointerId !== dragPointerId) return;
        pointerActive = false;
        const wasDragging = sliderDragging;
        sliderDragging = false;
        dragAxis = null;
        els.projectsGrid.classList.remove("is-dragging");

        if (wasDragging) {
          suppressClickUntil = Date.now() + 240;
          const g = getSliderGeometry();
          if (g.step > 0) {
            let targetIdx = Math.round(((g.vpW - g.cardW) / 2 - sliderCurrentX) / g.step);
            if (targetIdx === dragStartIndex && Math.abs(dragVelocity) > 0.28) {
              targetIdx += dragVelocity < 0 ? 1 : -1;
            }
            targetIdx = Math.max(0, Math.min(g.cards.length - 1, targetIdx));
            animateToTrackIndex(targetIdx, 480);
          }
        }
      };

      els.projectsGrid.addEventListener(
        "click",
        (event) => {
          if (Date.now() < suppressClickUntil) {
            event.preventDefault();
            event.stopPropagation();
            return;
          }
          // Clicking any flanking side card smoothly glides it into center focus
          const card = event.target.closest(".project-card");
          if (card && !card.classList.contains("is-selected")) {
            event.preventDefault();
            event.stopPropagation();
            const clickedIdx = getSliderCards().indexOf(card);
            if (clickedIdx >= 0) {
              animateToTrackIndex(clickedIdx);
            }
          }
        },
        true
      );

      window.addEventListener("pointerup", endDrag);
      window.addEventListener("pointercancel", endDrag);

      // Smooth horizontal trackpad swipe support
      let wheelCooldownUntil = 0;
      if (els.projectsViewport) {
        els.projectsViewport.addEventListener(
          "wheel",
          (event) => {
            if (sliderRealCount <= 1) return;
            if (Math.abs(event.deltaX) <= Math.abs(event.deltaY) || Math.abs(event.deltaX) < 14) {
              return;
            }
            event.preventDefault();
            const now = Date.now();
            if (now < wheelCooldownUntil) return;
            wheelCooldownUntil = now + 420;
            stepSliderBy(event.deltaX > 0 ? 1 : -1);
          },
          { passive: false }
        );
      }

      // Subtle interactive card cursor sheen
      els.projectsGrid.addEventListener(
        "pointermove",
        (event) => {
          const card = event.target.closest(".project-card");
          if (!card) return;
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--cx", `${(event.clientX - rect.left).toFixed(1)}px`);
          card.style.setProperty("--cy", `${(event.clientY - rect.top).toFixed(1)}px`);
        },
        { passive: true }
      );

      els.projectsGrid.addEventListener("keydown", (event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          stepSliderBy(1);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          stepSliderBy(-1);
        }
      });

      window.addEventListener(
        "resize",
        () => {
          normalizeInfiniteTrack();
          snapTrackToIndex(sliderTrackIndex);
        },
        { passive: true }
      );

      setupSliderAutoplay();
    }

    // Services infinite slider navigation, autoplay, drag/swipe, wheel, and hover sheen
    if (els.servicesPrev && els.servicesNext && els.servicesDots && els.servicesGrid) {
      els.servicesPrev.addEventListener("click", () => {
        stepServicesBy(-1);
      });

      els.servicesNext.addEventListener("click", () => {
        stepServicesBy(1);
      });

      if (els.servicesAutoplay) {
        els.servicesAutoplay.addEventListener("click", () => {
          servicesAutoplayEnabled = !servicesAutoplayEnabled;
          if (servicesAutoplayEnabled) servicesAutoplayElapsed = 0;
          updateServicesSliderUI();
        });
      }

      els.servicesDots.addEventListener("click", (event) => {
        const dot = event.target.closest(".slider-dot");
        if (!dot) return;
        goToRealServiceSlide(Number(dot.getAttribute("data-slide")) || 0);
      });

      if (els.servicesSliderShell) {
        els.servicesSliderShell.addEventListener("mouseenter", () => {
          servicesHoverPaused = true;
        });
        els.servicesSliderShell.addEventListener("mouseleave", () => {
          servicesHoverPaused = false;
        });
        els.servicesSliderShell.addEventListener("focusin", () => {
          servicesHoverPaused = true;
        });
        els.servicesSliderShell.addEventListener("focusout", () => {
          servicesHoverPaused = false;
        });
      }

      let svcPointerActive = false;
      let svcDragAxis = null;
      let svcDragPointerId = null;
      let svcStartX = 0;
      let svcStartY = 0;
      let svcStartTrackX = 0;
      let svcStartIndex = 0;
      let svcLastX = 0;
      let svcLastTime = 0;
      let svcVelocity = 0;
      let svcSuppressClickUntil = 0;

      els.servicesGrid.addEventListener("pointerdown", (event) => {
        if (servicesRealCount <= 1) return;
        if (event.pointerType === "mouse" && event.button !== 0) return;
        if (event.target.closest("a, button")) return;
        stopServicesAnimation();
        normalizeServicesInfiniteTrack();
        svcPointerActive = true;
        svcDragAxis = null;
        svcDragPointerId = event.pointerId;
        svcStartX = event.clientX;
        svcStartY = event.clientY;
        svcStartTrackX = servicesCurrentX;
        svcStartIndex = servicesTrackIndex;
        svcLastX = event.clientX;
        svcLastTime = performance.now();
        svcVelocity = 0;
      });

      window.addEventListener("pointermove", (event) => {
        if (!svcPointerActive || event.pointerId !== svcDragPointerId) return;
        const dx = event.clientX - svcStartX;
        const dy = event.clientY - svcStartY;

        if (!svcDragAxis) {
          if (Math.abs(dx) < 6 && Math.abs(dy) < 6) return;
          if (Math.abs(dy) > Math.abs(dx)) {
            svcPointerActive = false;
            return;
          }
          svcDragAxis = "x";
          servicesDragging = true;
          els.servicesGrid.classList.add("is-dragging");
        }

        const now = performance.now();
        const dt = Math.max(1, now - svcLastTime);
        svcVelocity = (event.clientX - svcLastX) / dt;
        svcLastX = event.clientX;
        svcLastTime = now;

        const g = getServicesGeometry();
        let nextX = svcStartTrackX + dx;
        if (servicesInfinite && g.step > 0) {
          const loopW = servicesRealCount * g.step;
          const minX = getServicesTrackXForIndex(SERVICES_CLONE_COUNT + servicesRealCount, g);
          const maxX = getServicesTrackXForIndex(SERVICES_CLONE_COUNT - 1, g);
          while (nextX < minX) {
            nextX += loopW;
            svcStartTrackX += loopW;
            svcStartIndex -= servicesRealCount;
          }
          while (nextX > maxX) {
            nextX -= loopW;
            svcStartTrackX -= loopW;
            svcStartIndex += servicesRealCount;
          }
        }
        applyServicesTrackTransform(nextX);
      });

      const endSvcDrag = (event) => {
        if (!svcPointerActive) return;
        if (event && event.pointerId != null && event.pointerId !== svcDragPointerId) return;
        svcPointerActive = false;
        const wasDragging = servicesDragging;
        servicesDragging = false;
        svcDragAxis = null;
        els.servicesGrid.classList.remove("is-dragging");

        if (wasDragging) {
          svcSuppressClickUntil = Date.now() + 240;
          const g = getServicesGeometry();
          if (g.step > 0) {
            let targetIdx = Math.round(((g.vpW - g.cardW) / 2 - servicesCurrentX) / g.step);
            if (targetIdx === svcStartIndex && Math.abs(svcVelocity) > 0.28) {
              targetIdx += svcVelocity < 0 ? 1 : -1;
            }
            targetIdx = Math.max(0, Math.min(g.cards.length - 1, targetIdx));
            animateServicesToTrackIndex(targetIdx, 460);
          }
        }
      };

      els.servicesGrid.addEventListener(
        "click",
        (event) => {
          if (Date.now() < svcSuppressClickUntil) {
            event.preventDefault();
            event.stopPropagation();
            return;
          }
          const card = event.target.closest(".service-card");
          if (card && !card.classList.contains("is-selected")) {
            event.preventDefault();
            event.stopPropagation();
            const clickedIdx = getServicesCards().indexOf(card);
            if (clickedIdx >= 0) {
              animateServicesToTrackIndex(clickedIdx);
            }
          }
        },
        true
      );

      window.addEventListener("pointerup", endSvcDrag);
      window.addEventListener("pointercancel", endSvcDrag);

      let svcWheelCooldownUntil = 0;
      if (els.servicesViewport) {
        els.servicesViewport.addEventListener(
          "wheel",
          (event) => {
            if (servicesRealCount <= 1) return;
            if (Math.abs(event.deltaX) <= Math.abs(event.deltaY) || Math.abs(event.deltaX) < 14) {
              return;
            }
            event.preventDefault();
            const now = Date.now();
            if (now < svcWheelCooldownUntil) return;
            svcWheelCooldownUntil = now + 420;
            stepServicesBy(event.deltaX > 0 ? 1 : -1);
          },
          { passive: false }
        );
      }

      els.servicesGrid.addEventListener(
        "pointermove",
        (event) => {
          const card = event.target.closest(".service-card");
          if (!card) return;
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--cx", `${(event.clientX - rect.left).toFixed(1)}px`);
          card.style.setProperty("--cy", `${(event.clientY - rect.top).toFixed(1)}px`);
        },
        { passive: true }
      );

      els.servicesGrid.addEventListener("keydown", (event) => {
        if (event.key === "ArrowRight") {
          event.preventDefault();
          stepServicesBy(1);
        } else if (event.key === "ArrowLeft") {
          event.preventDefault();
          stepServicesBy(-1);
        }
      });

      window.addEventListener(
        "resize",
        () => {
          normalizeServicesInfiniteTrack();
          snapServicesTrackToIndex(servicesTrackIndex);
        },
        { passive: true }
      );

      setupServicesAutoplay();
    }

    // Open project modal
    els.projectsGrid.addEventListener("click", (event) => {
      const trigger = event.target.closest("[data-open-modal]");
      if (!trigger) return;
      openModal(trigger.getAttribute("data-open-modal"));
    });

    // Close project modal
    els.modalClose.addEventListener("click", closeModal);
    els.modal.addEventListener("click", (event) => {
      if (event.target === els.modal) closeModal();
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !els.modal.hidden) {
        closeModal();
      }
    });

    // Theme toggle
    els.themeToggle.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      const next = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      try {
        localStorage.setItem("yassine_theme", next);
      } catch (e) {}
    });

    // Mobile navigation drawer
    if (els.mobileMenuBtn && els.primaryNav) {
      const setMenuOpen = (open) => {
        els.primaryNav.classList.toggle("is-open", open);
        els.mobileMenuBtn.classList.toggle("is-open", open);
        els.mobileMenuBtn.setAttribute("aria-expanded", open ? "true" : "false");
      };

      els.mobileMenuBtn.addEventListener("click", () => {
        setMenuOpen(!els.primaryNav.classList.contains("is-open"));
      });

      els.primaryNav.addEventListener("click", (event) => {
        if (event.target.closest(".nav-link")) {
          setMenuOpen(false);
        }
      });

      document.addEventListener("click", (event) => {
        if (
          els.primaryNav.classList.contains("is-open") &&
          !event.target.closest("#primary-nav") &&
          !event.target.closest("#mobile-menu-btn")
        ) {
          setMenuOpen(false);
        }
      });

      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape" && els.primaryNav.classList.contains("is-open")) {
          setMenuOpen(false);
        }
      });
    }

    // Keep reviews synced live from Cloud Firestore and across browser tabs
    if (window.REVIEWS_STORE && typeof window.REVIEWS_STORE.subscribe === "function") {
      window.REVIEWS_STORE.subscribe(renderReviewsSummary);
    }

    window.addEventListener("storage", (event) => {
      if (
        window.REVIEWS_STORE &&
        (event.key === window.REVIEWS_STORE.CACHE_KEY || event.key === window.REVIEWS_STORE.SUBMITTED_KEY)
      ) {
        if (typeof window.REVIEWS_STORE.syncStorageState === "function") {
          window.REVIEWS_STORE.syncStorageState();
        }
        confirmingDeleteHome = false;
        renderReviewsSummary();
      }
    });

    window.addEventListener("pageshow", () => {
      if (window.REVIEWS_STORE && typeof window.REVIEWS_STORE.syncStorageState === "function") {
        window.REVIEWS_STORE.syncStorageState();
      }
      renderReviewsSummary();
    });

    // Language toggle
    els.langToggle.addEventListener("click", () => {
      currentLang = currentLang === "en" ? "fr" : "en";
      try {
        localStorage.setItem("yassine_lang", currentLang);
      } catch (e) {}
      renderAll();
      resetHeroRoleCycler();
      requestAnimationFrame(updateNavIndicatorToActive);
      if (!els.modal.hidden && els.modal.dataset.activeProject) {
        openModal(els.modal.dataset.activeProject);
      }
    });

    // Services cards -> smoothly jump to contact form & prefill requested service
    if (els.servicesGrid) {
      els.servicesGrid.addEventListener("click", (event) => {
        const trigger = event.target.closest("[data-service-prefill]");
        if (!trigger || !Array.isArray(DATA.services)) return;
        const svcId = trigger.getAttribute("data-service-prefill");
        const svc = DATA.services.find((item) => item.id === svcId);
        if (svc && els.inputMessage) {
          els.inputMessage.value = localized(svc.prefill);
        }
        setTimeout(() => {
          if (els.inputName) els.inputName.focus({ preventScroll: true });
        }, 420);
      });
    }

    // Video Editor "Work With Me" shortcuts -> smoothly jump to contact form & prefill
    [els.editorHeaderCta, els.editorContactCta].forEach((btn) => {
      if (!btn) return;
      btn.addEventListener("click", () => {
        if (els.inputMessage && !els.inputMessage.value.trim()) {
          els.inputMessage.value = t("editing.prefillMessage");
        }
        setTimeout(() => {
          if (els.inputName) els.inputName.focus({ preventScroll: true });
        }, 420);
      });
    });

    // Copy email
    els.copyEmailBtn.addEventListener("click", async () => {
      const email = DATA.profile.email;
      try {
        await navigator.clipboard.writeText(email);
      } catch (e) {
        const area = document.createElement("textarea");
        area.value = email;
        area.style.position = "fixed";
        area.style.opacity = "0";
        document.body.appendChild(area);
        area.select();
        document.execCommand("copy");
        document.body.removeChild(area);
      }
      els.copyEmailLabel.textContent = t("contact.copied");
      setTimeout(() => {
        els.copyEmailLabel.textContent = t("contact.copy");
      }, 1800);
    });

    // Contact form (mailto fallback for static hosting, with anti-bot & bounds checks)
    els.contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      if ((els.contactWebsite && els.contactWebsite.value.trim() !== "") || Date.now() - PAGE_LOADED_AT < 1200) {
        return;
      }

      const name = els.inputName.value.trim();
      const email = els.inputEmail.value.trim();
      const message = els.inputMessage.value.trim();
      const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email) && email.length <= 160;
      const targetEmail =
        DATA.profile && typeof DATA.profile.email === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(DATA.profile.email.trim())
          ? DATA.profile.email.trim()
          : "";

      if (!name || name.length > 80 || !emailValid || !message || message.length > 2000 || !targetEmail) {
        els.formStatus.textContent = t("form.error");
        els.formStatus.className = "form-status is-error";
        return;
      }

      const subject = encodeURIComponent(`Portfolio Inquiry — ${name}`);
      const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
      window.location.href = `mailto:${targetEmail}?subject=${subject}&body=${body}`;

      els.formStatus.textContent = t("form.sent");
      els.formStatus.className = "form-status is-success";
      els.contactForm.reset();
    });

    // Interactive 1-5 star review picker
    if (els.starPicker) {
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
    }

    // Client review submission & owner-only delete/resubmit (Cloud Firestore)
    if (els.reviewForm && window.REVIEWS_STORE) {
      els.reviewForm.addEventListener("click", async (event) => {
        if (event.target.closest("[data-delete-own-init]")) {
          confirmingDeleteHome = true;
          syncHomeReviewLockUI();
          return;
        }
        if (event.target.closest("[data-delete-own-cancel]")) {
          confirmingDeleteHome = false;
          syncHomeReviewLockUI();
          return;
        }
        if (event.target.closest("[data-delete-own-confirm]")) {
          if (deletingOwnHome || typeof window.REVIEWS_STORE.deleteOwn !== "function") return;
          deletingOwnHome = true;
          syncHomeReviewLockUI();
          try {
            const res = await window.REVIEWS_STORE.deleteOwn();
            deletingOwnHome = false;
            if (!res || !res.ok) {
              confirmingDeleteHome = false;
              syncHomeReviewLockUI();
              const errEl = document.getElementById("home-delete-status");
              if (errEl) {
                errEl.textContent = t("reviews.deleteError");
                errEl.className = "form-status is-error";
              }
              return;
            }
            confirmingDeleteHome = false;
            els.reviewForm.reset();
            selectedRating = 0;
            hoveredRating = 0;
            updateStarPickerUI();
            renderReviewsSummary();
            els.reviewStatus.textContent = t("reviews.deleted");
            els.reviewStatus.className = "form-status is-success";
            if (els.reviewName) els.reviewName.focus({ preventScroll: true });
          } finally {
            deletingOwnHome = false;
          }
        }
      });

      let submittingReview = false;
      els.reviewForm.addEventListener("submit", async (event) => {
        event.preventDefault();
        if (submittingReview) return;

        // Anti-bot honeypot & instant-submit guard
        if ((els.reviewWebsite && els.reviewWebsite.value.trim() !== "") || Date.now() - PAGE_LOADED_AT < 1200) {
          return;
        }

        const name = els.reviewName.value.trim();
        const service = els.reviewService.value.trim();
        const comment = els.reviewComment.value.trim();

        if (!name || comment.length < 2 || !(selectedRating >= 1 && selectedRating <= 5)) {
          els.reviewStatus.textContent = t("reviews.error");
          els.reviewStatus.className = "form-status is-error";
          return;
        }

        const submitBtn = els.reviewForm.querySelector('button[type="submit"]');
        submittingReview = true;
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = t("reviews.publishing");
        }
        els.reviewStatus.textContent = "";
        els.reviewStatus.className = "form-status";

        try {
          const result = await window.REVIEWS_STORE.add({
            name: name,
            service: service,
            rating: selectedRating,
            comment: comment,
          });

          if (!result || !result.ok) {
            if (result && result.reason === "already-submitted") {
              syncHomeReviewLockUI();
              return;
            }
            const msgKey = result && result.reason === "validation" ? "reviews.error" : "reviews.networkError";
            els.reviewStatus.textContent = t(msgKey);
            els.reviewStatus.className = "form-status is-error";
            return;
          }

          els.reviewForm.reset();
          selectedRating = 0;
          hoveredRating = 0;
          updateStarPickerUI();
          renderReviewsSummary();

          els.reviewStatus.className = "form-status is-success";
          els.reviewStatus.innerHTML = `${escapeHtml(t("reviews.saved"))} <a class="inline-review-link" href="reviews.html">${escapeHtml(t("reviews.seeAllLink"))} &rarr;</a>`;
        } finally {
          submittingReview = false;
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = t("reviews.submit");
          }
        }
      });
    }
  }

  function setupRevealAndScrollSpy() {
    const revealEls = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealEls.forEach((el) => observer.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-visible"));
    }

    const navLinks = document.querySelectorAll(".nav-link");
    const sections = ["projects", "services", "editing", "skills", "about", "reviews", "contact"]
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    if ("IntersectionObserver" in window && sections.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const id = entry.target.id;
              navLinks.forEach((link) => {
                link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
              });
              updateNavIndicatorToActive();
            }
          });
        },
        { rootMargin: "-35% 0px -55% 0px" }
      );
      sections.forEach((sec) => spy.observe(sec));
    }
  }

  function moveNavIndicatorTo(link) {
    if (!els.navIndicator || !els.primaryNav || !link) return;
    if (window.innerWidth <= 720) {
      els.navIndicator.classList.remove("is-ready");
      return;
    }
    const left = link.offsetLeft;
    const width = link.offsetWidth;
    if (width <= 0) return;
    els.navIndicator.style.width = `${width}px`;
    els.navIndicator.style.transform = `translate3d(${left}px, 0, 0)`;
    els.navIndicator.classList.add("is-ready");
  }

  function updateNavIndicatorToActive() {
    if (!els.primaryNav || !els.navIndicator) return;
    const active =
      els.primaryNav.querySelector(".nav-link.is-active") ||
      els.primaryNav.querySelector(".nav-link");
    if (active) moveNavIndicatorTo(active);
  }

  function setupNavIndicator() {
    if (!els.primaryNav || !els.navIndicator) return;
    const links = Array.from(els.primaryNav.querySelectorAll(".nav-link"));
    links.forEach((link) => {
      link.addEventListener("pointerenter", () => moveNavIndicatorTo(link));
      link.addEventListener("focus", () => moveNavIndicatorTo(link));
    });
    els.primaryNav.addEventListener("pointerleave", updateNavIndicatorToActive);
    window.addEventListener("resize", updateNavIndicatorToActive, { passive: true });
    requestAnimationFrame(updateNavIndicatorToActive);
  }

  function setupLiveClock() {
    if (!els.heroLocalTime) return;
    const formatter =
      typeof Intl !== "undefined" && Intl.DateTimeFormat
        ? new Intl.DateTimeFormat("en-GB", {
            timeZone: "Africa/Tunis",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false,
          })
        : null;

    function updateClock() {
      const now = new Date();
      const timeText = formatter
        ? formatter.format(now)
        : `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}:${String(now.getSeconds()).padStart(2, "0")}`;
      els.heroLocalTime.textContent = `${timeText} CET`;
    }

    updateClock();
    setInterval(() => {
      if (!document.hidden) updateClock();
    }, 1000);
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
        if (!rafId) {
          rafId = requestAnimationFrame(animate);
        }
      },
      { passive: true }
    );

    document.addEventListener("mouseleave", () => {
      spotlight.classList.remove("is-active");
    });
  }

  // Dynamic Hero Role Typewriter Cycler
  const HERO_ROLES = {
    en: [
      "Software & Web Developer",
      "PC Optimiser & Analyser",
      "Video Editor · 120 FPS",
      "Discord Systems Architect",
    ],
    fr: [
      "Développeur Logiciel & Web",
      "Optimisation & Analyse PC",
      "Monteur Vidéo · 120 FPS",
      "Architecte Serveurs Discord",
    ],
  };

  let roleTimer = 0;
  let roleIndex = 0;
  let roleCharCount = 0;
  let roleDeleting = false;

  function tickHeroRoleCycler() {
    if (!els.heroEyebrowText) return;
    if (document.hidden) {
      roleTimer = setTimeout(tickHeroRoleCycler, 600);
      return;
    }

    const list = HERO_ROLES[currentLang] || HERO_ROLES.en;
    const target = list[roleIndex % list.length];

    if (!roleDeleting) {
      roleCharCount = Math.min(target.length, roleCharCount + 1);
      els.heroEyebrowText.textContent = target.slice(0, roleCharCount);
      if (roleCharCount >= target.length) {
        roleDeleting = true;
        roleTimer = setTimeout(tickHeroRoleCycler, 2400);
      } else {
        roleTimer = setTimeout(tickHeroRoleCycler, 48);
      }
    } else {
      roleCharCount = Math.max(0, roleCharCount - 1);
      els.heroEyebrowText.textContent = target.slice(0, roleCharCount);
      if (roleCharCount <= 0) {
        roleDeleting = false;
        roleIndex = (roleIndex + 1) % list.length;
        roleTimer = setTimeout(tickHeroRoleCycler, 280);
      } else {
        roleTimer = setTimeout(tickHeroRoleCycler, 26);
      }
    }
  }

  function resetHeroRoleCycler() {
    if (roleTimer) {
      clearTimeout(roleTimer);
      roleTimer = 0;
    }
    if (!els.heroEyebrowText) return;
    const list = HERO_ROLES[currentLang] || HERO_ROLES.en;
    roleIndex = 0;
    roleDeleting = true;
    roleCharCount = list[0].length;
    els.heroEyebrowText.textContent = list[0];
    roleTimer = setTimeout(tickHeroRoleCycler, 2200);
  }

  function setupScrollDynamics() {
    let scrollRaf = 0;
    const RING_CIRCUMFERENCE = 125.66;

    function updateScrollUI() {
      scrollRaf = 0;
      const scrollTop = window.scrollY || document.documentElement.scrollTop || 0;
      const maxScroll = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.min(1, Math.max(0, scrollTop / maxScroll));

      if (els.scrollProgressBar) {
        els.scrollProgressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
      }
      if (els.bttRingFill) {
        const dashOffset = RING_CIRCUMFERENCE * (1 - ratio);
        els.bttRingFill.style.strokeDashoffset = dashOffset.toFixed(2);
      }
      if (els.bgGrid) {
        const gridShift = Math.min(36, scrollTop * 0.035);
        els.bgGrid.style.setProperty("--grid-y", `${(-gridShift).toFixed(2)}px`);
      }
      if (els.backToTop) {
        els.backToTop.classList.toggle("is-visible", scrollTop > 420);
      }
    }

    window.addEventListener(
      "scroll",
      () => {
        if (!scrollRaf) scrollRaf = requestAnimationFrame(updateScrollUI);
      },
      { passive: true }
    );
    window.addEventListener(
      "resize",
      () => {
        if (!scrollRaf) scrollRaf = requestAnimationFrame(updateScrollUI);
      },
      { passive: true }
    );

    if (els.backToTop) {
      els.backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
      });
    }

    updateScrollUI();
  }

  function setupDynamicMicroInteractions() {
    // Interactive radial cursor sheen & subtle 3D perspective tilt on cards
    const sheenSelector =
      ".skill-card, .editor-main-card, .editor-cta-card, .owner-card, .reviews-summary-card, .contact-form";
    const tiltSelector =
      ".project-card.is-selected, .service-card.is-selected, .skill-card, .editor-main-card, .editor-cta-card";
    const finePointer = window.matchMedia && window.matchMedia("(pointer: fine)").matches;
    let activeTiltedCard = null;

    function clearTilt(card) {
      if (!card) return;
      card.style.removeProperty("--tilt-x");
      card.style.removeProperty("--tilt-y");
    }

    document.addEventListener(
      "pointermove",
      (event) => {
        if (event.pointerType === "touch") return;

        const card = event.target.closest(sheenSelector);
        if (card) {
          const rect = card.getBoundingClientRect();
          card.style.setProperty("--cx", `${(event.clientX - rect.left).toFixed(1)}px`);
          card.style.setProperty("--cy", `${(event.clientY - rect.top).toFixed(1)}px`);
        }

        if (finePointer) {
          const tiltCard = event.target.closest(tiltSelector);
          if (activeTiltedCard && activeTiltedCard !== tiltCard) {
            clearTilt(activeTiltedCard);
            activeTiltedCard = null;
          }
          if (tiltCard && !sliderDragging && !servicesDragging) {
            const rect = tiltCard.getBoundingClientRect();
            const nx = (event.clientX - rect.left) / Math.max(1, rect.width) - 0.5;
            const ny = (event.clientY - rect.top) / Math.max(1, rect.height) - 0.5;
            const rx = (-ny * 5.2).toFixed(2);
            const ry = (nx * 5.2).toFixed(2);
            tiltCard.style.setProperty("--tilt-x", `${rx}deg`);
            tiltCard.style.setProperty("--tilt-y", `${ry}deg`);
            activeTiltedCard = tiltCard;
          }
        }
      },
      { passive: true }
    );

    document.addEventListener("pointerleave", () => {
      clearTilt(activeTiltedCard);
      activeTiltedCard = null;
    });

    // Subtle magnetic pull on fine-pointer desktop CTAs
    if (finePointer) {
      document.querySelectorAll(".btn-magnetic").forEach((btn) => {
        btn.addEventListener(
          "pointermove",
          (event) => {
            const rect = btn.getBoundingClientRect();
            const relX = (event.clientX - rect.left) / rect.width - 0.5;
            const relY = (event.clientY - rect.top) / rect.height - 0.5;
            btn.style.transform = `translate3d(${(relX * 8).toFixed(2)}px, ${(relY * 6).toFixed(2)}px, 0)`;
          },
          { passive: true }
        );
        btn.addEventListener("pointerleave", () => {
          btn.style.transform = "";
        });
      });
    }

    // Smooth numeric count-up for hero & section badges on first reveal
    const countTargets = [
      els.metricProjectCount,
      els.projectsCount,
      els.servicesCount,
      els.coreSkillsCount,
      els.languagesCount,
    ].filter(Boolean);

    if ("IntersectionObserver" in window && countTargets.length) {
      const countObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const node = entry.target;
            countObserver.unobserve(node);
            const targetVal = parseInt(node.textContent || "", 10);
            if (!Number.isFinite(targetVal) || targetVal <= 1) return;
            const start = performance.now();
            const duration = 680;
            function step(now) {
              const p = Math.min(1, (now - start) / duration);
              const eased = 1 - Math.pow(1 - p, 3);
              const current = Math.max(1, Math.round(targetVal * eased));
              node.textContent = padCount(current);
              if (p < 1) requestAnimationFrame(step);
            }
            requestAnimationFrame(step);
          });
        },
        { threshold: 0.4 }
      );
      countTargets.forEach((el) => countObserver.observe(el));
    }

    // Live count-up for Core Skills percentage readouts synced with bar reveal
    if ("IntersectionObserver" in window && els.coreSkillsList) {
      const skillCard = els.coreSkillsList.closest(".skill-card");
      if (skillCard) {
        const pctObserver = new IntersectionObserver(
          (entries) => {
            entries.forEach((entry) => {
              if (!entry.isIntersecting) return;
              pctObserver.unobserve(entry.target);
              const pctNodes = els.coreSkillsList.querySelectorAll(".skill-bar-pct");
              pctNodes.forEach((node) => {
                const targetPct = parseInt(node.textContent || "", 10);
                if (!Number.isFinite(targetPct) || targetPct <= 0) return;
                const start = performance.now();
                const duration = 820;
                function tick(now) {
                  const p = Math.min(1, (now - start) / duration);
                  const eased = 1 - Math.pow(1 - p, 3);
                  node.textContent = `${Math.round(targetPct * eased)}%`;
                  if (p < 1) requestAnimationFrame(tick);
                }
                requestAnimationFrame(tick);
              });
            });
          },
          { threshold: 0.25 }
        );
        pctObserver.observe(skillCard);
      }
    }
  }

  function renderAll() {
    renderProfile();
    renderFilters();
    renderProjects();
    renderReviewsSummary();
    updateStarPickerUI();
  }

  renderAll();
  setupEvents();
  setupRevealAndScrollSpy();
  setupNavIndicator();
  setupLiveClock();
  setupCursorGlow();
  resetHeroRoleCycler();
  setupScrollDynamics();
  setupDynamicMicroInteractions();
})();
