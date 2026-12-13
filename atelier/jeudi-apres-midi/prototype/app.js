"use strict";
const filtre = document.querySelector("#categorie");
const cartes = document.querySelector("#cartes");
const statut = document.querySelector("#status");
const reset = document.querySelector("#reset");
const retry = document.querySelector("#retry");
let ateliers = [];

// Une fonction réutilisable pour créer un élément sans injecter de HTML.
function element(balise, texte, classe) {
  const node = document.createElement(balise);
  node.textContent = texte;
  if (classe) node.className = classe;
  return node;
}
function afficherAteliers(categorie) {
  const resultats = ateliers.filter(a => categorie === "Tous" || a.categorie === categorie);
  cartes.replaceChildren();
  for (const a of resultats) {
    const carte = element("article", "", "card");
    const details = document.createElement("details");
    details.append(element("summary", `En savoir plus : ${a.nom}`), element("p", a.details));
    carte.append(element("span", a.categorie, "tag"), element("h3", a.nom),
      element("p", a.description), element("p", `${a.horaire} · ${a.salle}`, "meta"), details);
    cartes.append(carte);
  }
  statut.textContent = resultats.length === 0 ? "Aucun atelier dans cette catégorie. Essaie un autre filtre." : `${resultats.length} atelier${resultats.length > 1 ? "s" : ""} disponible${resultats.length > 1 ? "s" : ""}.`;
}
async function chargerAteliers() {
  filtre.disabled = true;
  reset.disabled = true;
  retry.hidden = true;
  statut.textContent = "Chargement des ateliers…";
  cartes.replaceChildren();
  try {
    const reponse = await fetch("./ateliers.json");
    if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
    const donnees = await reponse.json();
    const champs = ["nom", "categorie", "horaire", "salle", "description", "details"];
    if (!Array.isArray(donnees) || !donnees.every(a => a && champs.every(c => typeof a[c] === "string"))) {
      throw new Error("Format inattendu");
    }
    ateliers = donnees;
    filtre.disabled = false;
    reset.disabled = false;
    afficherAteliers(filtre.value);
  } catch (erreur) {
    console.error("Chargement impossible", erreur);
    statut.textContent = "Impossible de charger les ateliers. Vérifie le serveur local puis réessaie.";
    retry.hidden = false;
  }
}
filtre.addEventListener("change", () => afficherAteliers(filtre.value));
reset.addEventListener("click", () => { filtre.value = "Tous"; afficherAteliers(filtre.value); filtre.focus(); });
retry.addEventListener("click", chargerAteliers);
chargerAteliers();
