/**
 * Carte interactive (plan d'accès) avec Leaflet et OpenStreetMap.
 * Usage : <div data-map></div> sur une page qui charge assets/vendor/leaflet.
 * La position se règle dans config.js (Site.config.location). Aucune clé d'API.
 */
window.Site = window.Site || {};

Site.map = (function () {
  function init() {
    var el = document.querySelector("[data-map]");
    if (!el || typeof L === "undefined") return;

    var c = Site.config;
    var pos = [c.location.lat, c.location.lng];

    L.Icon.Default.imagePath = "assets/vendor/leaflet/images/";

    var map = L.map(el, { scrollWheelZoom: false }).setView(pos, c.location.zoom);

    L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
      maxZoom: 19,
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    var directions = "https://www.openstreetmap.org/directions?route=%3B" + pos[0] + "%2C" + pos[1];
    L.marker(pos)
      .addTo(map)
      .bindPopup(
        "<strong>" + c.logo + " " + c.name + "</strong><br>" + c.address +
        '<br><a href="' + directions + '" target="_blank" rel="noopener">Itinéraire</a>'
      )
      .openPopup();

    // La molette ne zoome qu'après un clic sur la carte (évite de bloquer le défilement de la page).
    map.on("click", function () { map.scrollWheelZoom.enable(); });
    map.on("mouseout", function () { map.scrollWheelZoom.disable(); });
  }

  return { init: init };
})();
