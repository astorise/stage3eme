# Guide animateur — Mardi matin
15 décembre 2026 · Deux stagiaires de 3ᵉ · 09h00–12h00, pause 10h45–11h00.

| Heure | Séquence | Modalité |
|---|---|---|
| 09h00–09h15 | 08 · Point quotidien | 4 slides, fiche observation |
| 09h15–09h30 | Mêlée réelle | Observation avec accord de l’équipe, questions après |
| 09h30–10h15 | 09 · UI et Design System | 10 slides, Studio, laboratoire tokens |
| 10h15–10h45 | 10 · UX | 8 slides, mini-défi papier |
| 10h45–11h00 | Pause | |
| 11h00–12h00 | 11 · Accessibilité | 10 slides, laboratoire A/B, quiz 06 |

## Préparer
- Réserver la mêlée et l’intervention Studio ; utiliser seulement des écrans et composants autorisés, sans données internes ni personnelles.
- Prévoir deux postes, feuilles, crayons, navigateur, éventuellement Narrateur Windows (Win+Ctrl+Entrée, vérifier la configuration et le son). Vérifier que chacun peut choisir de ne pas participer à une démonstration sensorielle.
- Lancer `python -m http.server 8000` et ouvrir `index-mardi-matin.html`. Ouvrir les ateliers en onglets séparés. Les laboratoires sont autonomes sans CDN.
- Préparer Kahoot 05 et 06 à partir des Markdown. Quiz 05 facultatif, à intégrer en remplacement de la synthèse UI/UX ou à réserver à une révision ; quiz 06 peut être raccourci à 5 questions si besoin.
- Vérifier le référentiel RGAA avant la séance (la version 5 était annoncée pour fin 2026 lors de la consultation).

## Correction du laboratoire accessibilité
| Observation attendue en A | Correction en B |
|---|---|
| Faux bouton div uniquement cliquable | Bouton HTML natif dans un formulaire |
| Focus du champ non visible | Contour visible au clavier |
| Texte #aaa sur blanc, ratio 2,32:1 | Texte foncé sur fond clair |
| Image informative sans alt | Alternative reprenant l’atelier et le créneau |
| Champ sans libellé et consigne peu lisible | Label visible, aide reliée au champ |
| État indiqué uniquement par couleur, sans annonce | Message textuel annoncé via role=status et erreur signalée |

Le zoom est à observer sur les deux versions ; aucun défaut de zoom n’est volontairement introduit. A ne contient pas de piège clavier. B ne constitue pas un audit RGAA et n’est pas déclarée conforme. En cas de problème avec le lecteur d’écran, utiliser l’arbre d’accessibilité du navigateur. Tester avant la séance ; ne pas demander d’informations personnelles.

## Transition vers l’après-midi
Conserver le sujet du mini-projet secret. Les élèves doivent repartir avec trois principes UI, une question ouverte de recueil du besoin et trois contrôles d’accessibilité. Ces éléments serviront à la conception avec Google Stitch. Le journal de stage de fin de journée reste prévu l’après-midi.
