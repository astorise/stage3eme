<!-- .slide: class="cover" -->
<div class="eyebrow">MISSION NUMÉRIQUE · MARDI 15 DÉCEMBRE · SÉQUENCE 11</div>

# Un numérique pour tous

## Sensibilisation à l’accessibilité numérique

<div class="split"><div>**Le même service doit être utilisable par des personnes aux besoins différents.**</div><figure><img src="assets/mardi-accessibilite-onu.svg" data-remote="https://upload.wikimedia.org/wikipedia/commons/d/dc/Accessibility_logo.svg" alt="Symbole général de l’accessibilité des Nations unies"><figcaption>ONU / vectorisation Pablo Busatto · CC BY-SA 4.0</figcaption></figure></div>

Note: 11h00 · 3 min. Demander à quoi sert l’accessibilité. Le symbole n’est pas un label de conformité. À défaut d’image, le message textuel reste disponible.

---

## Des situations très différentes

<div class="tiles two"><div><h3>Voir</h3>Cécité, basse vision, difficulté à distinguer certaines couleurs.</div><div><h3>Entendre</h3>Surdité, environnement bruyant.</div><div><h3>Interagir</h3>Mobilité réduite, main immobilisée.</div><div><h3>Comprendre</h3>Difficultés cognitives, langue ou consignes complexes.</div></div>

Note: 4 min. Une situation peut être durable, temporaire ou liée au contexte. Éviter de prétendre simuler le vécu du handicap ; on observe les barrières créées par les interfaces.

---

## Quatre grands principes

<div class="tiles two"><div><h3>Perceptible</h3>L’information peut être perçue.</div><div><h3>Utilisable</h3>On peut agir et naviguer.</div><div><h3>Compréhensible</h3>Les contenus et actions sont clairs.</div><div><h3>Robuste</h3>Le contenu fonctionne avec les technologies d’assistance.</div></div>

<small>WCAG · W3C / WAI</small>

Note: 4 min. Donner un exemple par principe. En France, le RGAA est un référentiel de vérification des services numériques concernés ; ce stage n’est pas une formation d’auditeur.

---

## Défi 1 : sans souris

<figure><img src="assets/mardi-clavier.svg" alt="Touches Tab, Maj Tab, Entrée et Espace, avec un contour visible autour du bouton actif"></figure>

Peut-on atteindre, identifier et activer chaque commande ?

Note: 4 min. Démontrer Tab, Maj+Tab et Entrée ou Espace selon le contrôle. Le focus est un repère, pas un décor. Aucun piège clavier dans notre labo.

---

## Défi 2 : des contrastes suffisants

<figure><img src="assets/mardi-contrastes.svg" alt="Texte gris clair sur blanc : 2,32 pour 1 ; texte bleu foncé sur blanc : 14,40 pour 1. Seuil de 4,5 pour 1 pour le texte courant au niveau AA."><figcaption>Ratios calculés pour les couleurs affichées ; WCAG AA, texte courant.</figcaption></figure>

La couleur seule ne doit pas transmettre une information.

Note: 4 min. Préciser 4,5:1 pour texte courant, 3:1 pour grand texte au sens WCAG. Montrer une erreur rouge accompagnée de texte ; utiliser un outil de contraste plutôt qu’un jugement visuel.

---

## Défi 3 : écouter une page

<div class="tiles two"><div><h3>Image informative</h3>Une alternative décrit son information utile.</div><div><h3>Image décorative</h3>Une alternative vide évite du bruit inutile.</div></div>

Un bouton doit avoir un nom compréhensible.

Note: 4 min. Montrer un lecteur d’écran sur une page locale. Sous Windows, Narrateur : Win+Ctrl+Entrée pour lancer/arrêter si autorisé. Les élèves écoutent les noms, titres et contrôles. Alternative sans audio : inspecter l’arbre d’accessibilité du navigateur.

---

## Défi 4 : remplir un formulaire

<figure><img src="assets/mardi-formulaire.svg" alt="Comparaison entre un champ sans libellé et un champ avec libellé visible, exemple attendu et message d’erreur explicite"></figure>

Une erreur doit expliquer comment la corriger.

Note: 4 min. Distinguer libellé et placeholder. Le zoom à 200 % peut aussi révéler un problème. N’utiliser que des valeurs fictives.

---

## Laboratoire : deux versions, une mission

[Version A — avec obstacles volontaires](atelier/mardi-matin/accessibilite-a.html) · [Version B — améliorée](atelier/mardi-matin/accessibilite-b.html)

**Mission : réserver fictivement une place à un atelier.**

Comparez clavier, zoom, contraste, libellés, état du formulaire.

Note: 17 min. 2 min consignes ; 5 min version A ; 5 min version B ; 5 min inversion des rôles et comparaison. Utiliser uniquement le code fictif TEST. Voir fiche atelier. Ne pas corriger le code en direct si cela prend trop de temps. Les défauts intentionnels sont isolés dans la version A.

---

## Débrief : de l’obstacle à la correction

<div class="tiles three"><div><h3>Observer</h3>Quelle action est difficile ?</div><div><h3>Expliquer</h3>Quelle barrière a été créée ?</div><div><h3>Corriger</h3>Quel changement aiderait ?</div></div>

Un contrôle rapide ne suffit pas à certifier un site.

Note: 6 min. Faire citer au moins trois différences. Donner la priorité aux obstacles bloquants. Présenter les ressources WAI Easy Checks et RGAA. Ne pas qualifier la version B de conforme sans audit.

---

## Notre checklist pour le mini-projet

- Titres structurés et libellés explicites.
- Navigation clavier et focus visible.
- Contrastes suffisants et information non fondée sur la seule couleur.
- Alternatives textuelles utiles, zoom et messages clairs.

**Quiz de synthèse : à vous de jouer !**

Note: 10 min. 2 min de synthèse, 5 min quiz Kahoot ou questions orales, 3 min conclusion. La checklist sera réutilisée dès les maquettes cet après-midi. Fin 12h00.
