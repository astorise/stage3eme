# Guide animateur — jeudi 17 décembre 2026, matin
Deux stagiaires de 3ᵉ · 09h00–12h00 · pause 10h45–11h00.

| Heure | Séquence | Animation |
|---|---|---|
| 09h00–09h15 | Point quotidien | 5 min retour IA du mercredi, 5 min état de la maquette, 5 min objectif de la journée |
| 09h15–10h00 | 16 Algorithmique | Robot humain, pseudo-code, filtre pas à pas |
| 10h00–10h45 | 17 JavaScript | Console supervisée, DOM, événement, Fetch et mini-laboratoire |
| 10h45–11h00 | Pause | |
| 11h00–11h30 | 18 Cybersécurité | Cartes de situations fictives, règles de publication |
| 11h30–12h00 | 19 Infrastructure | Serveurs, Cloud, VM/conteneurs, Git et déploiement |

Les minutages sont dans les notes Reveal.js (S). Les quiz 09 et 10 sont optionnels : sélectionner 4 à 5 questions par quiz en remplacement d'une partie de l'atelier correspondant, ou les garder pour un autre créneau. Ne pas surcharger la matinée.

## Préparation
- Récupérer et vérifier les visuels ; lancer le serveur HTTP local depuis la racine du kit.
- Ouvrir le prototype de mardi et le laboratoire de secours. Préparer papier/crayon. Pour la démo réseau, F12 sur le laboratoire local, pas sur un site interne.
- Garder une copie de la maquette. Aucun accès aux systèmes de production, aucun vrai identifiant, aucune donnée personnelle, aucune opération de sécurité sur des tiers.
- Si des outils IA sont utilisés, respecter les conditions d'âge, les règles de la DSI et garder le tuteur aux commandes si nécessaire.

## Corrections rapides
- Algorithmique : Technique = 2, Tous = 4, Sport = 0. Une liste vide ne déclenche aucune itération. Un résultat vide doit être expliqué.
- JavaScript : chaque clic ajoute 1 ; modifier temporairement en +2 permet de voir le changement. Les filtres doivent donner 2/4/0. Le fichier JSON renvoie 200 sur le serveur local ; le fichier absent renvoie normalement 404 et conserve les données précédentes.
- Cyber : quatre situations avec réponses repliables. Faire argumenter les stagiaires avant de révéler le texte. Ne jamais demander leur véritable mot de passe.
- Infrastructure : schémas génériques, pas d'organigramme ni de topologie France Travail. GitHub Pages est une solution d'hébergement statique ; aucun backend nécessaire.

## Passage à l’après-midi
Chaque élève propose une interaction prioritaire avec entrée, traitement, sortie, cas normal, cas limite. Retenir une fonctionnalité réaliste, puis établir une version locale stable. La publication éventuelle sera réalisée sous contrôle du tuteur, après revue et accord de la DSI. Sans accord, démonstration locale uniquement.
