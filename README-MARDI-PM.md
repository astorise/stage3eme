# Mission numérique — Volume 4, mardi après-midi
27 diapositives Markdown Reveal.js, 4 séquences, 16 questions Kahoot, 5 SVG originaux, 2 ateliers Web locaux et 4 fiches stagiaires.

## Lancer / fusionner
Copier uniquement le **contenu du dossier `stage-3e-mardi-apres-midi`** dans le répertoire principal des volumes précédents. Les noms de fichiers sont distincts. La fiche `ANIMATEUR-PRIVE-MARDI-PM.md` reste hors du répertoire Web et ne doit pas être publiée.

```powershell
Copy-Item -Path .\stage-3e-mardi-apres-midi\* -Destination .\stage-3e-lundi -Recurse
cd .\stage-3e-lundi
# Facultatif et uniquement si autorisé : récupérer les visuels Google
.\preparer-visuels-mardi-pm.ps1
python -m http.server 8000
```

Ouvrir `http://localhost:8000/index-mardi-apres-midi.html`. `S` ouvre les notes, `F` le plein écran, `Échap` la vue d’ensemble. Utiliser un serveur HTTP, pas `file://`, pour les Markdown Reveal.js. Le lecteur utilise Reveal.js 5.2.1 via jsDelivr comme les autres volumes. Pour le mode hors connexion, récupérer la distribution de cette version sur un réseau autorisé, copier les ressources `dist/` et `plugin/` sous `vendor/reveal/`, puis remplacer le préfixe CDN dans `presentation-mardi-apres-midi.html` par `vendor/reveal/`. Les ateliers fonctionnent sans CDN.

## Séquences
| ID | Fichier |
|---|---|
| 12 | `slides/12-recueil-besoin.md` |
| 13 | `slides/13-google-stitch.md` |
| 14 | `slides/14-restitution-maquettes.md` |
| 15 | `slides/15-html-css.md` |

Pour le lecteur commun, ajouter ces quatre entrées à l’objet `decks`, conserver `data-separator` et `data-separator-notes`. Les images et liens sont relatifs à la racine du site.

## Confidentialité et droits
Ne pas publier le scénario privé, les notes personnelles, les productions contenant des informations internes ou les questionnaires avec réponses si tu veux les garder réservés aux animateurs. Les deux images Google facultatives sont soumises aux droits de leur titulaire ; supprimer les balises correspondantes avant diffusion publique si aucun droit n’a été établi. Ne pas créer de compte Stitch pour les stagiaires. Le laboratoire est un exemple indépendant, pas du code généré par Stitch. Aucun service externe ne lui est nécessaire.

Le code téléchargé depuis le laboratoire conserve une politique CSP restrictive adaptée à cet exercice HTML/CSS, sans scripts ni ressources distantes. Pour le projet JavaScript de jeudi, utiliser les sources du prototype revues par le tuteur, et non ce fichier de laboratoire comme environnement de production.
