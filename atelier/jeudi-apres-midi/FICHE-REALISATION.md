# Fiche stagiaire — Construire la V1
**Durée : 75 min dont 50 min de réalisation autonome encadrée.**

Utilise en priorité la maquette de mardi. Le prototype Déclic métiers n’est qu’une solution de secours.

## Notre mini-backlog
| Fonctionnalité | Critère de réussite | Priorité | État |
|---|---|---|---|
| | | Essentiel | À faire |
| | | Utile | À faire |
| | | Plus tard | À faire |

## Étapes
1. Sauvegarder le code de départ dans un dossier de travail. Lancer `python -m http.server 8000` dans ce dossier puis ouvrir `http://localhost:8000`.
2. Repérer le HTML et les sélecteurs existants. Choisir une seule action utilisateur à implémenter.
3. Écrire un prompt précis ou coder directement. Faire valider les outils IA par le tuteur ; aucune donnée réelle ou interne, aucun identifiant partagé.
4. Lire le code proposé avant de l’intégrer. Expliquer une condition, une fonction ou un événement.
5. Tester chaque changement. Si le besoin implique des données, commencer par un JSON fictif local. Une API publique en lecture seule n’est qu’un bonus après accord du tuteur (CORS, absence de clé, droits d’usage).
6. Échanger pilote/copilote toutes les 15–20 min. À 14h25, figer une version stable.

## Exemple de prompt à adapter
> Notre site statique permet à [utilisateur fictif] de [objectif]. À partir du HTML ci-dessous, ajoute [une fonctionnalité] en JavaScript Vanilla. Conserve les styles et les libellés accessibles, ne crée aucun backend et n’utilise aucun secret. Explique les modifications et propose trois tests (normal, cas vide, erreur).

## Résultat
- Notre fonctionnalité : …
- Ce que nous avons compris dans le code : …
- Ce qui reste à faire : …
