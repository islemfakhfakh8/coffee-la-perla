# Prompts et étapes de réalisation

Le projet a été complété en respectant les cinq étapes prévues dans le squelette initial.

## Contexte
Développer le site pédagogique « Café La Perla » avec HTML5, CSS3 et JavaScript natif uniquement. Le code doit rester simple, commenté en français et facile à présenter oralement.

## Étape 1 – Fondations CSS
- Création du reset, des tokens primitifs et sémantiques.
- Définition des thèmes clair et sombre.
- Ajout de la typographie, du focus visible, du lien d'évitement et de la réduction des animations.
- Mise en place des conteneurs, grilles et utilitaires.

## Étape 2 – Pages HTML
- Création des cinq pages sémantiques avec navigation et footer communs.
- Ajout d'un seul titre principal par page.
- Ajout des huit cartes HTML de repli sur la page Menu.
- Création du formulaire de réservation avec labels et attributs autocomplete.
- Remplissage de `data/menu.json` avec dix produits.

## Étape 3 – Composants et responsive
- Styles BEM des boutons, cartes, navigation, filtres, badges et formulaires.
- Mise en page mobile-first avec Grid et Flexbox.
- Trois plages de largeur et une container query pour adapter les cartes.
- États hover/focus et cibles tactiles adaptées.

## Étape 4 – JavaScript
- `main.js` importe les modules.
- `theme.js` gère le thème et localStorage avec try/catch.
- `nav.js` gère le menu mobile et la touche Échap.
- `menu.js` charge le JSON et filtre les cartes.
- `plat.js` lit le paramètre `id`.
- `form.js` valide les champs et affiche un retour accessible.

## Étape 5 – Vérifications
- Vérifier les liens de navigation sur toutes les pages.
- Tester les filtres, le thème, le menu mobile et les détails produits.
- Tester le formulaire avec des champs vides et des valeurs valides.
- Tester avec le clavier et en réduisant la largeur de la fenêtre.
- Vérifier les pages dans le validateur W3C avant la remise.

## Rôle des couches CSS en cinq lignes
1. `reset` uniformise les styles natifs du navigateur.
2. `tokens` contient les variables de design et les thèmes.
3. `base` définit les règles communes du document.
4. `layout` organise les grandes zones et les grilles.
5. `components` et `utilities` construisent les éléments réutilisables et les ajustements ponctuels.
