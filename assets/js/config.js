/**
 * Configuration globale du site.
 * Tout ce qui est partagé entre les pages (nom, contact, navigation) est ici :
 * modifier ce fichier met à jour toutes les pages d'un coup.
 */
window.Site = window.Site || {};

Site.config = {
  name: "La Mie Dorée",
  tagline: "Boulangerie · Café · Pâtisserie",
  logo: "🥐",
  address: "12 rue des Lilas, 75011 Paris",
  phone: "01 23 45 67 89",
  email: "bonjour@lamiedoree.fr",
  hours: [
    ["Lundi", "Fermé"],
    ["Mardi – Vendredi", "7h00 – 19h30"],
    ["Samedi", "7h30 – 20h00"],
    ["Dimanche", "8h00 – 13h30"],
  ],
  nav: [
    { label: "Accueil", href: "index.html" },
    { label: "La carte", href: "carte.html" },
    { label: "Galerie", href: "galerie.html" },
    { label: "À propos", href: "a-propos.html" },
    { label: "Contact", href: "contact.html" },
  ],
};
