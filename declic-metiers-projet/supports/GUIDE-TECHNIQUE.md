# Architecture proposée après validation du besoin

Ce n'est pas une solution obligatoire. Adopter le plus simple qui fonctionne. Le tuteur aide à créer le socle commun et valide les choix avant de distribuer les pages.

```text
jeu/
  index.html              # accueil
  explorer.html           # liste / filtres
  metier.html             # fiche : ?id=...
  mission.html            # activité : ?id=...
  progression.html        # bilan (option, ou intégré à l'accueil)
  css/theme.css           # partagé, un seul responsable
  js/data.js              # catalogue fictif partagé
  js/progression.js       # contrat partagé
  js/explorer.js          # feature indépendante
  js/metier.js
  js/mission.js
  js/bilan.js
  specs/                  # hors publication si notes privées
```

Préférer des pages simples et une base de styles commune. Les pages peuvent être fusionnées si cela réduit l'effort. Pour éviter CORS sur fichier local, utiliser un script `data.js` avec données intégrées plutôt que `fetch()` sur `file://`. Pour les tests de persistance et liens, utiliser le serveur de fichiers statiques déjà prévu (`python -m http.server 8000`) ou GitHub Pages : aucun serveur **applicatif** nécessaire. La persistance sur `file://` varie selon les navigateurs.

## Exemple de contrat, à négocier avant le travail parallèle
- `window.CATALOGUE` : tableau de `{id, universe, title, description, missionId}` ; IDs stables, textes fictifs vérifiés.
- `window.MISSIONS` : tableau de `{id, title, instructions, rewardXp}`.
- `window.progression.get()` → `{xp, completed: [id, ...]}`.
- `window.progression.complete(id)` → `{awarded, xp}` ; vérifie l'ID dans MISSIONS, récompense une seule fois, ne prend pas de score libre venant d'une page.
- `window.progression.reset()` → efface uniquement la clé `declic-metiers-v1` ; jamais `localStorage.clear()`.
- Niveau et badges dérivés de `xp` et `completed` selon les règles validées, pas de compte ni d'identifiant personnel.
- Si le stockage échoue, retour lisible et mode temporaire ; informer que la progression ne sera pas conservée. Ne pas prétendre qu'une sauvegarde locale est sécurisée contre la triche.
- Rendre les textes importés avec `textContent` ; ne pas injecter des données en HTML. Pas de scripts externes issus de la maquette sans validation.

## Intégration à deux postes
1. Créer une version commune v0 (navigation + contrat), testée par les deux, puis sauvegarder une copie locale.
2. Chaque élève travaille dans une copie avec une liste de fichiers réservés. Une seule feature en cours chacun. Le tuteur ou un élève désigné est responsable des fichiers communs.
3. Réintégrer uniquement les fichiers autorisés, sur une copie de la version commune ; tester les liens et le parcours complet. Pas d'écrasement du projet entier par une réponse IA.
4. À chaque intégration acceptée, sauvegarder v1, v2… ou faire un commit Git via le tuteur. Distribuer la nouvelle version aux deux postes avant le prochain sprint. En cas de bug, revenir à la dernière version validée.
5. Publier exclusivement le dossier du jeu, sans notes confidentielles, tokens, logs ni comptes d'élèves ; après validation de l'organisation. Si non autorisé, démo locale.

Ne pas fournir ce contrat comme solution pendant le recueil. Les exemples sont un filet de sécurité, pas une architecture imposée par le métier.
