# Fiche — Publication pédagogique (avec le tuteur)
## Avant de publier
- [ ] Autorisation de la DSI et accord du tuteur.
- [ ] Dépôt dédié au prototype, pas aux systèmes internes ni au kit de formation.
- [ ] Contenus fictifs, droits d’usage vérifiés, ni nom de stagiaire, ni photo personnelle, ni secret.
- [ ] Parcours principal testé en local via HTTP.
- [ ] Liens relatifs, casse correcte, `index.html` à la racine de la source.

## Procédure
Le tuteur prépare et utilise un compte et un dépôt autorisés. Copier uniquement les fichiers du prototype vers la racine du dépôt. Dans un dépôt déjà cloné et préparé, vérifier avant de pousser :
```powershell
git status
git add index.html style.css app.js ateliers.json .nojekyll
git diff --cached
git commit -m "Prototype pedagogique V1"
git push
```
Adapter les noms de fichiers à la vraie maquette. Le push suppose une branche distante configurée ; ne pas initialiser ni pousser vers un dépôt professionnel. Le tuteur effectue l'opération.

Dans GitHub : Settings → Pages → Build and deployment → Source : Deploy from a branch → branche choisie et `/ (root)` → Save. Attendre le résultat de déploiement, ouvrir l’URL affichée et vérifier. La publication peut rendre le site public même avec un dépôt privé, selon la configuration. En cas de blocage ou absence d’accord, rester en local.

## Contrôle
- URL : …
- Version du commit : …
- Résultat des tests : …
- État : publié / local seulement / à corriger

Documentation : https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
