# Mission numérique — Volume 8
Vendredi après-midi 18 décembre 2026. 25 diapositives, 4 séquences, 10 questions Kahoot, 5 schémas SVG, 1 laboratoire autonome et 4 fiches stagiaires.

## Fusion
Copier le contenu de `stage-3e-vendredi-apres-midi` dans la racine du premier kit sans renommer les dossiers. Tous les chemins sont relatifs.

```powershell
Copy-Item -Path .\stage-3e-vendredi-apres-midi\* -Destination .\stage-3e-lundi -Recurse
cd .\stage-3e-lundi
python -m http.server 8000
```

Ouvrir http://localhost:8000/index-vendredi-apres-midi.html. Touche S : notes présentateur. La présentation charge Reveal.js 5.2.1 depuis jsDelivr. Si le CDN est inaccessible, remplacer les cinq URL CSS/JS Reveal.js dans `presentation-vendredi-apres-midi.html` par les chemins d’une distribution locale (même version, par ex. `vendor/reveal/`). Le laboratoire et les SVG ne dépendent pas du CDN.

## Intégration dans le lecteur commun
Ajouter les entrées 28 à 31 : `slides/28-analyse-evolutions.md`, `slides/29-roadmap.md`, `slides/30-restitution.md`, `slides/31-retrospective.md`. Séparateur horizontal `^---\s*$`, notes `^Note:`. Aucun fichier commun n’est remplacé.

## Laboratoire
Ouvrir `atelier/vendredi-apres-midi/roadmap.html`. Saisir les idées, choisir MoSCoW et les estimations RICE, attribuer un horizon, ajuster la capacité NOW, documenter l’arbitrage. Trier par score si utile. Exporter le Markdown avant de recharger la page : pas de stockage persistant. Le contrôle automatique ne remplace ni une recette ni un arbitrage métier. Exemples entièrement fictifs, aucune collecte ni requête externe dans le laboratoire.

## Confidentialité
Ne pas diffuser le quiz avec réponses, le bilan individuel ou les données internes. Pas de nouveau visuel distant ; exemples institutionnels de méthodes en liens dans SOURCES. Support non officiel.

## Validation
Laboratoire testé sous Chromium avec CSS et JS locaux incorporés : scores, capacité, alertes Must/Won’t, ajout, modification, suppression, tri, refus d’un effort nul, export Markdown, réinitialisation et largeur mobile 390 px. Syntaxe JS, SVG, notes par diapositive, références Markdown locales et absence de collision avec les sept volumes précédents vérifiées. Rendu intégral de Reveal.js non testé. Les cinq SVG sont locaux et originaux ; aucun téléchargement de visuel n’est nécessaire.
