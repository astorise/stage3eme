<!-- .slide: class="cover" -->
<div class="eyebrow">MISSION NUMÉRIQUE · JEUDI 17 DÉCEMBRE · SÉQUENCE 23</div>

# Votre première mise en ligne

## Déploiement sur GitHub Pages

Une version locale devient un site consultable via une URL.

Note: 15h15 · 2 min. Préparer un dépôt pédagogique dédié avant l’atelier ; ne pas publier les supports, les fiches réponses ou un dépôt interne.

---

## Du fichier à l’URL

<figure><img src="assets/jeudi-pm-deploiement.svg" alt="Dossier de fichiers statiques, dépôt GitHub, GitHub Pages, navigateur public."></figure>

Note: 3 min. Git conserve des versions ; GitHub héberge le dépôt ; Pages sert le site. Une page publique peut être accessible à tous même si le dépôt est privé selon la configuration.

---

## Préparer les fichiers

```text
index.html
style.css
app.js
ateliers.json
.nojekyll
```

Utiliser des chemins relatifs : `./style.css`, `./ateliers.json`.

Note: 3 min. Vérifier la casse des fichiers. Le fichier .nojekyll désactive Jekyll pour ce projet statique. Copier uniquement les fichiers du prototype, jamais les fiches, les réponses ou les secrets.

---

## Publier avec le tuteur

1. Copier les fichiers dans le dépôt pédagogique.
2. Enregistrer et pousser les changements.
3. Settings → Pages → Deploy from a branch.
4. Sélectionner la branche et le dossier (root).
5. Enregistrer puis vérifier l’URL affichée.

Note: 12 min. Tuteur seul pour la gestion de compte et les actions sensibles. Dépôt et branche préparés à l’avance. Les élèves observent les opérations et expliquent ce qui se passe. Le déploiement peut prendre plus de temps que prévu ; conserver le local.

---

## Vérifier après publication

- Ouvrir l’URL dans une nouvelle fenêtre.
- Tester le parcours principal et les données.
- Vérifier les erreurs réseau et la navigation clavier.
- Noter l’URL et la version du commit.

Note: 10 min. 15h35–15h45. Si Pages est indisponible ou non autorisé, démontrer localement sans prétendre avoir publié. Total publication 30 min.

---

## Journal de stage : notre V1

- Qu’avons-nous ajouté à la maquette ?
- Quel bug avons-nous rencontré ?
- Qu’avons-nous appris sur la qualité ?
- Quelle amélioration voudrions-nous mesurer demain ?

Note: 15h45–16h00 · 15 min. Préparer une version stable pour vendredi et un petit backlog. Noter l’état réel de publication. Pas de collecte d’audience réelle : vendredi utilisera des données fictives.
