# Guide animateur — Lundi 14 décembre 2026 après-midi

## Déroulé

| Horaire | Séquence | Support | Action |
|---|---|---|---|
| 13h00–13h30 | Présentation du mini-projet | 04 | Montrer le site de démonstration ; garder le besoin métier secret |
| 13h30–14h15 | Internet | 05 | Démo F12, jeu de rôle DNS/HTTP, quiz 03 |
| 14h15–14h30 | Pause | — | Pause |
| 14h30–15h15 | Agilité | 06 | Simulation de mêlée, tableau de suivi, défi dessin ; 4 min de marge |
| 15h15–15h45 | Métiers | 07 | Associer un besoin aux métiers ; questions du quiz 04 |
| 15h45–16h00 | Journal de stage et bilan | 07 (dernière slide) | Réutiliser le journal du matin |

Les minutages des notes sont indicatifs. Le quiz 04 complet est une réserve : sélectionner 3–4 questions à 15h42 ou le reporter. Même logique pour le quiz 03 si les échanges durent plus longtemps.

## À préparer

- Deux feuilles et crayons, post-it ou cartes pour le jeu de rôle et le mini Kanban.
- Démarrer le serveur HTTP local et ouvrir `atelier/demo.html` dans un onglet distinct.
- Vérifier les logos et la carte (script `preparer-visuels-pm.ps1`). Les schémas originaux restent locaux.
- Configurer les quiz Kahoot sur un compte autorisé, sans demander aux mineurs de créer des comptes ni de renseigner leur identité.
- Préparer le dépôt pédagogique GitHub et autorisations sans publier avant validation.
- Vérifier l’accord de l’équipe pour l’observation de sa mêlée mardi ; aucune information interne à consigner dans le journal.

## Démo HTML / CSS / JS

Ouvrir `atelier/demo.html`. Cliquer sur le bouton : un compteur local augmente. Puis cliquer sur « Lire les données fictives » : JavaScript demande `donnees.json` au serveur HTTP local. Le JSON est un fichier statique, pas une API REST opérationnelle ; il illustre le format et la lecture HTTP sans service externe. Ouvrir F12 → Réseau, recharger puis cliquer de nouveau pour voir les requêtes. Modifier le titre dans l’inspecteur, rafraîchir : le fichier source n’a pas changé.

## Cartes à recopier (jeu Internet)

- Navigateur : « Je cherche example.org ».
- DNS : « Adresse fictive 192.0.2.10 ».
- Navigateur : « GET /index.html ».
- Serveur : « 200 OK — Bonjour ! ».
- Navigateur : « GET /absente ».
- Serveur : « 404 — Ressource introuvable ».

Deux stagiaires : un client, un serveur ; le tuteur joue le DNS. Le navigateur interroge le DNS puis communique avec le serveur, pas via le DNS. Inverser les deux rôles.

## Préparer le mardi, sans dévoiler le scénario

Le tuteur incarne le métier. Les élèves doivent découvrir le problème, les utilisateurs, les contraintes et les critères de réussite. Ne pas imposer de sujet le lundi. Garder une option sans API et une option avec API publique en lecture seule. La maquette Google Stitch se fera mardi, la journée IA mercredi, le prototype jeudi et l’analyse / roadmap vendredi.

## Cadre

Ateliers pédagogiques supervisés, pas de production. Aucun accès aux données internes, aucun secret dans le code client, aucune donnée personnelle publiée. Les outils externes et la publication sont soumis aux règles de la DSI, aux conventions et aux conditions d’âge des services.
