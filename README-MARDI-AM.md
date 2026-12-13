# Mission numérique — complément du mardi matin
32 slides Reveal.js Markdown, 4 séquences (08 à 11), 2 quiz (05 et 06), 9 schémas SVG originaux, 1 visuel externe référencé, 3 pages d’atelier (design system, accessibilité A/B), deux fiches élève et guide d’animation.

## Fusion sans écrasement
Décompresser l’archive, copier le contenu de `stage-3e-mardi-matin/` à la racine du dossier fusionné. Les noms de fichiers sont distincts des deux volumes du lundi. Les répertoires `slides`, `quiz`, `assets`, `css`, `atelier` se fusionnent.

```powershell
Copy-Item -Path .\stage-3e-mardi-matin\* -Destination .\stage-3e-lundi -Recurse
cd .\stage-3e-lundi
.\preparer-visuels-mardi-am.ps1
python -m http.server 8000
```
Ouvrir http://localhost:8000/index-mardi-matin.html. Le téléchargement du visuel est facultatif. Pour un lecteur unique, ajouter au dictionnaire `decks` existant :

```js
'08':'slides/08-melee.md',
'09':'slides/09-ui-design-system.md',
'10':'slides/10-ux.md',
'11':'slides/11-accessibilite.md'
```
Les fichiers utilisent les séparateurs `---` et `Note:` et les classes du thème précédent. Ajouter un lien vers `index-mardi-matin.html` à ton accueil global. Ouvrir les ateliers dans un autre onglet si le lecteur global ne le fait pas automatiquement.

## Utilisation autonome
Lancer le serveur HTTP depuis ce dossier. Reveal.js 5.2.1 est chargé depuis jsDelivr. Si le CDN est bloqué, réutiliser la copie locale du premier kit et adapter les liens du lecteur. `S` : notes ; `F` : plein écran ; Échap : vue globale. Les ateliers locaux ne dépendent pas de Reveal.js et fonctionnent sans Internet. Les quiz contiennent les réponses et ne doivent pas être projetés directement.

## Validation et limites
Les visuels internes France Travail restent à fournir par le tuteur. Le visuel externe est référencé mais non téléchargé dans le conteneur ; le lecteur tente une URL de secours. Le rendu Reveal.js complet nécessite l’accès au CDN ou à une copie locale ; voir le premier kit. Les pages de laboratoire sont fictives, ne transmettent aucune donnée et ne revendiquent aucune conformité. La version A contient des défauts intentionnels ; ne jamais la reprendre dans un produit réel.
