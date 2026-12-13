<!-- .slide: class="cover" -->
<div class="eyebrow">MISSION NUMÉRIQUE · JEUDI 17 DÉCEMBRE · SÉQUENCE 17</div>

# Donner vie à une page

## JavaScript

<div class="split"><div>HTML structure.<br>CSS présente.<br>JavaScript fait réagir.</div><figure><img src="assets/jeudi-js-logo.svg" data-remote="https://upload.wikimedia.org/wikipedia/commons/9/99/Unofficial_JavaScript_logo_2.svg" alt="Logo communautaire JavaScript, lettres JS sur fond jaune"><figcaption>Chris Williams · MIT · logo non officiel</figcaption></figure></div>

Note: 10h00 · 3 min. Ouvrir la maquette de mardi. JavaScript et Java sont des langages distincts.

---

## Variables et types

```js
const titre = "Robotique";
let nombre = 0;
const disponible = true;

nombre = nombre + 1;
```

`const` : pas de réaffectation. `let` : réaffectation possible.

Note: 4 min. Console du navigateur sur la page locale uniquement. Expliquer chaîne, nombre et booléen.

---

## Tableaux et objets

```js
const ateliers = [
  { nom: "Robotique", categorie: "Technique" },
  { nom: "Design", categorie: "Création" }
];

console.log(ateliers[0].nom);
```

Le premier élément d’un tableau a l’indice 0.

Note: 4 min. Faire prédire Robotique. Montrer la différence entre un tableau et un objet.

---

## De la condition à la fonction

```js
function correspond(atelier, categorie) {
  return categorie === "Tous" ||
         atelier.categorie === categorie;
}
```

`===` compare ; `||` signifie OU.

Note: 4 min. Faire jouer la fonction oralement. Ne pas confondre = et ===.

---

## Parcourir et filtrer

```js
function filtrer(ateliers, categorie) {
  const resultats = [];
  for (const atelier of ateliers) {
    if (correspond(atelier, categorie)) {
      resultats.push(atelier);
    }
  }
  return resultats;
}
```

Note: 5 min. Relier chaque ligne au pseudo-code. correspond est définie sur la diapo précédente. Tester Tous, Technique et Sport.

---

## DOM : modifier la page

<figure><img src="assets/jeudi-dom.svg" alt="Un événement déclenche une fonction JavaScript qui met à jour le DOM."></figure>

Note: 4 min. DOM = représentation structurée de la page. Montrer les éléments dans F12. Utiliser textContent pour afficher du texte.

---

## Réagir à un événement

```html
<button id="action">Ajouter un clic</button>
<p id="total">0</p>
```
```js
let total = 0;
document.querySelector("#action")
  .addEventListener("click", () => {
    total += 1;
    document.querySelector("#total").textContent = total;
  });
```

Note: 4 min. Montrer dans le laboratoire. Placer le script après le HTML ou utiliser defer. Le bouton natif fonctionne au clavier.

---

## Récupérer des données : Fetch

<figure><img src="assets/jeudi-fetch.svg" alt="Navigateur : GET vers un fichier JSON ; le script contrôle la réponse et la lit."></figure>

Note: 4 min. Un fichier JSON local n’est pas une API dynamique mais permet de reproduire le mécanisme HTTP. Mentionner CORS si API externe ; aucune clé dans le navigateur.

---

## Lire une réponse et gérer les erreurs

```js
async function charger() {
  const reponse = await fetch("ateliers.json");
  if (!reponse.ok) throw new Error("Échec HTTP");
  return await reponse.json();
}
```

Le code appelant doit prévoir un message en cas d’échec.

Note: 4 min. Expliquer await et JSON sans entrer dans les promesses. Le laboratoire montre try/catch et les états de chargement.

---

## Atelier : filtrer une liste

[Ouvrir le laboratoire JavaScript](atelier/jeudi-matin/javascript.html)

- Tester le compteur et les filtres.
- Charger les données fictives.
- Simuler une erreur HTTP.
- Modifier une règle dans le fichier JS avec le tuteur.

Note: 7 min. Fiche JavaScript ; tester le filtre Sport et le mode erreur. La modification approfondie est réservée à l’après-midi.

---

## Ce qu’il faudra retenir

Écrire une règle → la tester → l’associer à un événement → afficher le résultat.

**L’IA propose du code ; l’équipe reste responsable de sa vérification.**

Note: 2 min. Total 45 min. Pause 10h45–11h00. Quiz 09 possible en substitution d’une partie de l’atelier ou en fin de journée.
