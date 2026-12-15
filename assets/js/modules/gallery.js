/**
 * Galerie d'images avec visionneuse (lightbox).
 * Usage : <div data-gallery></div> — les images viennent de Site.data.gallery.
 * Navigation au clavier : ← → pour changer d'image, Échap pour fermer.
 */
window.Site = window.Site || {};

Site.gallery = (function () {
  var images = [];
  var index = 0;
  var dialog, img, caption;

  function buildLightbox() {
    dialog = document.createElement("dialog");
    dialog.className = "lightbox";
    dialog.innerHTML =
      '<img class="lightbox__img" alt="">' +
      '<p class="lightbox__caption"></p>' +
      '<button class="lightbox__close" type="button" aria-label="Fermer">✕</button>' +
      '<button class="lightbox__nav lightbox__nav--prev" type="button" aria-label="Image précédente">‹</button>' +
      '<button class="lightbox__nav lightbox__nav--next" type="button" aria-label="Image suivante">›</button>';
    document.body.appendChild(dialog);

    img = dialog.querySelector(".lightbox__img");
    caption = dialog.querySelector(".lightbox__caption");

    dialog.querySelector(".lightbox__close").addEventListener("click", function () { dialog.close(); });
    dialog.querySelector(".lightbox__nav--prev").addEventListener("click", function () { show(index - 1); });
    dialog.querySelector(".lightbox__nav--next").addEventListener("click", function () { show(index + 1); });
    dialog.addEventListener("click", function (e) { if (e.target === dialog) dialog.close(); });
    dialog.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") show(index - 1);
      if (e.key === "ArrowRight") show(index + 1);
    });
  }

  function show(i) {
    index = (i + images.length) % images.length;
    img.src = images[index].src;
    img.alt = images[index].alt;
    caption.textContent = images[index].alt;
  }

  function open(i) {
    show(i);
    dialog.showModal();
  }

  function render(container) {
    var limit = parseInt(container.dataset.limit, 10) || images.length;
    container.className = "gallery";
    container.innerHTML = images
      .slice(0, limit)
      .map(function (image, i) {
        return (
          '<button class="gallery__item" type="button" data-index="' + i + '" aria-label="Agrandir : ' + image.alt + '">' +
          '<img src="' + image.src + '" alt="' + image.alt + '" loading="lazy">' +
          "</button>"
        );
      })
      .join("");
    container.addEventListener("click", function (e) {
      var item = e.target.closest(".gallery__item");
      if (item) open(parseInt(item.dataset.index, 10));
    });
  }

  function init() {
    var containers = document.querySelectorAll("[data-gallery]");
    if (!containers.length) return;
    images = Site.data.gallery;
    buildLightbox();
    containers.forEach(render);
  }

  return { init: init };
})();
