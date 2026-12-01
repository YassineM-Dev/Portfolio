(function () {
  "use strict";

  // Clickjacking protection: prevent unauthorized cross-origin framing
  try {
    if (window.top !== window.self) {
      window.top.location = window.self.location.href;
    }
  } catch (e) {
    document.documentElement.style.display = "none";
  }

  // Apply saved color theme before first paint to prevent flash
  try {
    var saved = localStorage.getItem("yassine_theme");
    if (saved === "dark" || saved === "light") {
      document.documentElement.setAttribute("data-theme", saved);
    } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches) {
      document.documentElement.setAttribute("data-theme", "dark");
    }
  } catch (e) {}
})();
