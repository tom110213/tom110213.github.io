# Portfolio — Tom

Site statique (HTML/CSS/JS, aucune installation), prêt pour GitHub Pages.

## Modifier le contenu
- **Projets** : dans `index.html`, section `#travaux`. Chaque `<li class="project">` = un projet.
  - `data-color` : couleur de l'aperçu au survol
  - `data-glyph` : texte affiché dans l'aperçu
  - `data-img="images/mon-projet.jpg"` : remplace l'aperçu par une vraie image (crée un dossier `images/`)
  - `data-cat` : catégories pour les filtres (`identite`, `vetement`, `web`, `print`)
- **Email** : remplace `contact@exemple.fr` (2 fois) dans `index.html`.
- **Réseaux** : liens Instagram / Behance / LinkedIn dans le footer.
- **Couleurs / polices** : variables en haut de `style.css` (`--accent`, `--paper`, `--ink`…).

## Voir en local
```
python -m http.server 5173
```
puis ouvrir http://localhost:5173

## Mettre en ligne sur GitHub Pages
1. Crée un dépôt sur GitHub nommé `TON-PSEUDO.github.io` (le site sera à `https://TON-PSEUDO.github.io`).
2. Envoie ces fichiers dedans (glisser-déposer sur github.com marche aussi).
3. Dans le dépôt : **Settings → Pages → Source : Deploy from a branch → `main` / `(root)`**.
4. Attends 1 minute, c'est en ligne.
