# Guide animateur — Vendredi 18 décembre, matin
Objectif : comprendre l’amélioration continue par la donnée, sans instrumentation réelle. Les 3 ateliers sont indépendants du prototype et utilisent Déclic métiers comme exemple ; adapter le vocabulaire au sujet réellement choisi par les stagiaires.

| Horaire | Séquence | Résultat |
|---|---|---|
| 09h00–09h15 | Point quotidien | Bilan de la V1, question métier |
| 09h15–10h00 | Mesure d’audience (24) | Mini-plan de marquage |
| 10h00–10h45 | KPI et parcours (25) | Calculs, observation et hypothèse |
| 10h45–11h00 | Pause | |
| 11h00–11h30 | A/B Testing (26) | Compréhension du protocole |
| 11h30–12h00 | Expérimentation (27) | Fiche A/B et idées pour la roadmap |

## Préparation
Ouvrir les trois ateliers localement, la V1 réelle du jeudi et les fiches. Si autorisé, montrer une instance de démonstration Piano Analytics avec données fictives uniquement ; ne pas exposer les rapports internes. Le journal de marquage est un mock en mémoire, sans SDK. Aucun traceur à installer sur le site des stagiaires. Les quiz sont facultatifs : remplacer quelques minutes de discussion, pas l’atelier.

## Corrections rapides
- Marquage : 1 affichage + 1 sélection de filtre + 2 ouvertures = 4 événements, pas 4 visiteurs. Un filtre Sport produit un événement et zéro résultat.
- Tunnel : total 1000 → 600 → 180, 18 % de conversion ; abandon après filtre 70 %. Mobile 600 → 300 → 60, 10 %, abandon après filtre 80 %. Ordinateur 400 → 300 → 120, 30 %, abandon après filtre 60 %.
- L’écart mobile/ordinateur est une observation. Faire formuler une hypothèse (ergonomie, contexte, etc.), puis une manière de vérifier.
- Exemple A/B : +6 points, +50 % en relatif ; même taille de groupe, +60 conversions observées. Aucune conclusion statistique calculée par le simulateur. À 20 visites les taux fluctuent souvent davantage qu’à 1000 ; une réalisation particulière peut contredire cette tendance.
- Ne pas présenter les données synthétiques comme des résultats de la vraie V1. La proposition de roadmap doit rester une hypothèse à vérifier.

## Fin de matinée
Récupérer une observation, une hypothèse, un KPI, une modification proposée, un garde-fou et une vérification pour le vendredi après-midi. Faire échanger les deux stagiaires. Si l’accès au CDN est bloqué, utiliser les Markdown directement et les ateliers locaux.

    