# Mission numérique — Volume 6, jeudi après-midi
Extension des volumes 1 à 5. Présentations 20–23 ; quiz 11. 25 diapositives, 5 schémas SVG, 4 fiches et 1 prototype fonctionnel.

## Fusion et lancement (Windows)
```powershell
Copy-Item -Path .\stage-3e-jeudi-apres-midi\* -Destination .\stage-3e-lundi -Recurse
cd .\stage-3e-lundi
python -m http.server 8000
```
Ouvrir http://localhost:8000/index-jeudi-apres-midi.html. Le volume peut aussi être servi seul. Les présentations sont en Markdown (`---` et `Note:`), thème identique au jeudi matin, Reveal.js 5.2.1 depuis jsDelivr. Si le CDN est interdit, récupérer la distribution officielle sur une machine autorisée et remplacer le préfixe `https://cdn.jsdelivr.net/npm/reveal.js@5.2.1/` par `vendor/reveal/` dans `presentation-jeudi-apres-midi.html`.

Pour le prototype de secours : http://localhost:8000/atelier/jeudi-apres-midi/prototype/index.html. Utiliser HTTP, pas file://, pour permettre Fetch. Le prototype n’a besoin d’aucun CDN ni d’aucune API externe.

Les fichiers du prototype (`index.html`, `style.css`, `app.js`, `ateliers.json`, `.nojekyll`) peuvent être copiés seuls dans un dépôt pédagogique dédié après autorisation. Ne pas publier le kit complet, les corrigés ou les fichiers internes. Le guide de publication est dans `atelier/jeudi-apres-midi/FICHE-PUBLICATION.md`.

Pour intégrer au lecteur commun, ajouter les entrées 20–23 du dictionnaire `decks`, puis les liens au sommaire. S = notes, F = plein écran, Échap = vue générale. Le quiz 11 est facultatif. Les visuels locaux sont originaux ; aucun script de récupération n’est nécessaire.

## Validation effectuée
25 diapositives et notes, références locales, SVG, syntaxe JavaScript et absence de collision avec les cinq volumes vérifiées. Prototype testé sous Chromium à 390 px avec CSS/JS incorporés et Fetch simulé : filtre, cas vide, reset, ouverture des détails au clavier, erreur 404 et relance. Le navigateur de test bloque HTTP local ; le rendu Reveal.js et le vrai chargement HTTP restent à vérifier sur ton poste.
