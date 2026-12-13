<!-- .slide: class="cover" -->
<div class="eyebrow">MISSION NUMÉRIQUE · JEUDI 17 DÉCEMBRE · SÉQUENCE 19</div>

# Où vit notre application ?

## Infrastructure, Cloud et DevOps

Du poste de travail jusqu’au service en ligne.

Note: 11h30 · 2 min. Revenir au schéma Internet de lundi.

---

## Les serveurs sont des ordinateurs

<div class="split"><div>Un serveur fournit un service : pages Web, calcul, stockage…<br><br>Un datacenter regroupe du matériel, de l’énergie, du refroidissement et du réseau.</div><figure><img src="assets/jeudi-serveurs.jpg" data-remote="https://upload.wikimedia.org/wikipedia/commons/9/93/Wikimedia_racks_ULSFO_2013_06_20_03_servers.jpg" alt="Baie de serveurs Wikimedia et câbles réseau"><figcaption>Mutante · Wikimedia Commons · CC BY-SA 3.0 · 2013</figcaption></figure></div>

Note: 4 min. Photo historique de Wikimedia, pas France Travail. Montrer CPU, mémoire, stockage et réseau de façon simplifiée.

---

## Le Cloud : des ressources à distance

<div class="tiles three"><div><h3>Calcul</h3>Exécuter un programme.</div><div><h3>Stockage</h3>Conserver les fichiers.</div><div><h3>Réseau</h3>Relier les services.</div></div>

Le Cloud repose sur des machines physiques.

Note: 3 min. Parler du cloud comme modèle de mise à disposition de ressources à la demande ; un datacenter n’est pas nécessairement un cloud.

---

## Virtualisation et conteneurs

<figure><img src="assets/jeudi-vm-conteneurs.svg" alt="VM : OS invités sur hyperviseur ; conteneurs : applications isolées sur noyau partagé."></figure>

Note: 5 min. Analogie : VM = logement autonome, conteneur = compartiment partageant certains services du bâtiment. Ce ne sont pas des garanties absolues de sécurité. GitHub Pages ne nécessite pas de conteneur à gérer.

---

## Trois environnements, trois usages

<figure><img src="assets/jeudi-environnements.svg" alt="Développement, qualification et production ont des objectifs distincts."></figure>

Note: 4 min. Exemple pédagogique ; ne pas décrire l’architecture interne réelle. Les élèves restent dans leur environnement isolé.

---

## Git : garder la mémoire du code

- Un dépôt contient les fichiers et leur historique.
- Un commit enregistre un ensemble de changements.
- GitHub héberge des dépôts Git.
- GitHub Pages publie des fichiers statiques.

Note: 4 min. Démonstration avec un dépôt fictif du tuteur, pas de compte stagiaire ni de données internes. Pas de commandes destructrices.

---

## CI/CD : automatiser avec des contrôles

<figure><img src="assets/jeudi-deploiement.svg" alt="Développer, versionner, vérifier puis publier."></figure>

CI : intégrer et vérifier régulièrement. CD : préparer ou déployer les versions.

Note: 4 min. Les tests peuvent bloquer une livraison. CD peut signifier livraison continue ou déploiement continu. La publication réelle est encadrée.

---

## Mission de l’après-midi

1. Choisir les interactions indispensables.
2. Développer et tester localement.
3. Vérifier la sécurité et l’accessibilité.
4. Publier uniquement si le tuteur valide.

Note: 4 min. Demander aux élèves de reformuler. Prévoir une démo locale si accès GitHub Pages interdit. Total infrastructure 30 min. Déjeuner à 12h00.
