# Vendredi — Game Analytics et amélioration du jeu

Jeu de données fictif pour remplacer les exemples du forum. Ne pas instrumenter réellement les mineurs, ni envoyer d'événements à un service externe. Les chiffres ci-dessous représentent des sessions synthétiques, pas des personnes ni les performances du prototype.

| Segment | Sessions démarrées | Fiche métier consultée | Mission lancée | Mission réussie |
|---|---:|---:|---:|---:|
| Mobile | 600 | 420 | 300 | 60 |
| Ordinateur | 400 | 340 | 300 | 120 |
| Total | 1000 | 760 | 600 | 180 |

Chaque étape est un sous-ensemble de la précédente, dans l'ordre. KPI principal : sessions ayant terminé une mission / sessions démarrées. Global 18 %, mobile 10 %, ordinateur 30 %. Réussite parmi les missions lancées : 30 % global, 20 % mobile et 40 % ordinateur. Ces écarts ne prouvent pas la cause.

Exemples d'événements fictifs : `game.start`, `career.view`, `mission.start`, `mission.complete`, `mission.retry`. Propriétés non identifiantes : `mission_id`, `universe_id`, `variant`. Utiliser le laboratoire existant comme simulateur sans en changer la collecte (locale).

## A/B test
Hypothèse : une consigne illustrée avant la mission peut faciliter sa réussite. Variante A = consigne textuelle, B = consigne illustrée (une seule modification). Simuler 1000 sessions par groupe, A 120 succès et B 180 succès : 12 % et 18 %, +6 points, +50 % relatif. Ce sont des résultats inventés ; pas de décision statistique réelle. Dans le simulateur existant choisir ces probabilités et relancer : résultats variables.

## À remettre
Une observation, une hypothèse, un changement proposé, un KPI, une décision provisoire et une feature pour la roadmap. Le passeport décrit uniquement les activités découvertes et les préférences déclarées, jamais une aptitude ou un diagnostic.
