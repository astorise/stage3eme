<!-- .slide: class="cover" -->
<div class="eyebrow">MISSION NUMÉRIQUE · VENDREDI 18 DÉCEMBRE · SÉQUENCE 24</div>

# Mesurer pour comprendre

## 09h15–10h00 · Web Analytics

Hier, vous avez construit un produit. Aujourd’hui, comment savoir s’il rend service ?

Note: 09h15 · 3 min. Demander chacun une question à laquelle la V1 ne sait pas répondre. Le point quotidien a lieu de 09h00 à 09h15.

---

## Un site utile, pas seulement visité

<div class="tiles three"><div><b>Audience</b>Combien de visites ?</div><div><b>Usage</b>Quelles actions ?</div><div><b>Valeur</b>Le besoin est-il satisfait ?</div></div>

Note: 5 min. Une forte audience ne garantit pas une bonne expérience. Exemple : un formulaire confus peut générer plusieurs visites.

---

## Le métier de Web Analyst / Data Analyst

- Poser une question avec le métier.
- Définir les données nécessaires et vérifier leur qualité.
- Analyser, expliquer et proposer des améliorations.

Note: 5 min. Présenter ton équipe Audiences & Mesures et, si autorisé, un tableau de bord de démonstration sans données internes ni personnelles.

---

## De l’action à la décision

<figure><img src="assets/vendredi-am-chaine.svg" alt="Action utilisateur → événement → collecte → agrégation → analyse → décision."></figure>

Note: 5 min. Décrire le rôle du développeur, du tag manager, du data analyst et du métier. Piano Analytics est un exemple de solution de collecte et d’analyse.

---

## Un événement, c’est un fait observé

```json
{
  "event": "atelier.detail",
  "categorie": "Technique",
  "atelier": "Robotique"
}
```

Nom + propriétés utiles. Pas de nom de visiteur.

Note: 5 min. Nom d’événement pédagogique personnalisé, pas un événement standard Piano. Montrer les standards page.display et click.action dans la documentation si utile.

---

## Le plan de marquage

| Question | Événement | Propriété |
|---|---|---|
| Le catalogue est-il consulté ? | catalogue.display | page |
| Quel filtre est choisi ? | filtre.select | categorie |
| Quels ateliers intéressent ? | atelier.detail | atelier |

Note: 6 min. Faire préciser le déclencheur : affichage réel, changement de filtre, ouverture effective. Un événement n’est pas automatiquement une visite unique.

---

## Atelier : observer les événements

[Ouvrir le laboratoire de marquage](atelier/vendredi-matin/marquage.html)

1. Afficher le catalogue.
2. Choisir un filtre.
3. Ouvrir un détail et lire le journal.

Note: 8 min. Les événements restent en mémoire, sans réseau. Montrer que deux ouvertures du même détail produisent deux événements, pas deux personnes.

---

## Mesurer sans surveiller

<div class="tiles three"><div><b>Minimiser</b>Seulement ce qui est nécessaire.</div><div><b>Informer</b>Expliquer la finalité et respecter les choix.</div><div><b>Protéger</b>Pas de données personnelles dans notre atelier.</div></div>

Les traceurs d’audience ne sont exemptés de consentement que sous conditions.

Note: 8 min. CNIL : pas d’exemption automatique, y compris pour un outil connu. Le RGPD reste applicable si données personnelles. Notre exercice ne stocke ni n’envoie de données. Total 45 min.
