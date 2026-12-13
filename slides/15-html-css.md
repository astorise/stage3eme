<!-- .slide: class="cover" -->
<div class="eyebrow">MISSION NUMÉRIQUE · MARDI 15 DÉCEMBRE · SÉQUENCE 15</div>

# Derrière la maquette, du code

## Découverte du HTML et du CSS

Modifier, observer, comprendre.

Note: 15h00 · 3 min. Utiliser l’export Stitch s’il est disponible, contrôlé et autorisé. Sinon ouvrir le laboratoire local. Garder une copie du code initial.

---

## HTML : le sens et la structure

```html
<main>
  <h1>Découvrez les activités</h1>
  <p>Choisissez une activité près de chez vous.</p>
  <a href="#activites">Voir les activités</a>
</main>
```

Les balises indiquent le rôle des éléments.

Note: 4 min. Expliquer ouverture, fermeture, contenu et attribut href. Faire repérer un titre dans le code de la vraie maquette. Exemple indépendant.

---

## CSS : la présentation

```css
h1 {
  color: #14265b;
  font-size: 32px;
}
```

Sélecteur · propriété · valeur.

Note: 4 min. Changer la taille du titre, puis la couleur. Vérifier le contraste. Montrer que le contenu reste le même.

---

## Comment le navigateur assemble la page

<figure><img src="assets/mardi-pm-html-css.svg" alt="HTML donne la structure, CSS donne le style ; le navigateur combine les deux."></figure>

JavaScript ajoutera les interactions jeudi.

Note: 4 min. Distinguer style, contenu et comportement. Un lien natif peut déjà naviguer sans JavaScript.

---

## Quand le code généré utilise Tailwind

```html
<h1 class="text-3xl font-bold">
  Découvrez les activités
</h1>
```

Les classes utilitaires appliquent des styles lorsqu’un CSS correspondant est disponible.

Note: 4 min. Tailwind n’est pas un nouveau langage HTML. Les classes dépendent du CSS généré ou d’une dépendance ; ne pas supposer que l’export est autonome. Pour une séance hors ligne, utiliser le CSS local fourni.

---

## Inspecter pour comprendre

- Clic droit → Inspecter (ou F12).
- Sélectionner un élément HTML.
- Observer les styles appliqués.
- Modifier une propriété et constater le résultat.

**Attention :** une modification dans l’inspecteur ne sauvegarde pas le fichier.

Note: 5 min. Démonstration dans Chrome/Edge. Recharger la page pour montrer que la modification disparaît. Utiliser exclusivement le prototype fictif.

---

## Mini-défi : trois modifications

<div class="tiles three"><div><h3>Contenu</h3>Remplacer un titre par un libellé plus explicite.</div><div><h3>Style</h3>Modifier l’espacement ou la couleur du bouton.</div><div><h3>Accessibilité</h3>Conserver le focus visible et un contraste suffisant.</div></div>

[Laboratoire HTML/CSS](atelier/mardi-apres-midi/laboratoire.html)

Note: 12 min. Chaque stagiaire réalise au moins une modification. Ouvrir la page et ses fichiers dans VS Code ; sauvegarder puis actualiser. Le laboratoire interactif permet aussi de tester des variantes puis télécharger une page autonome. Vérifier clavier et zoom.

---

## Sauvegarder et préparer jeudi

- Conserver une version du code initial.
- Enregistrer les changements dans les fichiers du projet.
- Lister les interactions à réaliser en JavaScript.
- Noter les problèmes encore ouverts.

Note: 9 min. 5 min modifications réelles et 4 min synthèse. Vérifier localement le site après sauvegarde. Aucun déploiement aujourd’hui. Total HTML/CSS : 45 min.

---

## Journal de stage et bilan

**Aujourd’hui, j’ai appris à…**

- écouter le besoin d’un utilisateur ;
- proposer une maquette et accepter les retours ;
- modifier du code HTML et CSS.

Qu’est-ce qui m’a surpris ? Que voudrai-je approfondir ?

Note: 15h45 · 15 min. Journal individuel. Faire noter une difficulté, un métier découvert et une question IA pour la journée de mercredi. Garder les fiches et le code pour jeudi. Fin à 16h00.
