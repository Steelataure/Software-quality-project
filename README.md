# Projet – Automatisation E2E avec Playwright, POM & Gherkin (Ekosport)

Ce projet automatise des tests End-to-End (E2E) pour le site **[Ekosport](https://www.ekosport.fr/)**, numéro 1 du sport outdoor sur Internet. Il utilise **Playwright** pour l'interaction navigateur et **Cucumber (Gherkin)** pour la définition des scénarios.

## Site Choisi : Ekosport

Le site a été choisi pour :
-   Sa richesse fonctionnelle (recherche, filtres, panier, authentification).
-   Son accessibilité directe (site public de e-commerce).
-   La complexité modérée de son DOM, idéale pour un exercice de test réaliste.

## Scénarios Testés

Les tests couvrent les parcours utilisateurs critiques suivants, définis dans `tests/features/ekosport.feature` :

1.  **Navigation et Cookies** : Vérifie l'accès à la page d'accueil et la gestion de la bannière cookies (Didomi).
2.  **Recherche de Produit** : Effectue une recherche par mot-clé ("skis") et valide l'affichage des résultats.
3.  **Filtrage (Nouveau)** : Applique un filtre (ex: genre "Femme") sur les résultats de recherche et vérifie la mise à jour dynamique de la liste.
4.  **Ajout au Panier** : Sélectionne un produit et l'ajoute au panier via le bouton d'action rapide ou la fiche produit.
5.  **Accès Connexion** : Vérifie que le formulaire d'authentification est accessible depuis la page d'accueil.

## Installation et Exécution

### Prérequis
-   Node.js (v14 ou supérieur)
-   npm

### Installation
Cloner le dépôt et installer les dépendances (y compris les navigateurs Playwright) :

```bash
npm install
npx playwright install
```

### Exécution des Tests
Lancer la suite de tests complète :

```bash
npm test
```

Pour lancer un scénario spécifique (via tags si configurés) ou obtenir plus de détails :
```bash
npx cucumber-js tests/features/ekosport.feature --require-module ts-node/register --require tests/steps/*.ts
```

## Structure du Projet (POM)

Le projet suit le modèle **Page Object Model (POM)** pour assurer la maintenabilité :
-   `tests/pages/HomePage.ts` : Gestion de la home, recherche, cookies.
-   `tests/pages/ProductPage.ts` : Actions sur la fiche produit (ajout panier).
-   `tests/pages/LoginPage.ts` : Vérifications sur la page de login.
-   `tests/steps/` : Lien entre les phrases Gherkin et le code TypeScript.

## Difficultés Rencontrées

1.  **Sélecteurs Dynamiques** : Certains éléments (comme les boutons "Ajouter au panier") changent d'ID ou de classe selon le contexte (promo, stock). Solution : Utilisation de sélecteurs robustes basés sur le texte ou `filter()`.
2.  **Bannière Cookies** : Le pop-up Didomi bloque les interactions au chargement. Solution : Une méthode dédiée `acceptCookies()` appelée au début des scénarios.
3.  **Synchronisation** : Les résultats de recherche et les filtres (Algolia) chargent dynamiquement. Solution : Utilisation des `await expect(...).toBeVisible()` de Playwright pour gérer l'attente implicite.
