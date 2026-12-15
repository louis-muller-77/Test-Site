/**
 * Données des produits.
 * Pour l'instant c'est un simple tableau. Plus tard (niveau 3 / 4), ce fichier
 * pourra être remplacé par un appel à une API ou à une base de données sans
 * toucher au code d'affichage (modules/menu.js).
 */
window.Site = window.Site || {};

Site.data = Site.data || {};

Site.data.categories = [
  { id: "pains", label: "Pains" },
  { id: "viennoiseries", label: "Viennoiseries" },
  { id: "patisseries", label: "Pâtisseries" },
  { id: "boissons", label: "Boissons" },
];

Site.data.products = [
  { id: 1, name: "Baguette tradition", category: "pains", price: 1.3, image: "assets/img/galerie/baguette.svg", description: "Farine Label Rouge, fermentation lente de 24 h.", tags: ["Best-seller"] },
  { id: 2, name: "Pain de campagne", category: "pains", price: 4.2, image: "assets/img/galerie/pain-campagne.svg", description: "Au levain naturel, croûte épaisse et mie alvéolée.", tags: ["Bio"] },
  { id: 3, name: "Croissant pur beurre", category: "viennoiseries", price: 1.4, image: "assets/img/galerie/croissant.svg", description: "Beurre AOP Charentes-Poitou, feuilletage maison.", tags: ["Best-seller"] },
  { id: 4, name: "Cookie maison", category: "viennoiseries", price: 2.5, image: "assets/img/galerie/cookies.svg", description: "Chocolat noir 70 % et pointe de fleur de sel.", tags: [] },
  { id: 5, name: "Tarte aux fruits", category: "patisseries", price: 4.8, image: "assets/img/galerie/tarte.svg", description: "Fruits de saison sur crème pâtissière vanille.", tags: ["De saison"] },
  { id: 6, name: "Gâteau du dimanche", category: "patisseries", price: 24, image: "assets/img/galerie/gateau.svg", description: "Génoise, crème légère et fruits rouges. 6 parts.", tags: ["Sur commande"] },
  { id: 7, name: "Café filtre", category: "boissons", price: 2.2, image: "assets/img/galerie/cafe.svg", description: "Grains torréfiés à Paris, servi à volonté.", tags: [] },
];

Site.data.gallery = [
  { src: "assets/img/galerie/baguette.svg", alt: "Baguette tradition" },
  { src: "assets/img/galerie/croissant.svg", alt: "Croissant pur beurre" },
  { src: "assets/img/galerie/pain-campagne.svg", alt: "Pain de campagne" },
  { src: "assets/img/galerie/tarte.svg", alt: "Tarte aux fruits" },
  { src: "assets/img/galerie/cafe.svg", alt: "Café du matin" },
  { src: "assets/img/galerie/gateau.svg", alt: "Gâteau du dimanche" },
  { src: "assets/img/galerie/cookies.svg", alt: "Cookies maison" },
  { src: "assets/img/galerie/boutique.svg", alt: "La boutique" },
];
