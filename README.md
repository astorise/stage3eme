# Mission numérique — Kit Reveal.js du lundi matin

Trois présentations Markdown, deux quiz pour Kahoot et un guide animateur. Stage d'observation de 3e, 14 décembre 2026, DSI France Travail.

## Démarrage rapide (Windows, macOS ou Linux)
1. Extraire le ZIP.
2. Dans le dossier extrait, ouvrir un terminal.
3. Lancer `python -m http.server 8000` (ou `py -m http.server 8000` sous Windows).
4. Ouvrir http://localhost:8000 dans le navigateur. Cliquer sur la présentation complète ou une séquence.

Le serveur HTTP est nécessaire pour charger le Markdown externe ; ne pas ouvrir directement `presentation.html` en `file://`.
Par défaut Reveal.js est chargé depuis jsDelivr et les images externes sont récupérées par le navigateur en cas d'absence locale. Préparer les fichiers locaux à l'avance avec PowerShell si la connexion est incertaine : `powershell -ExecutionPolicy Bypass -File .\preparer-local.ps1` (dans un cadre où la politique de sécurité de ton organisation l'autorise). Vérifier que les fichiers ont été téléchargés et effectuer un essai hors connexion. Ne pas contourner les règles de la DSI.

## GitHub Pages
Déposer le contenu du dossier à la racine d'un dépôt, puis activer Pages depuis la branche et le répertoire choisis. Aucun build n'est nécessaire. Vérifier les droits de diffusion des photos, du logo et du contenu avant toute publication publique ; retirer notamment la photo institutionnelle DSI si l'autorisation n'est pas établie. La présentation est prévue d'abord pour un usage interne.

## Modifier les diapositives
Éditer `slides/*.md`. `---` sépare deux diapositives ; `Note:` introduit les notes présentateur. Les petits blocs HTML servent uniquement à la mise en page de cartes ; le texte reste dans les fichiers Markdown. CSS commun : `css/theme.css`.

## Contenu
- `slides/01-accueil.md` : accueil, attentes, semaine, règles, visite.
- `slides/02-france-travail.md` : missions du service public de l'emploi, réseau, chiffres, cas pratiques.
- `slides/03-dsi.md` : rôle, chiffres, organisation, métiers, Audiences & Mesures, défi.
- `quiz/` : deux questionnaires en Markdown avec réponses, temps et corrections (à saisir dans Kahoot, pas un format d'import Kahoot natif).
- `GUIDE-ANIMATEUR.md` : déroulé et préparation.
- `journal-stage.md` : fiche à distribuer.
- `SOURCES.md` : chiffres, licences et crédits.
- `assets/` : cinq SVG originaux et manifeste des visuels Internet.

## Limites
Les chiffres DSI proviennent de la présentation publique de février 2025. Le schéma d'organisation est pédagogique et non officiel. Les images externes et le CDN n'ont pas pu être téléchargés depuis l'environnement de création ; tester le chargement depuis le réseau du site. Les questionnaires sont en Markdown conformément à la demande.
