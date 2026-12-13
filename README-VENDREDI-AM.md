# Mission numérique — Volume 7
Vendredi matin 18 décembre 2026. 28 diapositives Markdown avec notes, 4 séquences, 20 questions Kahoot, 5 schémas SVG, 3 laboratoires autonomes et 2 fiches stagiaires.

## Fusion
Copier le contenu de `stage-3e-vendredi-matin` dans la racine du premier kit sans renommer les dossiers. Tous les chemins sont relatifs. Le sommaire de cette demi-journée reste indépendant.

```powershell
Copy-Item -Path .\stage-3e-vendredi-matin\* -Destination .\stage-3e-lundi -Recurse
cd .\stage-3e-lundi
.\preparer-visuels-vendredi-am.ps1
python -m http.server 8000
```
Ouvrir http://localhost:8000/index-vendredi-matin.html. Touche S : notes présentateur. La présentation charge Reveal.js 5.2.1 depuis jsDelivr. Si le CDN est inaccessible, remplacer les cinq URL CSS/JS Reveal.js dans `presentation-vendredi-matin.html` par les chemins relatifs d’une distribution locale (même version, par ex. `vendor/reveal/`). Les ateliers ne dépendent pas de Reveal.js ni d’Internet. Le script de visuels n’est pas obligatoire.

## Intégration dans un lecteur commun
Ajouter à son objet `decks` les entrées 24 à 27, correspondant aux fichiers `slides/24-mesure-audience.md`, `slides/25-kpi-parcours.md`, `slides/26-ab-testing.md`, `slides/27-experimentation.md`. Séparateur horizontal `^---\s*$`, notes `^Note:`. Le sommaire local expose les ateliers et les fiches.

## Confidentialité
Aucune collecte d’audience réelle : les laboratoires n’envoient aucun événement, n’utilisent ni cookie ni stockage persistant. Les connexions nécessaires à l’hébergement et au CDN sont distinctes des laboratoires ; pour un usage sans connexion externe, utiliser les ressources locales. Les réponses aux quiz sont dans les Markdown : les garder hors d’un site public si nécessaire. Vérifier les autorisations de la DSI avant toute diffusion externe.

## Validation
Les trois laboratoires ont été testés sous Chromium en intégrant leurs ressources locales au document de test : journal des événements, cas vide, réinitialisation, segments et calculs, exemple A/B fixe, taux nul, validation des entrées. Syntaxe JS, SVG, références locales et intégrité ZIP vérifiées. Rendu Reveal.js complet non testé, CDN et visuel Wikimedia non accessibles depuis l’environnement de création.
