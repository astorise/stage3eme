<!-- .slide: class="cover" -->
<div class="eyebrow">MISSION NUMÉRIQUE · JEUDI 17 DÉCEMBRE · SÉQUENCE 18</div>

# Protéger les utilisateurs

## Cybersécurité et données personnelles

Le bon réflexe : prévenir, vérifier, signaler.

Note: 11h00 · 3 min. Rappeler que toute manipulation est limitée au laboratoire pédagogique. Pas de tests sur des sites ou réseaux réels.

---

## Que cherche-t-on à protéger ?

<div class="tiles three"><div><h3>Confidentialité</h3>Seules les personnes autorisées voient l’information.</div><div><h3>Intégrité</h3>Les informations ne sont pas modifiées sans autorisation.</div><div><h3>Disponibilité</h3>Le service reste utilisable quand on en a besoin.</div></div>

Note: 4 min. Exemples fictifs : liste privée, horaire erroné, site indisponible. Introduire les trois objectifs.

---

## Les comptes et les accès

- Mots de passe longs et uniques.
- Gestionnaire de mots de passe autorisé.
- Double authentification lorsque disponible.
- Ne jamais partager les identifiants ou codes.

Note: 4 min. Ne demander aucun mot de passe réel. Expliquer qu’une seconde preuve réduit le risque, sans rendre invulnérable.

---

## Hameçonnage : les signaux d’alerte

<figure><img src="assets/jeudi-cyber.svg" alt="Ne pas cliquer ; vérifier par un canal indépendant ; signaler."></figure>

Urgence inhabituelle, demande de secret, adresse douteuse.

Note: 4 min. Les messages peuvent paraître crédibles. Ne pas se fier au seul logo ou à l’orthographe. Utiliser un canal officiel connu.

---

## Mini-défi : que ferais-tu ?

[Ouvrir les cartes de situations](atelier/jeudi-matin/cyber.html)

Choisir le réflexe le plus sûr et expliquer pourquoi.

Note: 6 min. Situations inventées, aucun lien actif, aucun formulaire de collecte. Les élèves discutent avant de révéler la réponse.

---

## HTTPS et données personnelles

HTTPS protège les échanges en transit et authentifie le serveur selon son certificat.

Il ne prouve pas qu’un site est honnête.

**Moins de données collectées = moins de risques.**

Note: 4 min. Utiliser uniquement des données fictives. Évoquer mises à jour, sauvegardes et accès limités. Aucun traceur réel sans validation.

---

## Sécuriser notre prototype

- Aucun secret dans le code ou le dépôt Git.
- API publique autorisée, sans clé, en lecture.
- Afficher les données comme du texte.
- Relire le code produit par l’IA.
- Signaler immédiatement un doute au tuteur.

Note: 5 min. Un site statique peut contenir du code dangereux ; ne pas utiliser innerHTML pour des données externes. Le code téléchargé par le navigateur est visible. Total 30 min.
