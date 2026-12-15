/**
 * Mode clair / sombre.
 * Le choix est mémorisé dans le navigateur ; par défaut on suit le réglage
 * du système (prefers-color-scheme).
 */
window.Site = window.Site || {};

Site.theme = (function () {
  var root = document.documentElement;

  function apply(theme) {
    root.dataset.theme = theme;
    document.querySelectorAll("[data-theme-toggle]").forEach(function (btn) {
      btn.textContent = theme === "dark" ? "☀️" : "🌙";
      btn.setAttribute("aria-label", theme === "dark" ? "Passer en mode clair" : "Passer en mode sombre");
    });
  }

  function toggle() {
    var next = root.dataset.theme === "dark" ? "light" : "dark";
    try { localStorage.setItem("theme", next); } catch (e) {}
    apply(next);
  }

  function init() {
    apply(root.dataset.theme || "light");
    document.addEventListener("click", function (e) {
      if (e.target.closest("[data-theme-toggle]")) toggle();
    });
  }

  return { init: init, toggle: toggle };
})();
