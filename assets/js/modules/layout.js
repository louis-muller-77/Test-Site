/**
 * Génère l'en-tête et le pied de page communs à toutes les pages.
 * Chaque page contient simplement <header data-layout="header"> et
 * <footer data-layout="footer"> ; ce module les remplit.
 */
window.Site = window.Site || {};

Site.layout = (function () {
  function currentPage() {
    var file = window.location.pathname.split("/").pop();
    return file === "" ? "index.html" : file;
  }

  function renderHeader(el) {
    var c = Site.config;
    var page = currentPage();
    var links = c.nav
      .map(function (item) {
        var current = item.href === page ? ' aria-current="page"' : "";
        return '<li><a class="nav__link" href="' + item.href + '"' + current + ">" + item.label + "</a></li>";
      })
      .join("");

    el.className = "site-header";
    el.innerHTML =
      '<div class="container site-header__inner">' +
      '  <a class="logo" href="index.html"><span aria-hidden="true">' + c.logo + "</span>" + c.name + "</a>" +
      '  <nav class="nav" id="main-nav" aria-label="Navigation principale">' +
      '    <ul class="nav__list">' + links + "</ul>" +
      "  </nav>" +
      '  <div class="header-actions">' +
      '    <button class="icon-btn" type="button" data-theme-toggle aria-label="Changer de thème"></button>' +
      '    <button class="icon-btn nav-toggle" type="button" aria-controls="main-nav" aria-expanded="false" aria-label="Ouvrir le menu">☰</button>' +
      "  </div>" +
      "</div>";

    var toggle = el.querySelector(".nav-toggle");
    var nav = el.querySelector(".nav");
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Fermer le menu" : "Ouvrir le menu");
      toggle.textContent = open ? "✕" : "☰";
    });
  }

  function renderFooter(el) {
    var c = Site.config;
    var hours = c.hours
      .map(function (h) { return "<li>" + h[0] + " : " + h[1] + "</li>"; })
      .join("");

    el.className = "site-footer";
    el.innerHTML =
      '<div class="container">' +
      '  <div class="site-footer__grid">' +
      "    <div><h3>" + c.logo + " " + c.name + "</h3><p>" + c.tagline + "</p></div>" +
      "    <div><h3>Nous trouver</h3><ul><li>" + c.address + "</li><li>" + c.phone + "</li><li>" + c.email + "</li></ul></div>" +
      "    <div><h3>Horaires</h3><ul>" + hours + "</ul></div>" +
      "  </div>" +
      '  <p class="site-footer__bottom">© ' + new Date().getFullYear() + " " + c.name + " — site de démonstration</p>" +
      "</div>";
  }

  function init() {
    var header = document.querySelector('[data-layout="header"]');
    var footer = document.querySelector('[data-layout="footer"]');
    if (header) renderHeader(header);
    if (footer) renderFooter(footer);
  }

  return { init: init };
})();
