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

Deux commandes sont disponibles :

```bash
# Lancer les tests BDD (Cucumber)
npm run bdd

# Ou avec la commande test classique
npm test
```

## Structure du Projet (POM)

Le projet suit le modèle **Page Object Model (POM)** pour une meilleure maintenabilité :
-   `tests/pages/HomePage.ts` : Gestion de la home, recherche, cookies.
-   `tests/pages/ProductPage.ts` : Actions sur la fiche produit (ajout panier).
-   `tests/pages/LoginPage.ts` : Vérifications sur la page de login.
-   `tests/steps/` : Lien entre les phrases Gherkin et le code TypeScript.

## Difficultés Rencontrées

- **Les sélecteurs qui changent** : Les boutons et éléments du site n'ont pas toujours les mêmes identifiants.

- **La bannière cookies** : Le pop-up cookies apparaît au chargement et bloque les interactions.

- **Le chargement dynamique** : Les résultats de recherche mettent du temps à s'afficher.

- **La confirmation d'ajout au panier** : Le message de confirmation n'apparaît pas toujours de la même façon.
