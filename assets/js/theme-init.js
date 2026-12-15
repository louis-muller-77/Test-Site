/**
 * Chargé dans le <head> (sans defer) pour appliquer le thème avant
 * l'affichage de la page et éviter un "flash" blanc en mode sombre.
 */
(function () {
  try {
    var saved = localStorage.getItem("theme");
    var prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
    document.documentElement.dataset.theme = saved || (prefersDark ? "dark" : "light");
  } catch (e) {
    document.documentElement.dataset.theme = "light";
  }
})();
