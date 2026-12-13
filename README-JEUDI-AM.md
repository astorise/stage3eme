# Mission numérique — Volume 5, jeudi matin
Extension des volumes 1 à 4 : présentations 16–19 et quiz 09–10. Aucun fichier partagé n’est écrasé.

## Lancer
```powershell
Copy-Item -Path .\stage-3e-jeudi-matin\* -Destination .\stage-3e-lundi -Recurse
cd .\stage-3e-lundi
.\preparer-visuels-jeudi-am.ps1
python -m http.server 8000
```
Ouvrir http://localhost:8000/index-jeudi-matin.html. Le script visuels est facultatif. Le kit fonctionne également seul si tu lances le serveur dans `stage-3e-jeudi-matin`.

Reveal.js 5.2.1 est chargé depuis jsDelivr, comme dans les volumes précédents. Si le CDN est interdit, récupérer la distribution officielle de la même version sur une machine autorisée, la placer sous `vendor/reveal/` puis remplacer dans `presentation-jeudi-matin.html` les préfixes `https://cdn.jsdelivr.net/npm/reveal.js@5.2.1/` par `vendor/reveal/`. Les laboratoires sont autonomes, sans dépendance CDN ; Fetch nécessite HTTP et non file://.

Notes présentateur : S. Plein écran : F. Vue d’ensemble : Échap. Les sources Markdown utilisent `---` et `Note:`. Pour fusionner dans un lecteur commun, ajouter les quatre entrées du dictionnaire `decks` du nouveau lecteur à celui du lecteur existant ; ajouter les liens dans le sommaire. La feuille de style reprend le thème des volumes précédents.

## Ressources
- 35 diapositives avec notes (9 + 11 + 7 + 8).
- Quiz 09 et 10 : 10 questions chacun ; réponses et corrections incluses, à conserver côté animateur si nécessaire.
- 8 SVG locaux ; 2 visuels externes référencés avec crédits. Récupération non réalisée dans l’environnement de création.
- 3 ateliers autonomes : algorithme, JavaScript et cartes cyber. Deux fiches d’exercice Markdown.
- `GUIDE-ANIMATEUR-JEUDI-AM.md` : déroulé et corrections.

Avant une éventuelle publication publique, vérifier les droits des visuels, retirer les réponses aux quiz si elles ne doivent pas être visibles et respecter les autorisations de l’établissement. Aucune information interne ou personnelle ne doit être publiée.
