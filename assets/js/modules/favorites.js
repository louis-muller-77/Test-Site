/**
 * Favoris mémorisés dans le navigateur (localStorage).
 * Les favoris restent après un rechargement ou une fermeture du navigateur,
 * mais uniquement sur cet appareil (pas de compte, pas de serveur).
 *
 * API : Site.favorites.has(id), .toggle(id), .all(), .count()
 * Événement : "favorites:change" envoyé sur document à chaque modification.
 */
window.Site = window.Site || {};

Site.favorites = (function () {
  var KEY = "favorites";

  function read() {
    try {
      var value = JSON.parse(localStorage.getItem(KEY));
      return Array.isArray(value) ? value : [];
    } catch (e) {
      return [];
    }
  }

  function write(ids) {
    try { localStorage.setItem(KEY, JSON.stringify(ids)); } catch (e) {}
    document.dispatchEvent(new CustomEvent("favorites:change", { detail: { ids: ids } }));
  }

  function has(id) {
    return read().indexOf(id) !== -1;
  }

  function toggle(id) {
    var ids = read();
    var i = ids.indexOf(id);
    if (i === -1) ids.push(id); else ids.splice(i, 1);
    write(ids);
    return i === -1;
  }

  function updateBadges() {
    var n = read().length;
    document.querySelectorAll("[data-favorites-count]").forEach(function (el) {
      el.textContent = n;
      el.hidden = n === 0;
    });
  }

  function init() {
    updateBadges();
    document.addEventListener("favorites:change", updateBadges);
    // Synchronise si les favoris changent dans un autre onglet.
    window.addEventListener("storage", function (e) {
      if (e.key === KEY) document.dispatchEvent(new CustomEvent("favorites:change", { detail: { ids: read() } }));
    });
  }

  return { init: init, has: has, toggle: toggle, all: read, count: function () { return read().length; } };
})();
