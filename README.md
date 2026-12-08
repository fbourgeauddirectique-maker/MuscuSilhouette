# Silhouette

Séances de sport avec chrono : Silhouette debout, Silhouette au sol, Abdos et Barre.
Application web à installer sur l'écran d'accueil de l'iPhone, utilisable hors connexion.

## Mise en ligne sur GitHub Pages

1. Sur github.com, créer un dépôt **public**, par exemple `silhouette`.
2. Dans le dépôt : **Add file › Upload files**, déposer les 7 fichiers à la racine (pas dans un sous-dossier), puis **Commit changes**.
3. **Settings › Pages** : Source « Deploy from a branch », branche `main`, dossier `/ (root)`, puis **Save**.
4. Attendre une à deux minutes. L'adresse est `https://VOTRE-PSEUDO.github.io/silhouette/`.

## Installation sur l'iPhone

1. Ouvrir l'adresse dans **Safari**.
2. Bouton **Partager › Sur l'écran d'accueil**, puis **Ajouter**.
3. Ouvrir l'application une fois avec du réseau, puis une deuxième fois : elle est alors disponible hors connexion, polices comprises.

## Mettre à jour l'application

1. Remplacer `index.html` dans le dépôt.
2. Dans `sw.js`, changer `silhouette-v1` en `silhouette-v2` (puis v3, etc.) et enregistrer.
3. Ouvrir l'application deux fois avec du réseau pour recevoir la nouvelle version.

## Fichiers

- `index.html` : l'application.
- `manifest.webmanifest` : nom, icône et affichage plein écran.
- `sw.js` : garde l'application disponible hors connexion.
- `apple-touch-icon.png`, `icon-192.png`, `icon-512.png` : icônes.
- `README.md` : ce fichier.
