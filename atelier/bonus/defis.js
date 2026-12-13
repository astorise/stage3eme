window.MISSIONS = [
  {
    "id": "robot",
    "title": "Mission robot : sortir du labyrinthe",
    "theme": "Algorithmique",
    "day": "Dès lundi",
    "mins": 10,
    "mode": "Solo ou duo",
    "kind": "robot",
    "icon": "🤖",
    "desc": "Programme un robot pour atteindre la sortie sans toucher les obstacles.",
    "hint": "La route passe par la ligne 3, puis la colonne 5.",
    "solution": "Depuis (1,1) : → → ↓ ↓ → → ↓ ↓. Tu arrives en (5,5) en 8 déplacements.",
    "paper": "Dessine une grille de 5 × 5. Départ L1 C1, arrivée L5 C5. Obstacles : L1 C4, L2 C1, L2 C2, L2 C4, L4 C2, L4 C3, L4 C4. Écris une suite de flèches avant de la jouer. Trouve un chemin de 8 déplacements."
  },
  {
    "id": "pixels",
    "title": "Pixel secret : le dessin codé",
    "theme": "Données",
    "day": "Dès lundi",
    "mins": 10,
    "mode": "Solo ou duo",
    "kind": "pixels",
    "icon": "🎨",
    "desc": "Reconstitue une image à partir d’un tableau de 0 et de 1.",
    "hint": "Le premier caractère de chaque ligne correspond à la case la plus à gauche.",
    "solution": "Les sept lignes sont 0110110 / 1111111 / 1111111 / 0111110 / 0011100 / 0001000 / 0000000 : un cœur. Chaque 1 est un pixel allumé.",
    "paper": "Sur une grille de 7 × 7, colorie les cases correspondant aux 1 : 0110110, 1111111, 1111111, 0111110, 0011100, 0001000, 0000000. Invente ensuite ton dessin en 0 et 1."
  },
  {
    "id": "internet",
    "title": "Le paquet perdu",
    "theme": "Internet",
    "day": "Après lundi après-midi",
    "mins": 10,
    "mode": "Solo ou duo",
    "kind": "order",
    "icon": "🌐",
    "desc": "Remets dans l’ordre les étapes simplifiées d’une première consultation Web.",
    "hint": "Le DNS sert à trouver l’adresse du serveur, avant la requête HTTP.",
    "solution": "Saisir l’URL → Résoudre le nom via DNS → Établir la connexion sécurisée → Envoyer la requête HTTP → Recevoir les fichiers → Afficher la page.",
    "steps": [
      "Saisir l’URL",
      "Résoudre le nom via DNS",
      "Établir la connexion sécurisée",
      "Envoyer la requête HTTP",
      "Recevoir les fichiers",
      "Afficher la page"
    ],
    "initial": [
      3,
      5,
      1,
      4,
      0,
      2
    ],
    "paper": "Écris les six actions dans l’ordre : recevoir les fichiers ; saisir l’URL ; envoyer la requête HTTP ; afficher la page ; résoudre le nom via DNS ; établir la connexion sécurisée. Hypothèse : première visite, sans cache ni redirection."
  },
  {
    "id": "binaire",
    "title": "Message venu de l’espace",
    "theme": "Données",
    "day": "Dès lundi",
    "mins": 5,
    "mode": "Solo ou duo",
    "kind": "quiz",
    "icon": "🛰️",
    "desc": "Décode quatre messages binaires. Les poids de gauche à droite sont 8, 4, 2, 1.",
    "qs": [
      {
        "prompt": "0101 vaut…",
        "options": [
          "4",
          "5",
          "6",
          "9"
        ],
        "answer": 1,
        "why": "4 + 1 = 5.",
        "hint": "Additionne seulement les poids des positions à 1."
      },
      {
        "prompt": "Quelle écriture représente 9 ?",
        "options": [
          "1001",
          "0110",
          "1010",
          "1111"
        ],
        "answer": 0,
        "why": "8 + 1 = 9.",
        "hint": "9 = 8 + 1."
      },
      {
        "prompt": "1110 vaut…",
        "options": [
          "7",
          "12",
          "14",
          "15"
        ],
        "answer": 2,
        "why": "8 + 4 + 2 = 14.",
        "hint": "Le dernier bit vaut zéro."
      },
      {
        "prompt": "Quel est le plus grand nombre sur 4 bits ?",
        "options": [
          "8",
          "10",
          "16",
          "15"
        ],
        "answer": 3,
        "why": "8 + 4 + 2 + 1 = 15.",
        "hint": "Allume les quatre bits."
      }
    ]
  },
  {
    "id": "cyber",
    "title": "Détectives du phishing",
    "theme": "Cybersécurité",
    "day": "Dès lundi",
    "mins": 10,
    "mode": "Solo ou duo",
    "kind": "quiz",
    "icon": "🕵️",
    "desc": "Analyse quatre situations fictives. Aucun lien réel à ouvrir.",
    "qs": [
      {
        "prompt": "Un SMS prétend que ton compte sera fermé dans 5 minutes et demande ton code.",
        "options": [
          "Envoyer le code",
          "Cliquer sur le lien",
          "Vérifier via le canal officiel et signaler",
          "Transférer le code à un ami"
        ],
        "answer": 2,
        "why": "Ne communique jamais un code de connexion.",
        "hint": "Urgence et demande de secret sont des signaux."
      },
      {
        "prompt": "Un inconnu t’envoie une pièce jointe inattendue.",
        "options": [
          "L’ouvrir pour voir",
          "Ne pas l’ouvrir et demander conseil",
          "La publier",
          "Désactiver les protections"
        ],
        "answer": 1,
        "why": "Une pièce jointe inattendue mérite une vérification.",
        "hint": "Vérifie l’expéditeur par un autre canal."
      },
      {
        "prompt": "Une page avec HTTPS demande ton mot de passe habituel.",
        "options": [
          "HTTPS garantit tout",
          "Réutiliser son mot de passe habituel",
          "Tester plusieurs comptes",
          "Vérifier le site avant toute saisie"
        ],
        "answer": 3,
        "why": "HTTPS protège le transport, pas la fiabilité du propriétaire.",
        "hint": "Le cadenas ne suffit pas."
      },
      {
        "prompt": "Le code d’un site statique contient une clé secrète.",
        "options": [
          "Ne pas publier et prévenir le tuteur",
          "La masquer en CSS",
          "La renommer",
          "La mettre dans un commentaire"
        ],
        "answer": 0,
        "why": "Le navigateur reçoit les fichiers publics ; un secret ne doit pas y figurer.",
        "hint": "Ce qui est téléchargé est lisible."
      }
    ]
  },
  {
    "id": "ux",
    "title": "Le pire écran du monde",
    "theme": "UX / UI",
    "day": "Après mardi matin",
    "mins": 15,
    "mode": "Solo ou duo",
    "kind": "quiz",
    "icon": "🧩",
    "desc": "Repère les défauts de conception d’un site fictif de réservation.",
    "qs": [
      {
        "prompt": "Un écran affiche un bouton « OK » sans contexte. Quelle correction ?",
        "options": [
          "Supprimer le bouton",
          "Le renommer « Réserver une place »",
          "Ajouter une animation",
          "Le rendre minuscule"
        ],
        "answer": 1,
        "why": "Un libellé précis annonce le résultat de l’action.",
        "hint": "Que va-t-il se passer au clic ?"
      },
      {
        "prompt": "Un champ de formulaire a seulement « ... » en placeholder.",
        "options": [
          "Ajouter un libellé visible associé au champ",
          "Mettre le champ en rouge",
          "Ajouter un GIF",
          "Supprimer le clavier"
        ],
        "answer": 0,
        "why": "Un libellé persistant aide tous les utilisateurs.",
        "hint": "Le texte doit expliquer ce que l’on attend."
      },
      {
        "prompt": "Une erreur n’est indiquée que par un point rouge.",
        "options": [
          "Ajouter du vert",
          "Faire clignoter",
          "Ajouter un message textuel explicite",
          "Cacher le point"
        ],
        "answer": 2,
        "why": "Ne pas dépendre uniquement de la couleur.",
        "hint": "Et si la personne ne distingue pas la couleur ?"
      },
      {
        "prompt": "Le filtre est inutilisable sans souris.",
        "options": [
          "Acheter une souris",
          "Ignorer ce cas",
          "Supprimer tous les filtres",
          "Rendre le filtre utilisable au clavier"
        ],
        "answer": 3,
        "why": "Une interaction doit être utilisable au clavier.",
        "hint": "Pense à Tab et Entrée."
      }
    ]
  },
  {
    "id": "html",
    "title": "Le musée des balises",
    "theme": "HTML / CSS",
    "day": "Après mardi après-midi",
    "mins": 5,
    "mode": "Solo",
    "kind": "quiz",
    "icon": "🏛️",
    "desc": "Associe les bons outils aux bons usages, sans exécuter de code inconnu.",
    "qs": [
      {
        "prompt": "Quelle balise représente un titre principal ?",
        "options": [
          "<p>",
          "<h1>",
          "<button>",
          "<img>"
        ],
        "answer": 1,
        "why": "h1 est le titre principal de la page.",
        "hint": "h signifie heading."
      },
      {
        "prompt": "Comment changer une couleur de texte en CSS ?",
        "options": [
          "color: blue;",
          "background-image: blue;",
          "font-size: blue;",
          "text: blue;"
        ],
        "answer": 0,
        "why": "color règle la couleur du texte.",
        "hint": "Cherche la propriété de couleur."
      },
      {
        "prompt": "Quelle balise utiliser pour une action ?",
        "options": [
          "<div>",
          "<span>",
          "<button>",
          "<h2>"
        ],
        "answer": 2,
        "why": "button fournit une sémantique et une interaction clavier natives.",
        "hint": "Utilise un élément natif."
      },
      {
        "prompt": "Pour une image informative, que faut-il prévoir ?",
        "options": [
          "Un nom de fichier secret",
          "Une largeur de 1 pixel",
          "Une animation",
          "Un texte alternatif pertinent"
        ],
        "answer": 3,
        "why": "Un texte alternatif décrit l’information utile de l’image.",
        "hint": "Que faut-il comprendre si l’image ne s’affiche pas ?"
      }
    ]
  },
  {
    "id": "debug",
    "title": "Chasse aux bugs JavaScript",
    "theme": "JavaScript",
    "day": "Après jeudi matin",
    "mins": 15,
    "mode": "Solo ou duo",
    "kind": "quiz",
    "icon": "🐛",
    "desc": "Lis les petits extraits, prédis le résultat, puis trouve les corrections.",
    "qs": [
      {
        "prompt": "let total = 2; total += 3;\nQuelle est la valeur de total ?",
        "options": [
          "2",
          "3",
          "5",
          "23"
        ],
        "answer": 2,
        "why": "+= additionne ici deux nombres.",
        "hint": "Pars de 2 et ajoute 3."
      },
      {
        "prompt": "const ages = [12, 14, 16];\nQuelle est la valeur de ages[0] ?",
        "options": [
          "0",
          "12",
          "14",
          "16"
        ],
        "answer": 1,
        "why": "Les indices d’un tableau commencent à zéro.",
        "hint": "L’index 0 est le premier élément."
      },
      {
        "prompt": "if (score > 10) { … }\nLe bloc doit aussi s’exécuter pour 10. Que changer ?",
        "options": [
          "score >= 10",
          "score < 10",
          "score === 0",
          "score > 100"
        ],
        "answer": 0,
        "why": ">= signifie supérieur ou égal.",
        "hint": "Inclure la valeur limite."
      },
      {
        "prompt": "const noms = [\"Robotique\", \"Design\"];\nQuelle expression compte les éléments ?",
        "options": [
          "noms.size",
          "noms.count()",
          "noms[2]",
          "noms.length"
        ],
        "answer": 3,
        "why": "length vaut ici 2.",
        "hint": "C’est la propriété de longueur du tableau."
      }
    ]
  },
  {
    "id": "json",
    "title": "Enquête dans les données JSON",
    "theme": "API / données",
    "day": "Après jeudi matin",
    "mins": 10,
    "mode": "Solo ou duo",
    "kind": "quiz",
    "icon": "🔎",
    "desc": "Utilise le catalogue fictif suivant pour résoudre l’enquête.",
    "context": "[{\"nom\":\"Robotique\",\"places\":4,\"cat\":\"Technique\"},\n {\"nom\":\"Design\",\"places\":0,\"cat\":\"Création\"},\n {\"nom\":\"Data\",\"places\":2,\"cat\":\"Technique\"}]",
    "qs": [
      {
        "prompt": "Combien d’ateliers contient ce tableau ?",
        "options": [
          "2",
          "3",
          "4",
          "6"
        ],
        "answer": 1,
        "why": "Trois objets dans le tableau.",
        "hint": "Compte les objets."
      },
      {
        "prompt": "Quel atelier est complet ?",
        "options": [
          "Robotique",
          "Data",
          "Design",
          "Tous"
        ],
        "answer": 2,
        "why": "Design a 0 place disponible.",
        "hint": "Cherche places: 0."
      },
      {
        "prompt": "Combien de places restent en tout ?",
        "options": [
          "6",
          "4",
          "3",
          "2"
        ],
        "answer": 0,
        "why": "4 + 0 + 2 = 6.",
        "hint": "Additionne les places."
      },
      {
        "prompt": "Quels ateliers appartiennent à Technique ?",
        "options": [
          "Design et Data",
          "Robotique et Design",
          "Tous",
          "Robotique et Data"
        ],
        "answer": 3,
        "why": "Les catégories des deux objets correspondent.",
        "hint": "Regarde le champ cat."
      }
    ]
  },
  {
    "id": "metrics",
    "title": "Les mystères du tableau de bord",
    "theme": "Analytics",
    "day": "Après vendredi matin",
    "mins": 10,
    "mode": "Solo ou duo",
    "kind": "quiz",
    "icon": "📊",
    "desc": "Résous les énigmes à partir de chiffres fictifs.",
    "context": "Mobile : 600 visites, 60 conversions.\nOrdinateur : 400 visites, 120 conversions.",
    "qs": [
      {
        "prompt": "Quel est le taux mobile ?",
        "options": [
          "6 %",
          "10 %",
          "30 %",
          "60 %"
        ],
        "answer": 1,
        "why": "60 / 600 × 100 = 10 %.",
        "hint": "Divise conversions par visites."
      },
      {
        "prompt": "Quel est le taux global ?",
        "options": [
          "20 %",
          "30 %",
          "10 %",
          "18 %"
        ],
        "answer": 3,
        "why": "180 / 1 000 × 100 = 18 %.",
        "hint": "Additionne numérateurs et dénominateurs."
      },
      {
        "prompt": "Quel segment a le taux le plus élevé ?",
        "options": [
          "Ordinateur",
          "Mobile",
          "Identiques",
          "Impossible à calculer"
        ],
        "answer": 0,
        "why": "Ordinateur : 120/400 = 30 %.",
        "hint": "Calcule les deux taux."
      },
      {
        "prompt": "Cette différence prouve-t-elle que le filtre mobile est mauvais ?",
        "options": [
          "Oui",
          "Oui si le site est beau",
          "Non, c’est une hypothèse à vérifier",
          "Oui si on a 1000 visites"
        ],
        "answer": 2,
        "why": "Une différence observée ne prouve pas sa cause.",
        "hint": "Observation ≠ causalité."
      }
    ]
  },
  {
    "id": "ab",
    "title": "Le faux gagnant de l’A/B Test",
    "theme": "Expérimentation",
    "day": "Après vendredi matin",
    "mins": 10,
    "mode": "Solo",
    "kind": "quiz",
    "icon": "🧪",
    "desc": "Déjoue les conclusions trop rapides.",
    "qs": [
      {
        "prompt": "A : 12/100. B : 18/100. Quel est l’écart en points ?",
        "options": [
          "50",
          "18",
          "6",
          "12"
        ],
        "answer": 2,
        "why": "18 − 12 = 6 points de pourcentage.",
        "hint": "Soustrais les pourcentages."
      },
      {
        "prompt": "Quel est le gain relatif de B par rapport à A ?",
        "options": [
          "6 %",
          "50 %",
          "150 %",
          "18 %"
        ],
        "answer": 1,
        "why": "(18 − 12) / 12 × 100 = 50 %.",
        "hint": "Divise l’écart par le taux initial."
      },
      {
        "prompt": "A : 1/5, B : 2/5. Peut-on proclamer B gagnante ?",
        "options": [
          "Oui toujours",
          "Oui si B est plus récente",
          "Oui car 2 > 1",
          "Non, l’échantillon est minuscule"
        ],
        "answer": 3,
        "why": "Le hasard peut expliquer l’écart.",
        "hint": "Cinq visites par groupe donnent peu d’information."
      },
      {
        "prompt": "Pour comparer les libellés de boutons, que changer ?",
        "options": [
          "Le libellé uniquement, dans cet exercice",
          "Tout le site en même temps",
          "Le public cible pour B",
          "La durée seulement pour A"
        ],
        "answer": 0,
        "why": "Changer un seul facteur facilite l’interprétation.",
        "hint": "Garde les autres conditions comparables."
      }
    ]
  },
  {
    "id": "road",
    "title": "Le défi de la roadmap impossible",
    "theme": "Produit",
    "day": "Après lundi après-midi (bonus vendredi)",
    "mins": 15,
    "mode": "Duo ou solo",
    "kind": "capacity",
    "icon": "🗺️",
    "desc": "Tu as 5 jours-personne. Compose une prochaine version utile et réaliste.",
    "hint": "Les deux indispensables coûtent 3 jours au total. Il te reste 2 jours.",
    "solution": "Corriger le clavier (1) + corriger le bug de chargement (2) + simplifier le filtre (2) = 5 jours, valeur 18. C’est la meilleure combinaison du jeu.",
    "paper": "Capacité 5 jours. Choisir les deux indispensables : clavier (1 j, valeur 6), bug de chargement (2 j, valeur 6). Autres idées : filtre mobile (2 j, valeur 6), libellé (1 j, valeur 2), mode sombre (2 j, valeur 2), favoris (3 j, valeur 3). Maximiser la valeur sans dépasser 5 jours."
  },
  {
    "id": "design",
    "title": "Inventer l’application de 2035",
    "theme": "Créativité / UX",
    "day": "Dès lundi",
    "mins": 25,
    "mode": "Solo ou duo",
    "kind": "creative",
    "icon": "🚀",
    "desc": "Imagine une application utile aux collégiens de demain, sur papier ou dans un éditeur local.",
    "tasks": [
      "Choisis un problème concret du quotidien, sans nommer de vraie personne.",
      "Décris l’utilisateur fictif et son besoin en une phrase.",
      "Dessine deux écrans : accueil et résultat.",
      "Choisis un bouton principal et écris son libellé.",
      "Imagine un test utilisateur et un indicateur de réussite."
    ],
    "criteria": [
      "Le problème est clair et réaliste.",
      "Les deux écrans montrent un parcours compréhensible.",
      "L’action principale est explicite et accessible.",
      "Le test et l’indicateur répondent au problème."
    ],
    "sample": "Exemple : un planning des devoirs fictif. Accueil : liste des matières ; résultat : tâches de la semaine. Bouton « Voir mes tâches ». Mesure : part des essais où une tâche est trouvée sans aide."
  },
  {
    "id": "pitch",
    "title": "Mission bande dessinée : un bug en production",
    "theme": "Communication",
    "day": "Dès lundi",
    "mins": 20,
    "mode": "Duo ou solo",
    "kind": "creative",
    "icon": "💬",
    "desc": "Raconte en six cases comment une équipe produit résout un incident fictif.",
    "tasks": [
      "Case 1 : un utilisateur rencontre un problème.",
      "Case 2 : l’équipe reformule le problème.",
      "Case 3 : un développeur propose une correction.",
      "Case 4 : un testeur vérifie la correction.",
      "Case 5 : l’équipe publie la correction.",
      "Case 6 : l’utilisateur confirme le résultat."
    ],
    "criteria": [
      "Les six étapes sont visibles.",
      "Au moins trois métiers sont identifiables.",
      "Aucune information réelle ni critique d’un collègue.",
      "La fin montre comment vérifier que la correction fonctionne."
    ],
    "sample": "Exemple : un bouton ne réagit pas au clavier ; l’équipe reproduit le bug, remplace le contrôle par un bouton natif, teste Tab/Entrée, déploie et refait le parcours."
  }
];
