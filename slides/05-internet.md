<!-- .slide: class="cover" -->
<div class="eyebrow">MISSION NUMÉRIQUE · LUNDI 14 DÉCEMBRE · SÉQUENCE 05</div>

# Comment fonctionne Internet ?

## Le voyage d’une page Web

Note: 13h30 · 3 min. Demander ce qui se passe quand on ouvre un site. Faire émerger l’idée de machines qui communiquent.

---

## Internet ≠ Web

<div class="tiles two"><div><h3>Internet</h3>Un réseau mondial de réseaux connectés.</div><div><h3>Web</h3>Des pages et services accessibles notamment avec HTTP(S).</div></div>

Le courrier électronique utilise aussi Internet.

Note: 4 min. Comparer Internet à un réseau de routes et le Web à un des services qui emprunte ces routes. Le Wi-Fi est un moyen de connexion local, pas Internet lui-même.

---

## Internet est très physique

<figure><img src="assets/pm-cables.png" data-remote="https://upload.wikimedia.org/wikipedia/commons/8/89/Submarine_cable_map_umap.png" alt="Carte historique des câbles sous-marins mondiaux"><figcaption>Carte historique, 2015 · Greg Mahlknecht / contributeurs OpenStreetMap · CC BY-SA 2.0.</figcaption></figure>

Fibre optique, câbles sous-marins, antennes, routeurs et centres de données.

Note: 4 min. Montrer que des câbles relient les continents. La carte date de 2015, ne représente pas les câbles actuels. Si le visuel ne charge pas, utiliser la carte simplifiée pm-reseau.svg sur la diapo suivante.

---

## Des machines qui se parlent

<figure><img src="assets/pm-reseau.svg" alt="Ordinateur connecté à un routeur local, à un réseau de routeurs puis à un serveur"></figure>

Les données voyagent sous forme de **paquets**.

Note: 4 min. Les routeurs transmettent les paquets vers leur destination. Les chemins peuvent varier. L’adresse IP sert à l’acheminement. Le schéma simplifie fortement le fonctionnement réel.

---

## Le DNS : l’annuaire du Web

<figure><img src="assets/pm-dns.svg" alt="Le navigateur demande la résolution du nom de domaine, reçoit une adresse IP puis se connecte au serveur"></figure>

Exemple : `example.org` → adresse IP

Note: 4 min. Le DNS peut déjà être en cache. Il peut aussi renvoyer plusieurs adresses. L’adresse IP dessinée appartient à une plage réservée à la documentation. Si autorisé, montrer nslookup example.org ; ne pas afficher de noms internes.

---

## Décrypter une adresse Web

<div style="font: bold 1.15em monospace; background:#eff5fc; padding:24px; border-radius:12px; text-align:center"><span style="color:#087b71">https://</span><span style="color:#0868bd">example.org</span><span style="color:#ce3b84">/metiers</span><span style="color:#435474">?page=2</span></div><div class="tiles three"><div><h3>Protocole</h3>HTTPS : comment communiquer de façon chiffrée.</div><div><h3>Nom de domaine</h3>Le nom du site.</div><div><h3>Chemin et paramètres</h3>La ressource demandée et ses options.</div></div>

Note: 3 min. Exemple fictif ; ne pas ouvrir /metiers. Le nom de domaine ne prouve pas qu’un site est fiable. HTTPS protège la connexion, pas la bonne foi du site.

---

## HTTP : une conversation

<figure><img src="assets/pm-http.svg" alt="Le navigateur envoie GET, le serveur répond avec un statut et éventuellement des données"></figure>

`200` : OK · `404` : introuvable · `500` : erreur serveur

Note: 5 min. Demander qui parle en premier. Faire imaginer une commande et une réponse. GET est destiné à la lecture. Le navigateur peut ensuite faire d’autres requêtes pour CSS, images et JS.

---

## Une page se construit dans le navigateur

<div class="tiles three"><div><h3>HTML</h3>Décrit les éléments et leur sens.</div><div><h3>CSS</h3>Règle leur apparence et leur placement.</div><div><h3>JavaScript</h3>Permet les interactions et les appels API.</div></div>

**F12** → Inspecter / Réseau (Network)

Note: 4 min. Démonstration sur atelier/demo.html, servi via le serveur HTTP local. Montrer l’onglet Network, recharger, regarder les fichiers ou la requête document. Éviter les écrans internes et les données de session.

---

## Une API, c’est un service de données

<div class="split"><div><h3>Question</h3><p><code>GET /meteo</code></p><p>Le navigateur demande des informations.</p></div><div><h3>Réponse JSON fictive</h3><pre><code>{
  "ville": "Bordeaux",
  "temperature": 18
}</code></pre></div></div>

Le site transforme les données en informations lisibles.

Note: 4 min. L’URL et la réponse sont fictives. JSON = données structurées. Montrer les clés et valeurs. Insister : pas de clé secrète côté navigateur, respecter les droits et gérer les échecs.

---

## À vous : la requête humaine

<div class="timeline"><div><b>1</b>Navigateur</div><div><b>2</b>DNS</div><div><b>3</b>Serveur</div><div><b>4</b>Réponse</div></div>

Un élève demande une page, l’autre répond ; le tuteur joue le DNS.

**Que se passe-t-il si la page n’existe pas ?**

Note: 6 min. Donner des cartes papier : nom, adresse fictive, GET /index.html, 200 OK, 404. Le DNS renvoie l’adresse, puis ne relaie pas la requête HTTP. Rejouer avec /absente. Alterner les rôles. Corriger immédiatement.

---

## Le quiz Internet

**Prêts à tester vos connaissances ?**

8 questions · 20 à 30 secondes par question.

<div class="eyebrow">PUIS PAUSE · 14H15–14H30</div>

Note: 4 min. Lancer Kahoot 03 si disponible ; sinon poser 3–4 questions à l’oral et reprendre les autres ultérieurement. Respecter la pause à 14h15.
