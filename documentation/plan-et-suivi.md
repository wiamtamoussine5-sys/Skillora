# Plan et suivi de Skillora

## Phase 1 — Environnement et architecture

Le dossier de travail était vide lors de l’inspection. Node 26.8.2, npm 12.2.0, PHP 8.4.0, Composer 2.10.3, MySQL 8.0.44 et Git 2.52.0 étaient accessibles. PHP et Composer ont signalé un avertissement lié au chemin du journal Xdebug.

Deux applications indépendantes ont été initialisées dans `frontend/` et `backend/`. Le socle Laravel 13 a été installé avec les dépendances Composer. Le démarrage initial du socle a créé une base SQLite locale et exécuté les migrations par défaut de Laravel. Aucune base MySQL métier n’a été créée.

### Fichiers concernés

- `frontend/` — socle Vite, manifeste et fichier de verrouillage npm.
- `backend/` — fichiers générés par Laravel, manifeste et fichier de verrouillage Composer.
- `documentation/` et `README.md` — organisation et instructions du projet.

### Vérification

Exécuter `php artisan --version` depuis `backend/`. Les commandes de démarrage sont indiquées dans le README.

## Phase 2 — Identité et accueil

La palette sombre et émeraude, les typographies Manrope et Inter, le logo vectoriel et une illustration originale composent le système visuel. L’accueil présente le principe, les domaines populaires, les étapes d’échange, des profils fictifs, un aperçu de l’assistant, des chiffres de démonstration et un témoignage fictif.

Le catalogue permet de rechercher une compétence ou un domaine et de filtrer par catégorie. L’aperçu de l’assistant fournit une réponse fixe clairement signalée comme simulée. Les actions de compte affichent une information sur la phase suivante.

### Fichiers principaux

- `frontend/src/App.jsx` — pages, navigation et fenêtres de dialogue.
- `frontend/src/index.css` — système visuel et adaptations aux écrans.
- `frontend/src/components/Brand.jsx` et `frontend/public/skillora.svg` — identité.
- `frontend/src/assets/exchange-studio.svg` — illustration.
- `frontend/src/data/landing.js` — contenu de démonstration.
- `frontend/src/utils/catalog.js` et `frontend/tests/catalog.test.js` — recherche et tests.
- `frontend/src/main.jsx`, `frontend/index.html`, `frontend/vite.config.js` et `frontend/package.json` — démarrage et configuration.

### Vérification

Depuis `frontend/`, exécuter `npm run build`, `npm run lint` et `npm test`. Avec `npm run dev`, ouvrir l’adresse affichée, suivre le lien du catalogue et essayer une recherche ainsi qu’une catégorie.

### Résultats de cette livraison

La compilation et l’analyse du code frontend ont réussi. Les trois tests de recherche ont réussi. La version Laravel a été confirmée avec `php artisan --version`. Le navigateur intégré n’a pas pu atteindre l’aperçu local, donc la vérification visuelle sur ordinateur et mobile reste à effectuer.

## Phases suivantes

3. Comptes et profils.
4. Découverte des compétences et mise en relation.
5. Demandes d’échange et messagerie.
6. Tableaux de bord utilisateur et administration.
7. Assistant et recommandations en mode démonstration.
8. API Laravel et données MySQL.
9. Connexion des applications et intégration du fournisseur d’IA lorsque les accès seront disponibles.
10. Tests complets, optimisation et documentation académique.

Les phases suivantes restent à réaliser après validation de la livraison actuelle.

## Trame du rapport académique

Le rapport pourra couvrir la présentation générale, la problématique, les objectifs, l’étude de l’existant, le cahier des charges et les besoins fonctionnels et non fonctionnels. Il pourra ensuite présenter les cas d’utilisation, les classes, les séquences, les modèles conceptuel et logique de données, l’architecture, la réalisation et l’intégration de l’intelligence artificielle. Les résultats de tests devront être renseignés à partir des vérifications réellement effectuées. La conclusion présentera les perspectives restantes.
