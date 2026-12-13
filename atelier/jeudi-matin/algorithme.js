"use strict";
const ateliers = [{"nom": "Robotique", "categorie": "Technique"}, {"nom": "Design", "categorie": "Création"}, {"nom": "Programmation", "categorie": "Technique"}, {"nom": "Médiation", "categorie": "Humain"}];
const $ = id => document.getElementById(id);
let i = 0, resultats = [], trace = [];
function remplir(liste, elements) {
  liste.replaceChildren();
  for (const a of elements) {
    const li = document.createElement("li");
    li.textContent = `${a.nom} — ${a.categorie}`;
    liste.append(li);
  }
}
function afficher() {
  remplir($("entree"), ateliers); remplir($("sortie"), resultats);
  $("etat").textContent = `${i} / ${ateliers.length} examinés · ${resultats.length} retenus`;
  $("trace").textContent = trace.join("\n") || "En attente de la première étape.";
  $("suivant").disabled = i === ateliers.length;
}
function reset() {
  i = 0; resultats = []; trace = [];
  $("decision").textContent = "Prêt : choisissez une catégorie, puis avancez.";
  afficher();
}
$("suivant").addEventListener("click", () => {
  if (i >= ateliers.length) return;
  const a = ateliers[i++], c = $("categorie").value;
  const ok = c === "Tous" || a.categorie === c;
  if (ok) resultats.push(a);
  const decision = `${a.nom} : ${ok ? "garder" : "ignorer"}`;
  trace.push(decision);
  $("decision").textContent = decision + (i === ateliers.length ? " · Fin de la boucle." : "");
  afficher();
});
$("reset").addEventListener("click", reset);
$("categorie").addEventListener("change", reset);
reset();
