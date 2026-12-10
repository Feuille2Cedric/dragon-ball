<div align="center">
  <img src="assets/dragon-ball-flat.svg" width="108" alt="Dragon Ball à quatre étoiles">

  # DRAGON QUIZ

  **Questions écrites à la main • 6 modes de jeu dont 4 mini-jeux • 10 rangs • 100 % hors ligne**

  <p>Un quiz Dragon Ball en français, pensé comme une progression de combattant plutôt qu’une simple succession de QCM.</p>

  **[Jouer en ligne](https://feuille2cedric.github.io/dragon-ball/)**
</div>

---

## Lancer le jeu

Aucune installation n’est nécessaire. Le jeu, ses six illustrations locales et ses quatre mini-jeux fonctionnent entièrement hors ligne (seules les polices viennent de Google Fonts).

1. Ouvrir `index.html` dans Chrome, Edge ou Firefox.
2. Choisir un mode : la Route et le Memory demandent une difficulté et des univers, les mini-jeux démarrent directement.
3. Répondre, utiliser les bonus et accumuler de l’XP.

L’écran de préparation propose **Tout sélectionner** et **Tout retirer** pour gérer rapidement les catégories. Le bouton **Réinitialiser les choix** réactive toutes les catégories, remet la difficulté sur « Toutes » et restaure une Route du Saiyan de 10 questions.

Les statistiques sont conservées dans le `localStorage` du navigateur. Elles restent donc sur l’appareil et le navigateur utilisés.

## Modes de jeu

| Mode | Règles | Particularité |
|---|---|---|
| 🐉 **La Route du Saiyan** | De 5 à 50 questions avec une jauge, univers et difficulté personnalisables | Série multiplicatrice, rapidité continue, trois bonus et Top 10 local |
| 📡 **Dragon Radar** | Grille 7×7, 7 Dragon Balls cachées, 22 scans d’énergie | Chaque scan indique la distance de la boule la plus proche ; une boule trouvée déclenche une question (de plus en plus difficile) : juste, elle est récupérée, fausse, elle s’envole ailleurs. Les 7 réunies invoquent Shenron |
| 🌊 **Duel de Kamehameha** | 6 manches contre Raditz, Vegeta, Freezer, Cell, Majin Boo et Jiren | Bras de fer d’énergie : questions éclair à 2 choix, une bonne réponse repousse le rayon adverse, une erreur le laisse avancer. Raccourcis ←/→ ou A/B |
| ⏳ **Salle de l’Esprit et du Temps** | 10 manches de 4 éléments | Remettre dans l’ordre chronologique ou de puissance canon (sagas, transformations, tournois…), points selon les éléments bien placés et explication après chaque manche |
| 🥋 **Tenkaichi Budokai** | Tableau à élimination, 3 cœurs | Des combats canon du manga et de l’anime présentés avec leur contexte : choisis le vainqueur, un court récit raconte l’issue |
| 🧠 **Capsule Memory 1V1** | De 6 à 12 paires cachées selon la difficulté, deux joueurs sur le même appareil | La difficulté modifie le contenu, la taille du plateau et la valeur des paires |

Les quatre mini-jeux remplacent les anciens modes Kaioken Rush, Tournoi du Pouvoir, Shenron du jour et Scouter Vrai / Faux. Ils rapportent de l’XP et comptent dans les parties jouées, le taux de réussite et la meilleure série.

### Règles du Capsule Memory 1V1

- Le Joueur 1 commence et les scores sont visibles en permanence.
- La taille du plateau augmente de deux paires par niveau : **Facile 12 tuiles (6 paires)**, **Moyen 16 (8 paires)**, **Difficile 20 (10 paires)** et **Impossible 24 (12 paires)**. Le mode **Toutes** utilise 20 tuiles avec un mélange des niveaux.
- Le plateau conserve toujours **quatre lignes** : 3 colonnes en Facile, 4 en Moyen, 5 en Difficile et 6 en Impossible. Sur mobile, la grille reste sur quatre lignes et se parcourt horizontalement au lieu d’allonger la page.
- Une paire correcte rapporte respectivement **100, 125, 160 ou 210 points** de base ; le mode Toutes utilise une valeur intermédiaire de 140 points.
- L’état d’une paire trouvée est verrouillé : les deux tuiles restent définitivement face visible jusqu’à la fin de la manche.
- Une paire trouvée quitte l’animation 3D : son dos disparaît et sa face avant reste fixée à l’écran, texte et image compris.
- Le même joueur continue après une réussite ; les réussites consécutives ajoutent un bonus de combo de 25 points.
- Après une mauvaise association, les cartes se referment et le tour passe à l’autre joueur.
- Certaines parties intègrent des cartes illustrées à associer au bon personnage.
- Deux paires ne peuvent jamais avoir la même réponse : les variantes comme « Buku Jutsu » sont regroupées avant le tirage afin d’éviter toute association ambiguë.
- Le Memory privilégie des indices courts ; ses tuiles sont plus hautes et les images utilisent `object-fit: contain` pour rester visibles en entier, y compris sur mobile.
- Le résultat final annonce le vainqueur, les deux scores, le temps et le nombre de coups.

## Bonus utilisables

- **50/50** retire deux mauvaises propositions une fois par partie.
- **Esquive** passe une question sans briser la série.
- **Double Ki** double les points de la prochaine bonne réponse.

Ces trois bonus sont réservés à La Route du Saiyan. Les mini-jeux utilisent leurs propres mécaniques.

### Série, rapidité et Top 10 de la Route du Saiyan

Avant de commencer, une jauge en forme de **Kamehameha** permet de choisir une partie de **5 à 50 questions**, par pas de 5. Goku se trouve à gauche dans une composition inclinée et dynamique, sa main rejoint le départ du rayon et la partie lumineuse du Kamehameha grandit avec la valeur sélectionnée. Des lignes de vitesse diagonales, une aura bleue et une boule d’énergie reprennent l’intensité visuelle d’une attaque en plein combat. La progression, l’écran de résultat et les entrées du classement utilisent tous la longueur réellement choisie ; les anciens scores restent compatibles et sont affichés sur 10 questions.

Chaque bonne réponse prolonge réellement la série et le multiplicateur s’applique immédiatement au score complet de la réponse : `×1,2` dès 2 bonnes réponses, `×1,4` dès 3, `×1,6` dès 4, `×2` dès 6, `×2,5` dès 8 et `×3` à 10. Le prochain palier est affiché pendant la partie, le multiplicateur s’illumine lorsqu’il est actif et le détail des points confirme le coefficient utilisé. Une erreur remet instantanément la série et le multiplicateur à zéro. Double Ki s’applique en dernier.

Le bonus de rapidité n’utilise plus de paliers. Il commence à **120 points** et perd **6 points par seconde**, avec un recalcul visible toutes les 100 ms : une réponse à 4,2 secondes vaut par exemple 95 points rapides, tandis qu’une réponse à 11,5 secondes en vaut 51. Le bonus atteint zéro à 20 secondes et ne devient jamais négatif. Il est accordé uniquement lorsque la réponse est juste.

Le bouton **Classement Route du Saiyan** ouvre un écran indépendant avec cinq onglets : **Toutes, Facile, Moyen, Difficile et Impossible**. Chacun possède son propre Top 10. Une partie jouée dans une difficulté précise alimente à la fois son tableau et le classement « Toutes » ; une partie en difficulté « Toutes » alimente uniquement le général. Les résultats sont départagés par score, bonnes réponses, meilleure série puis rapidité et restent enregistrés dans le navigateur.

## Rangs et expérience

L’XP est réellement persistante. Elle est calculée à la fin de chaque partie selon les bonnes réponses, la meilleure série et les bonus propres au mode. La barre de progression indique l’XP restant avant le rang suivant.

| Rang | Titre | XP totale requise |
|---:|---|---:|
| 1 | Terrien | 0 |
| 2 | Disciple de Kamé Sennin | 1 500 |
| 3 | Guerrier Z | 5 000 |
| 4 | Saiyan | 12 000 |
| 5 | Super Saiyan | 25 000 |
| 6 | Super Saiyan God | 45 000 |
| 7 | Super Saiyan Blue | 75 000 |
| 8 | Ultra Instinct | 120 000 |
| 9 | Dieu de la Destruction | 180 000 |
| 10 | Ange | 260 000 |

## Banque de questions

La banque de `questions.js` est **rédigée à la main** : de vraies questions de quiz, des explications courtes et des leurres plausibles du même type, sans indice de capitalisation. Elle remplace l’ancienne banque de 10 000 questions générées automatiquement depuis le Wiki, jugée trop peu intéressante.

- Quatre difficultés : **facile** et **moyen** portent surtout sur Dragon Ball et Dragon Ball Z, Super apparaît à partir de moyen, GT seulement en difficile ou impossible (et c’est signalé dans la question).
- Six à huit catégories équilibrées ; le tirage de la Route répartit équitablement les catégories sélectionnées et évite deux réponses identiques dans une partie.
- Quelques questions « Qui est-ce ? » utilisent les six portraits locaux `assets/quiz-*.jpg`.
- Le nombre de questions affiché sur l’accueil et dans le pied de page est calculé à partir de la banque réelle (`QUIZ_META.count`) : il n’est jamais écrit en dur.

Après chaque réponse, le portrait local du personnage s’affiche s’il existe, sinon la Dragon Ball de l’emblème. Aucune image n’est chargée depuis Internet. Les anciens scripts de génération restent dans `tools/` pour mémoire, mais ne sont plus utilisés par le jeu.

## Calcul des points et de l’XP

```text
points de base = facile 100 • moyen 160 • difficile 240 • impossible 400
rapidité       = max(0, arrondi(120 − temps en secondes × 6))
série Route    = ×1 • ×1,2 dès 2 • ×1,4 dès 3 • ×1,6 dès 4 • ×2 dès 6 • ×2,5 dès 8 • ×3 à 10
XP de partie   = bonnes réponses × 12 + meilleure série × 3 + bonus du mode
```

Pour la Route du Saiyan, le bonus d’XP du mode ajoute `score ÷ 75` et `points rapides ÷ 25` en plus de la formule générale. Le Capsule Memory rapporte `score ÷ 8` XP (minimum 25). Un mini-jeu rapporte l’XP qu’il annonce, ou `score ÷ 10` (minimum 10) par défaut.

## Structure du projet

```text
dragon ball/
├── index.html             interface et écrans du jeu
├── styles.css             direction artistique principale
├── polish.css             finitions graphiques
├── gameplay.css           rangs, bonus et états de jeu
├── arcade.css             écran générique des mini-jeux
├── config.js              textes, rangs, portraits et clé de sauvegarde propres à Dragon Ball
├── questions.js           banque rédigée à la main
├── app.js                 moteur commun (identique dans Grand Line Quiz)
├── games/                 un fichier .js + .css par mini-jeu
│   ├── radar.*            Dragon Radar
│   ├── beam.*             Duel de Kamehameha
│   ├── chamber.*          Salle de l’Esprit et du Temps
│   └── budokai.*          Tenkaichi Budokai
├── README.md              documentation principale
├── HISTORIQUE_PROMPTS.md  historique des demandes utilisateur
├── SOURCES.md             crédits des images
├── tools/
│   └── arcade-harness.html  banc d’essai d’un mini-jeu (?game=<id>)
└── assets/
    ├── dragon-ball-flat.svg
    └── quiz-*.jpg
```

`app.js` est le même fichier dans les deux quiz : tout ce qui diffère (noms des modes, rangs, libellés, portraits, clé `localStorage` `dragonQuizStats`) est dans `config.js`. Chaque mini-jeu s’enregistre dans `window.QUIZ_GAMES` et reçoit du moteur un objet `ctx` (zone de jeu, questions, en-tête, minuteurs nettoyés automatiquement, fin de partie).

## Compatibilité et accessibilité

- Mise en page responsive pour ordinateur et mobile.
- La carte des statistiques d’accueil utilise trois colonnes centrées ; le nom du rang s’adapte à la largeur disponible et occupe une ligne dédiée sur petit écran afin de ne jamais dépasser.
- Navigation utilisable au clavier avec les contrôles natifs.
- Respect de `prefers-reduced-motion`.
- Images de questions accompagnées d’un texte alternatif.
- Aucun framework, tracker ou compte utilisateur. Aucune image distante.

## Règle de maintenance

Ce README fait partie du produit. Toute modification future d’un mode, d’un rang, d’un bonus, de la banque ou de la structure des fichiers doit être reportée ici au même moment afin que la documentation reste fidèle au jeu.

---

<div align="center">
  <strong>Monte ton Ki. Trouve les sept boules. Atteins le rang d’Ange.</strong>
</div>
