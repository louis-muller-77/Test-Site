# La Mie Dorée · site test

Site de démonstration d'une boulangerie-café fictive, qui sert de terrain d'essai :
on y ajoute les fonctionnalités une par une, de la plus simple à la plus complexe.

Le site est en HTML, CSS et JavaScript « purs » (aucune installation, aucun outil de build),
et il est hébergé gratuitement sur GitHub Pages.

## Voir le site

- **En ligne** : https://louis-muller-77.github.io/Test-Site/ (une fois GitHub Pages activé, voir plus bas)
- **En local** : ouvrir `index.html` dans un navigateur, ou lancer `python3 -m http.server` puis aller sur http://localhost:8000

## Activer GitHub Pages (une seule fois)

1. Sur GitHub, ouvrir le repo, puis **Settings → Pages**.
2. Dans **Build and deployment**, choisir **Source : Deploy from a branch**.
3. Choisir la branche **main** et le dossier **/ (root)**, puis **Save**.
4. Après une à deux minutes, le site est en ligne à l'adresse ci-dessus.

## Activer l'envoi du formulaire de contact

Sans réglage, le formulaire fonctionne en **mode démo** : il vérifie les champs mais n'envoie rien.
Pour recevoir les messages par e-mail (gratuit jusqu'à 50 messages par mois) :

1. Créer un compte sur https://formspree.io et confirmer son adresse e-mail.
2. Cliquer sur **+ New Form**, lui donner un nom (ex. « Contact La Mie Dorée ») et l'adresse qui recevra les messages.
3. Copier l'adresse du formulaire, de la forme `https://formspree.io/f/abcdwxyz`.
4. La coller dans `assets/js/config.js`, ligne `contactFormEndpoint: ""`, entre les guillemets.
5. Au premier envoi depuis le site en ligne, Formspree demande de confirmer le formulaire par e-mail.

## Organisation des fichiers

```
index.html, carte.html, galerie.html, a-propos.html, contact.html   ← les pages
assets/
  css/style.css            ← tout le style (variables de thème en haut du fichier)
  img/                     ← images (illustrations SVG de démonstration)
  js/
    theme-init.js          ← applique le thème clair/sombre avant l'affichage
    config.js              ← nom, adresse, horaires, menu de navigation
    data/products.js       ← produits, catégories, images de la galerie
    modules/               ← une fonctionnalité = un fichier
      layout.js            ← en-tête et pied de page communs
      theme.js             ← bouton mode clair / sombre
      menu.js              ← affichage des produits, recherche et filtres
      favorites.js         ← favoris mémorisés dans le navigateur
      gallery.js           ← galerie + visionneuse
      map.js               ← carte interactive
      contact-form.js      ← validation et envoi du formulaire
    main.js                ← lance tous les modules
  vendor/leaflet/          ← bibliothèque de cartes Leaflet 1.9.4 (licence BSD-2)
```

**Ajouter une fonctionnalité** : créer `assets/js/modules/ma-fonction.js` (sur le modèle des autres modules),
l'inclure dans les pages concernées avec une balise `<script ... defer>`, puis ajouter son nom dans `main.js`.

## Feuille de route des fonctionnalités

De la plus facile à la plus complexe. On coche au fur et à mesure.

### Niveau 1 · Bases (statique) ✅
- [x] Pages statiques et navigation (accueil, carte, galerie, à propos, contact)
- [x] Design responsive (mobile, tablette, ordinateur) avec menu burger
- [x] Galerie d'images avec visionneuse (clavier ← → et Échap)
- [x] Mode sombre (suit le réglage du système, mémorisé)

### Niveau 2 · Interactivité côté navigateur ✅
- [x] Formulaire de contact avec validation (envoi via Formspree, voir plus bas)
- [x] Recherche et filtres sur la carte (filtres partageables dans l'URL)
- [x] Carte interactive (plan d'accès Leaflet + OpenStreetMap, sans clé d'API)
- [x] Favoris mémorisés dans le navigateur (localStorage)

### Niveau 3 · Contenu dynamique
- [ ] Données d'une API externe (ex. météo du jour)
- [ ] Blog / actualités gérées par un CMS
- [ ] Commentaires ou avis clients
- [ ] Site multilingue (FR / EN)

### Niveau 4 · Back-end
- [ ] Base de données et API (produits, commandes)
- [ ] Authentification (inscription, connexion)
- [ ] Espace membre (historique, fidélité)
- [ ] Envoi de fichiers (photos, documents)

### Niveau 5 · Avancé
- [ ] Paiement en ligne (commande à emporter)
- [ ] Temps réel (suivi de commande, notifications)
- [ ] Assistant IA (conseils, questions sur les produits)
- [ ] Statistiques de visite et déploiement automatique (CI/CD)

> Les niveaux 4 et 5 demanderont un hébergement avec serveur ou des services externes
> (GitHub Pages n'héberge que des fichiers statiques).
