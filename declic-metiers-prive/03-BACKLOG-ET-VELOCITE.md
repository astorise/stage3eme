# Backlog indicatif — à négocier après le recueil

Le découpage est une proposition technique pour le tuteur, pas une liste à imposer aux élèves. Une feature est testable indépendamment ; une page peut en porter plusieurs. Les points 1/2/3 mesurent la complexité relative (pas le temps ni le quota). Chaque lot de 5 doit être découpé.

| ID | Feature | Page / fichiers | Dépendance | Pts | Priorité | Critère minimal |
|---|---|---|---|---:|---|---|---|
| F00 | Socle commun, navigation, données, contrat | index, theme, data, progression (contrat) | — | 3 | Must | Liens et contrat commun validés ; pas de page vide non signalée |
| F01 | Catalogue + fiches simples (une page si besoin) | explorer/metier, JS dédiés | F00 | 2 | Must | 4 fiches / 2 univers accessibles, données fictives vérifiées |
| F02 | Mini-jeu réutilisable et feedback pédagogique | mission, mission.js | F00 | 3 | Must | Un jeu fonctionnel, réussite et échec, lien avec métier |
| F03 | Récompense et progression visible | progression.js + affichage | F00, F02 | 2 | Must | Récompense unique après réussite, affichage correct, reset |
| F04 | Recherche / filtre | explorer.js | F01 | 1 | Should | Filtre et cas vide, reset |
| F05 | Sauvegarde locale | progression.js | F03 | 2 | Should | Recharge sur même origine conserve état ; indisponibilité gérée |
| F06 | Avatar / badges | index ou progression | F03 | 2 | Should | Choix avatar et badge si règle atteinte |
| F07 | Second jeu | mission.js ou module dédié | F02, F03 | 3 | Should | Deuxième mécanique fonctionnelle |
| F08 | Carte des univers | index/explorer | F01 | 2 | Could | Navigation alternative clavier accessible |
| F09 | Passeport | progression | F03 | 2 | Could | Liste des métiers explorés, pas de profilage |
| F10 | 4 univers / 8–12 fiches | data.js | F01 | 1 | Should | Contenu supplémentaire relu |

F00 : ne pas coder un moteur complet avant la première expérience. Créer un socle minuscule, puis un parcours vertical. A : F01, B : F02 après contrat commun ; F03 attribuée à un seul responsable des fichiers communs. Si temps faible, réduire la richesse du catalogue, réutiliser un seul mini-jeu sur plusieurs métiers, ou fusionner les écrans. Ne pas sacrifier l'accessibilité ni la validation.

## Mesure de vélocité
- Avant sprint : estimer ensemble 1 (simple), 2 (plusieurs états), 3 (interaction et cas limites). Geler les estimations dès engagement ; réestimer les nouvelles tâches seulement.
- Sprint : 1 feature active par personne, une colonne Bloqué pour quota / technique / dépendance ; points non acquis tant que non intégrée et acceptée.
- Fin de sprint : inscrire les points des seules features passées à Terminé, sans double comptage. Pas de crédit partiel ; noter l'effort déjà fourni dans la fiche. Vélocité = somme des points terminés par sprint (équipe). Comparer seulement des durées et conditions similaires ; deux observations ne donnent pas une prévision fiable.
- Mesurer séparément le temps disponible, les minutes bloquées par quota et les demandes IA envoyées. Les compteurs de prompts ne révèlent pas les limites réelles : aucun quota chiffré garanti. Ne pas confondre vitesse de génération et capacité de livraison.

### Exemple fictif
Sprint 1 : objectif 5 pts, livré F01 (2) et F04 (1), soit 3 pts ; F02 bloquée (3) non comptée. Sprint 2 de même durée : F02 (3) intégrée + F03 (2), soit 5 pts. Moyenne observée 4 pts/sprint, **à titre indicatif**. F02 n'est comptée que dans le sprint 2. Si 8 minutes de quota bloqué, noter ce fait séparément ; le temps de travail hors ligne n'est pas forcément perdu.

Après chaque sprint : « Que pensions-nous livrer ? Qu'avons-nous vraiment livré ? Pourquoi l'écart ? Que faire maintenant ? » Pas de compétition de vélocité entre les deux stagiaires.
