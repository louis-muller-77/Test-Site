/**
 * Point d'entrée : initialise chaque module.
 * Pour ajouter une fonctionnalité : créer assets/js/modules/ma-fonction.js,
 * l'inclure dans les pages concernées, puis l'ajouter à la liste ci-dessous.
 */
document.addEventListener("DOMContentLoaded", function () {
  var modules = ["layout", "theme", "menu", "favorites", "gallery", "map", "contactForm"];
  modules.forEach(function (name) {
    if (Site[name] && typeof Site[name].init === "function") {
      Site[name].init();
    }
  });
});
