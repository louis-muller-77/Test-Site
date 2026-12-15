/**
 * Affichage des produits.
 *  - <div data-menu></div>                    → carte complète avec recherche, filtres et favoris
 *  - <div data-products data-limit="3"></div> → simple liste de cartes (page d'accueil)
 *
 * Les filtres sont reflétés dans l'URL (ex. carte.html?q=pain&cat=pains&fav=1),
 * ce qui permet de partager une recherche ou de revenir en arrière.
 */
window.Site = window.Site || {};

Site.menu = (function () {
  var state = { q: "", cat: "all", fav: false };

  function escapeHtml(text) {
    return String(text).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  // Ignore les accents et la casse : "gateau" trouve "Gâteau".
  function normalize(text) {
    return String(text).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
  }

  function formatPrice(value) {
    return value.toLocaleString("fr-FR", { style: "currency", currency: "EUR" });
  }

  function productCard(p) {
    var tags = p.tags.map(function (t) { return '<span class="tag">' + escapeHtml(t) + "</span>"; }).join(" ");
    var fav = Site.favorites && Site.favorites.has(p.id);
    return (
      '<article class="card">' +
      '  <div class="card__media">' +
      '    <img class="card__img" src="' + p.image + '" alt="" loading="lazy">' +
      '    <button class="fav-btn" type="button" data-fav="' + p.id + '" aria-pressed="' + fav + '"' +
      '      aria-label="' + (fav ? "Retirer des favoris : " : "Ajouter aux favoris : ") + escapeHtml(p.name) + '">' +
      (fav ? "❤️" : "🤍") +
      "    </button>" +
      "  </div>" +
      '  <div class="card__body">' +
      '    <h3 class="card__title">' + escapeHtml(p.name) + "</h3>" +
      '    <p class="card__text">' + escapeHtml(p.description) + "</p>" +
      '    <div class="card__footer"><span class="price">' + formatPrice(p.price) + "</span>" + tags + "</div>" +
      "  </div>" +
      "</article>"
    );
  }

  function matches(p) {
    if (state.cat !== "all" && p.category !== state.cat) return false;
    if (state.fav && !Site.favorites.has(p.id)) return false;
    if (state.q) {
      var haystack = normalize([p.name, p.description, p.tags.join(" ")].join(" "));
      var words = normalize(state.q).split(/\s+/).filter(Boolean);
      return words.every(function (w) { return haystack.indexOf(w) !== -1; });
    }
    return true;
  }

  /* --- Carte complète avec filtres ------------------------------------- */

  function readUrl() {
    var params = new URLSearchParams(window.location.search);
    state.q = params.get("q") || "";
    state.cat = params.get("cat") || "all";
    state.fav = params.get("fav") === "1";
  }

  function writeUrl() {
    var params = new URLSearchParams();
    if (state.q) params.set("q", state.q);
    if (state.cat !== "all") params.set("cat", state.cat);
    if (state.fav) params.set("fav", "1");
    var query = params.toString();
    history.replaceState(null, "", window.location.pathname + (query ? "?" + query : ""));
  }

  function renderToolbar(container) {
    var chips = [{ id: "all", label: "Tout" }].concat(Site.data.categories)
      .map(function (c) {
        return '<button class="chip" type="button" data-cat="' + c.id + '" aria-pressed="' + (state.cat === c.id) + '">' + c.label + "</button>";
      })
      .join("");

    var toolbar = document.createElement("div");
    toolbar.className = "toolbar";
    toolbar.innerHTML =
      '<label class="search">' +
      '  <span class="visually-hidden">Rechercher un produit</span>' +
      '  <span aria-hidden="true">🔍</span>' +
      '  <input type="search" placeholder="Rechercher : croissant, bio, chocolat…" value="' + escapeHtml(state.q) + '" data-search>' +
      "</label>" +
      '<div class="chips" role="group" aria-label="Catégories">' + chips + "</div>" +
      '<button class="chip chip--fav" type="button" data-fav-only aria-pressed="' + state.fav + '">' +
      '  ❤️ Mes favoris <span class="badge" data-favorites-count hidden></span>' +
      "</button>" +
      '<p class="toolbar__count" aria-live="polite" data-count></p>';
    container.before(toolbar);

    toolbar.querySelector("[data-search]").addEventListener("input", function (e) {
      state.q = e.target.value.trim();
      update(container);
    });
    toolbar.addEventListener("click", function (e) {
      var chip = e.target.closest("[data-cat]");
      if (chip) {
        state.cat = chip.dataset.cat;
        toolbar.querySelectorAll("[data-cat]").forEach(function (b) {
          b.setAttribute("aria-pressed", String(b === chip));
        });
        update(container);
      }
      var favOnly = e.target.closest("[data-fav-only]");
      if (favOnly) {
        state.fav = !state.fav;
        favOnly.setAttribute("aria-pressed", String(state.fav));
        update(container);
      }
    });
    return toolbar;
  }

  function update(container) {
    var results = Site.data.products.filter(matches);
    var html = Site.data.categories
      .map(function (cat) {
        var items = results.filter(function (p) { return p.category === cat.id; });
        if (!items.length) return "";
        return (
          '<section class="menu-category" id="' + cat.id + '">' +
          "<h2>" + cat.label + "</h2>" +
          '<div class="cards">' + items.map(productCard).join("") + "</div>" +
          "</section>"
        );
      })
      .join("");

    container.innerHTML = html ||
      '<div class="placeholder"><p><strong>Aucun produit ne correspond.</strong></p>' +
      '<p>' + (state.fav && !Site.favorites.count()
        ? "Vous n'avez pas encore de favoris : cliquez sur 🤍 sur un produit pour l'ajouter."
        : "Essayez un autre mot ou une autre catégorie.") + "</p>" +
      '<button class="btn btn--ghost" type="button" data-reset>Réinitialiser les filtres</button></div>';

    var count = document.querySelector("[data-count]");
    if (count) count.textContent = results.length + " produit" + (results.length > 1 ? "s" : "");
    writeUrl();
  }

  function reset(container) {
    state = { q: "", cat: "all", fav: false };
    var toolbar = container.previousElementSibling;
    toolbar.querySelector("[data-search]").value = "";
    toolbar.querySelectorAll("[data-cat]").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.dataset.cat === "all"));
    });
    toolbar.querySelector("[data-fav-only]").setAttribute("aria-pressed", "false");
    update(container);
  }

  function initMenu(container) {
    readUrl();
    renderToolbar(container);
    update(container);
    container.addEventListener("click", function (e) {
      if (e.target.closest("[data-reset]")) reset(container);
    });
    document.addEventListener("favorites:change", function () { update(container); });
  }

  /* --- Liste simple (page d'accueil) ----------------------------------- */

  function initList(el) {
    var limit = parseInt(el.dataset.limit, 10) || Site.data.products.length;
    var featured = Site.data.products.filter(function (p) { return p.tags.indexOf("Best-seller") !== -1; });
    var list = (featured.length ? featured : Site.data.products).slice(0, limit);
    function render() {
      el.className = "cards";
      el.innerHTML = list.map(productCard).join("");
    }
    render();
    document.addEventListener("favorites:change", render);
  }

  function init() {
    // Clic sur un cœur, n'importe où sur la page.
    document.addEventListener("click", function (e) {
      var btn = e.target.closest("[data-fav]");
      if (btn && Site.favorites) Site.favorites.toggle(parseInt(btn.dataset.fav, 10));
    });
    document.querySelectorAll("[data-menu]").forEach(initMenu);
    document.querySelectorAll("[data-products]").forEach(initList);
  }

  return { init: init };
})();
