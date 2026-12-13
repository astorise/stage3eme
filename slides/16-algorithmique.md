<!-- .slide: class="cover" -->
<div class="eyebrow">MISSION NUMÉRIQUE · JEUDI 17 DÉCEMBRE · SÉQUENCE 16</div>

# Penser avant de coder

## Algorithmique

Des instructions claires pour résoudre un problème.

Note: 09h15 · 3 min. Après le point quotidien 09h00–09h15, rappeler la maquette de mardi et le besoin d’interactivité.

---

## Le robot humain

Donne des instructions à ton binôme pour dessiner un carré.

- Une instruction à la fois.
- Pas d’interprétation implicite.
- Corriger si le résultat ne correspond pas.

Note: 6 min. Papier et crayon. Un élève donne les consignes, l’autre les suit littéralement ; inverser. Pas de déplacement physique nécessaire.

---

## Entrée → traitement → sortie

<figure><img src="assets/jeudi-algorithme.svg" alt="Entrée : liste et catégorie ; traitement : sélection ; sortie : résultats."></figure>

Note: 4 min. Utiliser les véritables données fictives de leur projet si elles existent. Un algorithme peut être exécuté à la main.

---

## Une variable, une information

<div class="tiles three"><div><h3>Texte</h3>« Robotique »</div><div><h3>Nombre</h3>4 ateliers</div><div><h3>Booléen</h3>Disponible : vrai ou faux</div></div>

Une liste regroupe plusieurs éléments.

Note: 4 min. Demander des exemples tirés du prototype. Une variable est un nom associé à une valeur ; sa valeur peut évoluer selon la déclaration.

---

## Les conditions : prendre une décision

<figure><img src="assets/jeudi-condition.svg" alt="Lire un atelier ; si sa catégorie correspond, garder ; sinon ignorer."></figure>

Note: 5 min. Faire exécuter la condition à la main avec des cartes. Ajouter le cas Tous, qui accepte chaque catégorie.

---

## Les boucles : répéter sans se répéter

```text
POUR CHAQUE atelier de la liste
    SI la catégorie correspond
        ajouter atelier aux résultats
    FIN SI
FIN POUR
```

Combien de fois examine-t-on une liste de quatre ateliers ?

Note: 5 min. Réponse : quatre. Montrer liste vide et absence de résultat. Ce pseudo-code n’est pas encore du JavaScript.

---

## Une fonction : réutiliser une règle

```text
fonction filtrer(liste, categorie)
    résultats = liste vide
    pour chaque atelier dans liste
        si categorie = Tous ou atelier.categorie = categorie
            ajouter atelier aux résultats
    retourner résultats
```

Note: 4 min. Les paramètres sont les entrées, la valeur retournée est le résultat. Insister sur le OU.

---

## Atelier : exécuter l’algorithme

[Ouvrir le laboratoire pas à pas](atelier/jeudi-matin/algorithme.html)

Prévoir le résultat, avancer instruction par instruction, puis essayer une catégorie sans résultat.

Note: 9 min. Les stagiaires utilisent la fiche ALGORITHME. Alterner pilote et observateur. Cas Tous = 4, Technique = 2, Sport = 0.

---

## Tester avant de coder

<div class="tiles three"><div><h3>Cas normal</h3>Technique → 2</div><div><h3>Cas général</h3>Tous → 4</div><div><h3>Cas limite</h3>Sport → 0</div></div>

Le résultat attendu doit être défini avant le test.

Note: 5 min. Faire justifier les résultats. Total 45 min. Passer à JavaScript à 10h00.
