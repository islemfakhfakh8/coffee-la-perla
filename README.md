# Café La Perla

Site vitrine responsive d'un café fictif situé à Tunis. Le projet est réalisé en **HTML5, CSS3 et JavaScript natif (modules ES)**, sans framework et sans backend.

## Fonctionnalités
- Accueil, menu, détail d'un produit, présentation du café et réservation.
- Menu chargé depuis `data/menu.json`, avec cartes HTML de repli si le chargement échoue.
- Filtres par catégorie et page de détail via `plat.html?id=...`.
- Thème clair/sombre avec mémorisation locale facultative.
- Navigation mobile accessible au clavier.
- Formulaire de réservation avec validation en français. Il s'agit d'une démonstration : aucune donnée n'est envoyée à un serveur.
- Mise en page mobile-first, Flexbox, Grid, container query et prise en compte de `prefers-reduced-motion`.

## Arborescence
```text
cafe-la-perla/
├── index.html
├── menu.html
├── plat.html
├── a-propos.html
├── reservation.html
├── css/
│   ├── main.css
│   ├── reset.css
│   ├── tokens.css
│   ├── base.css
│   ├── layout.css
│   ├── utilities.css
│   └── components/components.css
├── js/
│   ├── main.js
│   ├── theme.js
│   ├── nav.js
│   ├── menu.js
│   ├── plat.js
│   └── form.js
├── data/menu.json
└── docs/
```

## Lancer le site
1. Décompresser le projet.
2. Ouvrir le dossier dans Visual Studio Code.
3. Installer l'extension **Live Server**.
4. Clic droit sur `index.html` puis **Open with Live Server**.

Le serveur local est recommandé, car les modules JavaScript et `fetch()` ne fonctionnent pas toujours depuis une URL `file://`.

## Architecture CSS
- `reset.css` : uniformise les styles par défaut.
- `tokens.css` : centralise les couleurs, espacements, rayons et thèmes.
- `base.css` : définit la typographie et les règles d'accessibilité.
- `layout.css` : organise les sections, grilles et conteneurs.
- `components/components.css` : styles des composants réutilisables.
- `utilities.css` : classes utilitaires ponctuelles.

## Accessibilité
- Langue du document déclarée (`lang="fr"`), lien d'évitement et titres hiérarchisés.
- Labels associés aux champs, messages d'erreur et régions `aria-live`.
- Navigation mobile pilotée avec `aria-expanded`, fermeture avec Échap.
- Indicateur de focus visible, cibles tactiles d'au moins 44 px pour les commandes principales.
- Animations réduites lorsque l'utilisateur active `prefers-reduced-motion`.

## Équipe et workflow
Répartir le travail par lots (design system, pages, menu/données, JavaScript/accessibilité). Utiliser une branche Git par fonctionnalité, des commits explicites et une revue avant fusion.

## Limites connues
Le café et ses coordonnées sont fictifs. Le formulaire ne contacte pas un établissement et n'enregistre aucune réservation. Les illustrations emoji sont des visuels de remplacement ; elles peuvent être remplacées par des photos locales avec des textes alternatifs adaptés.
