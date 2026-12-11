# Cahier des charges – Café La Perla

## 1. Idée du projet
Créer un site vitrine responsive pour « Café La Perla », un café fictif situé à Tunis.

## 2. Public cible
Habitants de Tunis, visiteurs, étudiants et personnes souhaitant découvrir la carte ou préparer une visite.

## 3. Objectifs
Présenter l'identité du café, consulter les produits, filtrer la carte, afficher les détails d'un produit et simuler une demande de réservation.

## 4. Arborescence
- `index.html` : accueil et présentation rapide.
- `menu.html` : carte et filtres.
- `plat.html` : détail d'un produit selon son identifiant.
- `a-propos.html` : histoire et engagements.
- `reservation.html` : formulaire de demande.

## 5. Périmètre fonctionnel
- Navigation commune et menu mobile.
- Thème clair/sombre.
- Chargement du menu depuis un fichier JSON.
- Filtres par catégorie et détail via paramètre d'URL.
- Formulaire avec validation native et messages en français.
- Fonctionnement de base sans JavaScript grâce au contenu HTML de repli.

## 6. Architecture technique
HTML5 sémantique, CSS3 organisé avec `@layer`, JavaScript natif en modules ES. Aucune bibliothèque, aucun framework et aucun backend.

## 7. Maquettes / zoning
- En-tête : marque, navigation et bouton de thème.
- Accueil : grand bandeau d'introduction, avantages, appel à réservation.
- Menu : titre, filtres et grille de cartes.
- Détail : visuel, description, prix, ingrédients et allergènes.
- À propos : histoire et engagements.
- Réservation : informations pratiques et formulaire.

## 8. Identité visuelle
Bleu marine profond, crème nacré et doré discret. Deux familles typographiques maximum : Georgia pour les titres et Trebuchet MS pour le texte.

## 9. Répartition et workflow Git
Répartir les tâches par composants/pages, travailler sur des branches dédiées, réaliser des commits courts et relire les changements avant fusion.
