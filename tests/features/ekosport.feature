Feature: Parcours Client Ekosport

  En tant qu'utilisateur du site Ekosport
  Je veux pouvoir naviguer, rechercher et ajouter des produits au panier
  Afin de préparer mon achat

  Scenario: Navigation et acceptation des cookies
    Given je suis sur la page d'accueil Ekosport
    When j'accepte les cookies
    Then la page d'accueil est visible

  Scenario: Recherche de produit
    Given je suis sur la page d'accueil Ekosport
    When je recherche "skis"
    Then je vois des résultats de recherche

  Scenario: Ajout au panier
    Given je suis sur la page d'accueil Ekosport
    And je recherche "skis"
    When je sélectionne un produit
    And j'ajoute le produit au panier
    Then je vois la confirmation d'ajout au panier

  Scenario: Accès à la connexion
    Given je suis sur la page d'accueil Ekosport
    When je clique sur le bouton de connexion
    Then le formulaire de connexion est affiché

  Scenario: Filtrer les résultats
    Given je suis sur la page d'accueil Ekosport
    And je recherche "skis"
    When je filtre par genre "Femme"
    Then je vois le filtre "Femme" actif
    And le nombre de produits est mis à jour
