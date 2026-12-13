# Bibliothèque de prompts — à adapter, pas à recopier aveuglément

## 1 — Aide à l'entretien (avant de concevoir)
> Voici notre reformulation du besoin et nos notes anonymes. Pose-nous les questions manquantes, une à une. Ne choisis ni le gameplay ni l'interface à notre place. Distingue besoins, contraintes et hypothèses. Propose ensuite un résumé à faire valider par le commanditaire.

## 2 — Spécification d'une feature
> Voici notre vision et notre idée de feature. Transforme-la en une petite user story, avec trois critères d'acceptation dont un cas limite. Indique les dépendances et propose un découpage si elle semble trop grosse. Ne génère pas encore de code. Demande-nous de valider.

## 3 — Stitch (à dicter au tuteur)
> Conçois les écrans décrits dans notre parcours validé pour un site de découverte des métiers destiné aux collégiens. Style [nos choix]. Réutilise les mêmes composants et couleurs sur chaque écran. Prévois mobile et ordinateur, contrastes lisibles, boutons explicites, états de réussite et d'erreur. Commence par [écran]. Ne change pas les règles du jeu. Nous souhaitons exporter les écrans et le HTML/CSS si disponibles.

Itération : « Garde l'identité visuelle. Modifie seulement [élément] pour résoudre [problème]. »

## 4 — Vibe coding d'une seule feature
> Tu es notre assistant Front-End. Nous débutons. Voici CONTEXTE-COMMUN.md, FEATURE-Fxx.md, la maquette et les fichiers actuels utiles. Réalise uniquement Fxx. Respecte les fichiers autorisés, les signatures et les chemins relatifs. HTML/CSS/JS natifs, aucune dépendance ou clé secrète. Ne réécris pas les autres pages ni les fichiers partagés sans notre accord. Si un contrat manque, pose une question avant de coder. Fournis les fichiers complets modifiés, explique en trois phrases, puis donne trois tests manuels. Ne prétends pas avoir exécuté les tests.

## 5 — Debug ciblé
> Fxx échoue sur ce test : [attendu/observé/étapes]. Voici le message de console sans donnée privée et les fichiers utiles. Trouve la cause, corrige au minimum, donne les fichiers modifiés et indique les tests de non-régression. Ne touche pas aux autres features.

## 6 — Relecture avant intégration
> Voici les fichiers modifiés et le contrat partagé. Identifie les ruptures de contrat, les références manquantes, les risques de double attribution de récompense et les problèmes d'accessibilité. Ne propose pas de refonte. Distingue ce que tu as déduit du code de ce qui nécessite un test réel.

## 7 — Reprise après interruption
> Voici le contexte commun actuel, la feature, les fichiers de la dernière version qui fonctionne et le résultat des tests. Reprends uniquement l'étape restante : [préciser]. Ne reproduis pas ce qui est déjà validé.

Si limite atteinte : ne pas multiplier les comptes ni partager des identifiants. Travailler hors ligne sur tests, contenu, design, intégration et prochaines demandes ; reprendre lorsque le service le permet. L'IA peut proposer un code incorrect : les élèves vérifient avec le navigateur.
