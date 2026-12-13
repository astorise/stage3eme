# Mission numérique — complément du lundi après-midi

37 diapositives Reveal.js en Markdown (04 à 07), 2 quiz (03 et 04), 8 schémas SVG originaux, 2 visuels externes référencés, un guide et une démo Web locale. Même thème, mêmes séparateurs `---` et `Note:` que le premier kit. Tous les noms de fichiers sont distincts du premier kit.

## Fusion sans écrasement (recommandé)

Décompresser l’archive dans un dossier temporaire, puis copier **le contenu** du dossier `stage-3e-lundi-apres-midi/` à la racine du dossier `stage-3e-lundi/` du premier livrable. Fusionner les dossiers `slides/`, `quiz/`, `assets/`, `css/`. Aucun fichier existant du premier kit ne porte le même nom. `index-apres-midi.html` fonctionne seul et peut être lié depuis l’index du matin.

Exemple PowerShell (adapter les chemins) :

```powershell
Copy-Item -Path .\stage-3e-lundi-apres-midi\* -Destination .\stage-3e-lundi -Recurse
cd .\stage-3e-lundi
.\preparer-visuels-pm.ps1
python -m http.server 8000
```

Ouvrir http://localhost:8000/index-apres-midi.html. Le script de récupération des images est optionnel, sous réserve d’accès Internet et des règles du poste. Sans copie locale, le lecteur essaie l’URL distante et affiche un texte de remplacement si elle échoue. Reveal.js 5.2.1 est chargé depuis jsDelivr, comme dans le premier kit. Pour une utilisation hors connexion, utiliser le mécanisme de préparation locale du premier kit sur le nouveau lecteur également (adapter les liens CDN de `presentation-apres-midi.html`).

## Option : un seul lecteur pour toute la semaine

Dans le `presentation.html` du premier kit, étendre la constante `decks` :

```js
const decks = {
  '01': 'slides/01-accueil.md',
  '02': 'slides/02-france-travail.md',
  '03': 'slides/03-dsi.md',
  '04': 'slides/04-mini-projet.md',
  '05': 'slides/05-internet.md',
  '06': 'slides/06-agilite.md',
  '07': 'slides/07-metiers.md'
};
```

Le lecteur initial sans paramètre affichera alors les sept présentations, soit 69 diapositives. Adapter le libellé de l’index (actuellement « toute la matinée »). Ajouter des liens vers `presentation.html?deck=04` à `?deck=07`, ou un simple lien vers `index-apres-midi.html`. Le CSS original suffit ; les ajustements facultatifs de `theme-apres-midi.css` sont compatibles. Ne pas remplacer le manifeste du matin : `manifest-pm.json` et son script restent indépendants.

## Utilisation autonome

Dans le dossier de ce complément : `python -m http.server 8000` puis ouvrir http://localhost:8000/index-apres-midi.html. `S` pour les notes, `F` pour le plein écran, `Échap` pour la vue d’ensemble. Le mini-site `atelier/demo.html` fonctionne via HTTP local, sans appel externe. Ne pas ouvrir les Markdown avec les corrections Kahoot sur l’écran projeté.

## Limites de validation

Structure Markdown, références locales, numérotation, XML SVG, fichiers et syntaxe JavaScript vérifiés. Le rendu navigateur complet du lecteur Reveal.js et le chargement CDN restent à valider sur le poste : l’accès réseau du conteneur ne permet pas de télécharger les deux visuels externes ni Reveal.js. Les crédits et les URL directes sont documentés dans `SOURCES-LUNDI-PM.md`. Les supports ne sont pas publiés automatiquement.
