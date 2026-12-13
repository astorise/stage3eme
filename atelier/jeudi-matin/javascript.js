"use strict";
const secours = [{"nom": "Robotique", "categorie": "Technique"}, {"nom": "Design", "categorie": "Création"}, {"nom": "Programmation", "categorie": "Technique"}, {"nom": "Médiation", "categorie": "Humain"}];
let ateliers = [...secours];
let total = 0;
const $ = id => document.getElementById(id);
function correspond(atelier, categorie) {
  return categorie === "Tous" || atelier.categorie === categorie;
}
function filtrer(ateliers, categorie) {
  const resultats = [];
  for (const atelier of ateliers) {
    if (correspond(atelier, categorie)) resultats.push(atelier);
  }
  return resultats;
}
function afficher() {
  const resultats = filtrer(ateliers, $("filtre").value);
  $("nombre").textContent = `${resultats.length} résultat(s)`;
  $("resultats").replaceChildren();
  for (const atelier of resultats) {
    const carte = document.createElement("article");
    const titre = document.createElement("h3");
    titre.textContent = atelier.nom;
    const categorie = document.createElement("p");
    categorie.className = "tag";
    categorie.textContent = atelier.categorie;
    carte.append(titre, categorie);
    $("resultats").append(carte);
  }
  if (!resultats.length) $("resultats").textContent = "Aucun atelier dans cette catégorie.";
}
function compteur() { $("total").textContent = `${total} clic(s)`; }
$("action").addEventListener("click", () => { total += 1; compteur(); });
$("zero").addEventListener("click", () => { total = 0; compteur(); });
$("filtre").addEventListener("change", afficher);
async function charger(fichier) {
  $("charger").disabled = $("erreur").disabled = true;
  $("reseau").textContent = "Chargement…";
  $("json").textContent = "";
  try {
    const reponse = await fetch(fichier, {cache: "no-store"});
    if (!reponse.ok) throw new Error(`HTTP ${reponse.status}`);
    const donnees = await reponse.json();
    if (!Array.isArray(donnees) || !donnees.every(a => a && typeof a.nom === "string" && typeof a.categorie === "string")) throw new Error("Format inattendu");
    ateliers = donnees;
    $("reseau").textContent = `${reponse.status} · ${ateliers.length} ateliers chargés`;
    $("json").textContent = JSON.stringify(donnees, null, 2);
    afficher();
  } catch (e) {
    $("reseau").textContent = `Chargement impossible (${e.message}). Les données précédentes restent disponibles.`;
  } finally {
    $("charger").disabled = $("erreur").disabled = false;
  }
}
$("charger").addEventListener("click", () => charger("ateliers.json"));
$("erreur").addEventListener("click", () => charger("fichier-volontairement-absent.json"));
afficher(); compteur();
