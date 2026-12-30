# Skillora

Apprenez, partagez et évoluez ensemble.

Skillora est un projet de plateforme francophone d’échange de compétences. Cette livraison couvre les phases 1 et 2 du cahier des charges.

## Structure

- `frontend/` contient l’application React et Vite.
- `backend/` contient le socle Laravel indépendant.
- `documentation/` contient le suivi des phases et le plan de réalisation.

## Démarrer le frontend

Depuis la racine du projet, dans PowerShell

```powershell
Set-Location frontend
npm install
npm run dev
```

Ouvrir l’adresse affichée par Vite. Pour vérifier la compilation et les tests

```powershell
npm run build
npm run lint
npm test
```

## Démarrer le socle Laravel

Depuis la racine du projet

```powershell
Set-Location backend
composer install
php artisan --version
php artisan serve
```

Le socle reste indépendant du frontend. La configuration locale créée par Laravel utilise SQLite par défaut. L’intégration MySQL et les routes métier sont prévues dans les phases ultérieures.

## État actuel

La page d’accueil, le catalogue de démonstration et ses filtres sont disponibles. Le formulaire d’inscription crée un profil local de démonstration et permet de le modifier. Le mot de passe saisi est vérifié par confirmation puis abandonné. Aucune connexion à un compte réel n’est disponible. L’aperçu Skillora AI utilise une réponse préparée et ne contacte aucun fournisseur d’IA. Les profils de la communauté, témoignages et chiffres affichés sont fictifs ou issus du catalogue de démonstration.

## Vidéos pédagogiques

Dans le catalogue, sélectionner une compétence pour lire sa micro-leçon originale avec narration française. Le bouton « Ajouter une vidéo » ouvre un formulaire avec compétence, titre, description et fichier MP4, WebM ou Ogg de 100 Mo maximum.

Les contributions sont enregistrées dans le stockage local IndexedDB du navigateur utilisé. Elles ne sont pas envoyées à Laravel et ne sont pas partagées avec d’autres utilisateurs.

Les vidéos de démonstration sont produites à partir de `frontend/src/data/lessons.json`. Le script `tools/narrate_lessons.py` assemble les diapositives et la narration sous Windows avec Python, Pillow, imageio-ffmpeg et edge-tts. La synthèse vocale transmet le texte pédagogique au service vocal Microsoft.

Consulter [le suivi des phases](documentation/plan-et-suivi.md) pour les fichiers concernés et les vérifications.
