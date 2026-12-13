<!-- .slide: class="cover" -->
<div class="eyebrow">MISSION NUMÉRIQUE · JEUDI 17 DÉCEMBRE · SÉQUENCE 21</div>

# Une maquette qui prend vie

## Développement assisté par IA

HTML + CSS + JavaScript

**Une seule fonctionnalité à la fois.**

Note: 13h15 · 3 min. La séquence inclut 50 minutes de travail et une marge de 5 minutes. Les outils IA doivent être autorisés et adaptés aux mineurs ; le tuteur pilote si nécessaire.

---

## Protéger notre point de départ

1. Copier les fichiers de mardi dans un dossier de travail.
2. Ouvrir le site avec un serveur HTTP local.
3. Vérifier la page avant toute modification.
4. Sauvegarder la version initiale.

Note: 4 min. Utiliser VS Code et python -m http.server 8000 dans le dossier du prototype. Pas de production ni de secret. Si Git est disponible, créer un commit initial dans le dépôt pédagogique.

---

## Un bon prompt de développement

> À partir de ce HTML fictif, ajoute un filtre par catégorie en JavaScript Vanilla. Garde le design actuel, le clavier et les libellés accessibles. Aucun backend, aucun secret. Explique les modifications et propose trois tests.

Note: 4 min. Le prompt doit reprendre le besoin réel et les identifiants présents dans la maquette. Ne pas envoyer de données internes, noms ou captures de systèmes internes. Le tuteur contrôle l’outil.

---

## L’IA propose, nous décidons

<figure><img src="assets/jeudi-pm-ia.svg" alt="Boucle : demander une petite modification, lire et comprendre, tester, corriger ou accepter."></figure>

Note: 3 min. Faire expliquer la condition, le DOM et l’événement. Refuser les dépendances inutiles, vérifier les chemins relatifs.

---

## Relier un bouton à une action

```js
const filtre = document.querySelector("#categorie");
filtre.addEventListener("change", () => {
  afficherAteliers(filtre.value);
});
```

Le HTML doit contenir le champ `categorie` ; la fonction doit exister.

Note: 3 min. Exemple fragmentaire, version complète dans le projet de secours. Montrer comment inspecter le DOM.

---

## Lire des données sans backend

```js
const reponse = await fetch("./ateliers.json");
if (!reponse.ok) throw new Error("Lecture impossible");
const ateliers = await reponse.json();
```

À placer dans une fonction `async` avec gestion d’erreur.

Note: 3 min. Un fichier JSON est suffisant. API externe facultative : lecture seule, sans clé, CORS et droits vérifiés. Ne pas confondre fichier statique et API dynamique.

---

## Mission : réaliser votre V1

<div class="tiles two"><div><b>Étape 1</b>Rendre une action interactive.</div><div><b>Étape 2</b>Afficher ou filtrer des données fictives.</div><div><b>Étape 3</b>Gérer le cas vide et les erreurs.</div><div><b>Étape 4</b>Relire et tester chaque changement.</div></div>

[Prototype de secours](atelier/jeudi-apres-midi/prototype/index.html) · [Fiche de réalisation](atelier/jeudi-apres-midi/FICHE-REALISATION.md)

Note: 50 min. Laisser cette diapo affichée. Alterner pilote/copilote. À mi-parcours, garder ce qui fonctionne et réduire le périmètre si besoin. Le prototype de secours est un exemple, pas une solution obligatoire.

---

## Point de passage avant les tests

- Le parcours principal fonctionne-t-il ?
- Les données sont-elles fictives ?
- Pouvez-vous expliquer une modification ?
- Avez-vous sauvegardé le code ?

Note: 5 min. 14h25–14h30. Si le projet est bloqué, basculer sur une version minimale ou le secours. Pause 14h30–14h45. Total 75 min.
