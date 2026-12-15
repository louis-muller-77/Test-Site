/**
 * Affichage des produits (page "La carte" et sélection en page d'accueil).
 *  - <div data-menu></div>                  → carte complète, groupée par catégorie
 *  - <div data-products data-limit="3"></div> → simple liste de cartes
 * La recherche et les filtres (niveau 2) viendront se brancher ici.
 */
window.Site = window.Site || {};

Site.menu = (function () {
  function formatPrice(value) {
    return value.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });
  }

  function productCard(p) {
    var tags = p.tags.map(function (t) { return '<span class="tag">' + t + "</span>"; }).join(" ");
    return (
      '<article class="card">' +
      '  <img class="card__img" src="' + p.image + '" alt="" loading="lazy">' +
      '  <div class="card__body">' +
      '    <h3 class="card__title">' + p.name + "</h3>" +
      '    <p class="card__text">' + p.description + "</p>" +
      '    <div class="card__footer"><span class="price">' + formatPrice(p.price) + "</span>" + tags + "</div>" +
      "  </div>" +
      "</article>"
    );
  }

  function renderList(container, products) {
    container.className = "cards";
    container.innerHTML = products.map(productCard).join("");
  }

  function renderMenu(container) {
    container.innerHTML = Site.data.categories
      .map(function (cat) {
        var items = Site.data.products.filter(function (p) { return p.category === cat.id; });
        if (!items.length) return "";
        return (
          '<section class="menu-category" id="' + cat.id + '">' +
          "<h2>" + cat.label + "</h2>" +
          '<div class="cards">' + items.map(productCard).join("") + "</div>" +
          "</section>"
        );
      })
      .join("");
  }

  function init() {
    document.querySelectorAll("[data-menu]").forEach(renderMenu);
    document.querySelectorAll("[data-products]").forEach(function (el) {
      var limit = parseInt(el.dataset.limit, 10) || Site.data.products.length;
      var featured = Site.data.products.filter(function (p) { return p.tags.indexOf("Best-seller") !== -1; });
      var list = featured.length ? featured : Site.data.products;
      renderList(el, list.slice(0, limit));
    });
  }

  return { init: init };
})();
