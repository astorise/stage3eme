# Mission numérique — Volume 9 : missions bonus

14 activités facultatives, indépendantes du planning et des huit volumes précédents. Ouvrir **`index-bonus.html`** directement dans un navigateur moderne, même sans serveur ni Internet. Tous les jeux, données et corrections sont locaux ; aucun compte, installation, CDN, API, cookie ou collecte externe n’est nécessaire. Le carnet exportable ne contient que les identifiants des missions terminées et leur titre. L’avancement est en mémoire dans l’onglet et est perdu à sa fermeture ou au rechargement. Les activités créatives sont auto-évaluées, non notées.

Le briefing facultatif `presentation-bonus.html` utilise Reveal.js 5.2.1 via CDN, comme les volumes précédents. Il nécessite un serveur HTTP pour charger le Markdown et une connexion Internet, sauf installation locale de Reveal.js. Le portail d’activités, lui, fonctionne directement avec `file://`.

`index-bonus-autonome.html` est également fourni : un seul fichier HTML intégrant toutes les ressources des jeux, à utiliser si tu ne veux pas déployer le dossier complet. Il ne contient pas les liens vers les supports Markdown annexes. Une mission interrompue doit être recommencée ; les missions déjà terminées restent comptées tant que la page reste ouverte.

## Fusion sous Windows

```powershell
Copy-Item -Path .\stage-3e-bonus\* -Destination .\stage-3e-lundi -Recurse
cd .\stage-3e-lundi
Start-Process .\index-bonus.html
```

Ou avec `python -m http.server 8000`, puis `http://localhost:8000/index-bonus.html`. Tu peux ajouter un lien `<a href="index-bonus.html">Missions bonus</a>` au sommaire général. Le module n’écrase aucun fichier des volumes précédents. Les activités restent disponibles indépendamment de Reveal.js.

## Contenu

- `slides/32-missions-bonus.md` : briefing facultatif avec notes présentateur.
- `atelier/bonus/FICHES-DEFIS.md` et `CORRECTIONS-DEFIS.md` : version papier et corrigé.
- `atelier/bonus/CARNET-BONUS.md` : carnet individuel.
- `GUIDE-ANIMATEUR-BONUS.md` : consignes de lancement et limites.

Les exercices sont des créations pédagogiques originales. Les illustrations sont des pictogrammes Unicode et des grilles CSS, aucune image externe à récupérer. Aucun exercice ne doit être réalisé sur un système réel de l’entreprise.
