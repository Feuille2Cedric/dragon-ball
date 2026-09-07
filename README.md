<div align="center">
  <img src="assets/dragon-ball-flat.svg" width="108" alt="Dragon Ball à quatre étoiles">

  # DRAGON QUIZ

  **10 000 défis • 6 modes de jeu • 10 rangs • cœur du jeu hors ligne**

  <p>Un quiz Dragon Ball en français, pensé comme une progression de combattant plutôt qu’une simple succession de QCM.</p>

  **[Jouer en ligne](https://feuille2cedric.github.io/dragon-ball/)**
</div>

---

## Lancer le jeu

Aucune installation n’est nécessaire. Le jeu et ses six illustrations locales fonctionnent hors ligne ; une connexion permet d’afficher les illustrations supplémentaires liées depuis le Wiki, sans les télécharger dans le dossier du projet.

1. Ouvrir `index.html` dans Chrome, Edge ou Firefox.
2. Choisir un mode et les univers voulus ; seuls les modes libres demandent une difficulté.
3. Répondre, utiliser les bonus et accumuler de l’XP.

L’écran de préparation propose **Tout sélectionner** et **Tout retirer** pour gérer rapidement les catégories. Le bouton **Réinitialiser les choix** réactive toutes les catégories, remet la difficulté sur « Toutes » et restaure une Route du Saiyan de 10 questions.

Les statistiques sont conservées dans le `localStorage` du navigateur. Elles restent donc sur l’appareil et le navigateur utilisés.

## Modes de jeu

| Mode | Règles | Particularité |
|---|---|---|
| 🐉 **La Route du Saiyan** | De 5 à 50 questions avec une jauge, univers et difficulté personnalisables | Série multiplicatrice, rapidité continue, trois bonus et Top 10 local |
| ⚡ **Kaioken Rush** | 60 secondes, seulement deux réponses par duel, bonne réponse `+3 s`, erreur `−4 s` | Le Kaioken monte tous les 3 succès consécutifs jusqu’à `×4`, puis retombe à `×1` à la première erreur |
| 🏟️ **Tournoi du Pouvoir** | 12 adversaires, 5 PV et difficulté progressive de facile à impossible | Avant chaque question : Offensive (`×2`, erreur `−2 PV`), Équilibre (`×1`, erreur `−1 PV`) ou Clairvoyance (un choix retiré, `×0,7`) |
| 🔮 **Shenron du jour** | 7 questions déterminées par la date : 2 faciles, 2 moyennes, 2 difficiles et 1 impossible | Même parcours toute la journée ; chaque succès révèle une Dragon Ball |
| ⚖️ **Scouter Vrai / Faux** | 15 affirmations, sans chronomètre, trois erreurs autorisées | Le Scouter propose une réponse qu’il faut valider ou rejeter ; aucun QCM à quatre choix |
| 🧠 **Capsule Memory 1V1** | De 6 à 12 paires cachées selon la difficulté, deux joueurs sur le même appareil | La difficulté modifie le contenu, la taille du plateau et la valeur des paires |

Chaque mode possède désormais sa propre sélection de questions et sa propre condition de fin. Le Kaioken fabrique des duels à deux choix, le Scouter transforme les faits en affirmations, le Tournoi impose une échelle de difficulté et une décision tactique, tandis que Shenron construit un parcours quotidien ascendant.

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

Ces trois bonus sont réservés à La Route du Saiyan. Les autres modes utilisent leurs propres mécaniques.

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

La banque expose exactement **10 000 entrées distinctes** dans `wiki-bank.js`. Le fichier contient littéralement 10 000 lignes d’objets-question et **10 000 formulations uniques**. Elle comprend 6 défis visuels locaux et **3 820 questions narratives** : 73 scènes rédigées manuellement et 3 747 questions construites depuis les sections « Histoire » des chapitres et épisodes du Wiki. Parmi elles, 761 proviennent de récits de chapitres et 2 986 de récits d’épisodes.

La base couvre notamment :

- Dragon Ball, Dragon Ball Z, Dragon Ball Super et Dragon Ball GT ;
- films, personnages, familles et organisations ;
- techniques, transformations, objets, planètes et cosmologie ;
- une catégorie **Histoire** consacrée aux combats, décisions, sacrifices, transformations et conséquences du récit ;
- quatre difficultés réellement alimentées : facile, moyen, difficile et impossible ;
- questions illustrées à partir de visuels officiels.

Le générateur parcourt 1 992 articles consacrés aux personnages, techniques, transformations, lieux, objets, planètes, sagas, peuples, organisations, tournois, épisodes, chapitres, armes et divinités. Il exploite les champs structurés des infobox — race, origine, première apparition, utilisateur, créateur, type, entourage, chronologie des sagas — ainsi que des indices tirés des introductions.

Les mauvaises réponses proviennent toujours du même champ et de la même famille de pages : une race est comparée à d’autres races, une première apparition à d’autres premières apparitions et une technique à d’autres techniques. Le jeu contrôle au chargement le total de 10 000 et l’unicité de chaque signature.

Le tirage est également équilibré par réponse dans **tous les modes**. Les 242 fiches qui peuvent mener à « Buku Jutsu » ou « Bukû Jutsu » sont conservées comme faits distincts, mais elles ne comptent plus comme 242 chances séparées d’être tirées : une seule variante représente cette réponse dans une partie, et aucune réponse factuelle ne peut revenir deux fois pendant la même manche. Capsule Memory effectue un second contrôle juste avant de construire les tuiles.

Répartition imposée : **3 000 faciles**, **3 000 moyennes**, **2 000 difficiles** et **2 000 impossibles**. Un score de complexité privilégie les personnages connus, images, races et objets dans les premiers niveaux ; les premières apparitions, chapitres, chronologies et détails obscurs alimentent les niveaux supérieurs.

Les niveaux sont verrouillés série par série. Les **3 000 questions faciles** proviennent exclusivement de **Dragon Ball et Dragon Ball Z** : Dragon Ball Super, GT, Daima, films, jeux et œuvres promotionnelles y sont interdits. Les **3 000 questions moyennes** peuvent utiliser **Dragon Ball, Dragon Ball Z et Dragon Ball Super**, mais rien d’autre. Les niveaux difficile et impossible peuvent parcourir tout l’univers étendu. Au total, **2 234 questions** non rattachées aux trois séries principales possèdent en plus un plancher difficile contrôlé au chargement.

Le niveau facile refuse désormais les premières apparitions, numéros de chapitres ou d’épisodes, origines de noms, entourages, statuts, créateurs et longues descriptions : les **3 000 questions faciles** ont été entièrement reclassées avec cette règle. Lors d’une partie moyenne, un second filtre écarte également les questions encyclopédiques les plus pointues et les énoncés excessivement longs. Ce même filtre s’applique aux étapes facile et moyen des modes à difficulté progressive.

Cette règle encyclopédique ne s’applique pas aux formulations narratives de la catégorie Histoire : les mots « chapitre » et « épisode » y décrivent une scène et ne bloquent donc pas le chargement du jeu. Les contrôles de banque s’exécutent avant l’initialisation des boutons afin qu’une donnée réellement invalide soit signalée sans masquer une question narrative valide.

Le tirage jouable donne maintenant accès aux **3 000 questions faciles distinctes**, sans liste cachée ni réduction du catalogue. Elles proviennent toutes exclusivement de Dragon Ball et Dragon Ball Z. Parmi elles, **1 126 scènes narratives** trop scolaires ont été converties en questions de lecture plus directes : un personnage connu est masqué dans une scène et doit être retrouvé parmi quatre noms. Les détails de publication, longues questions, entourages et autres formulations bloquées par le contrôle de niveau ont été retirés du tirage facile. Le script [`tools/recalibrate_easy_bank.py`](tools/recalibrate_easy_bank.py) permet de reproduire cette sélection sans télécharger d’image. En **Moyen**, les 3 000 entrées étiquetées moyen sont également accessibles. **Toutes les difficultés affichent toujours quatre propositions** : le niveau dépend uniquement de la connaissance demandée et non du nombre de choix.

Les énoncés ne mentionnent jamais « d’après le Wiki » : la source exacte reste attachée aux données sans alourdir la formulation affichée.

Les propositions ne sont jamais répétées dans le texte de la question : elles apparaissent uniquement dans les quatre boutons de réponse. Les images utilisent leur ratio naturel, restent entièrement visibles et ne sont jamais recadrées.

Les énoncés très longs adaptent automatiquement leur taille de texte. Après validation, les **10 000 questions peuvent afficher une illustration contextuelle** : 9 958 utilisent une miniature distante du Wiki et 42 un visuel local ou l’icône Dragon Ball de secours. Le moteur cherche les noms dans la réponse puis dans l’énoncé ; lorsqu’un personnage est détecté, son portrait est prioritaire. Les termes ambigus détectés dans des expressions ordinaires sont exclus.

Les six portraits locaux servent toujours pour Son Goku, Vegeta, Bulma, Freezer, Piccolo et C-16 ; les autres images sont chargées à la demande depuis leurs URL Wiki, sans copie locale. **Aucune image n’apparaît dans les propositions.** Une image est montrée avant la réponse uniquement pour les 6 questions qui en ont réellement besoin. Pour toutes les autres, le portrait ou le visuel contextuel apparaît sous la correction, seulement après validation.

La Route du Saiyan réserve jusqu’à **4 questions sur 10** à la catégorie Histoire lorsqu’elle est sélectionnée. Le niveau Facile comprend désormais **1 148 questions d’histoire**, dont 1 126 scènes à personnage masqué et 22 scènes iconiques rédigées directement. Les questions narratives restantes sont réparties dans les niveaux supérieurs. Aucune scène de Dragon Ball Super ne peut entrer en facile.

Certaines informations ont été recoupées avec le [Wiki Dragon Ball francophone](https://dragonball.fandom.com/fr/wiki/Dragon_Ball_Wiki), notamment ses listes de personnages, techniques et éléments d’univers. Les crédits des illustrations figurent dans [`SOURCES.md`](SOURCES.md).

## Calcul des points et de l’XP

```text
points de base = facile 100 • moyen 160 • difficile 240 • impossible 400
rapidité       = max(0, arrondi(120 − temps en secondes × 6))
série Route    = ×1 • ×1,2 dès 2 • ×1,4 dès 3 • ×1,6 dès 4 • ×2 dès 6 • ×2,5 dès 8 • ×3 à 10
XP de partie   = bonnes réponses × 12 + meilleure série × 3 + bonus du mode
```

Pour la Route du Saiyan, le bonus d’XP du mode ajoute `score ÷ 75` et `points rapides ÷ 25` en plus de la formule générale. Le Kaioken Rush ajoute un multiplicateur progressif jusqu’à `×4`. Le Tournoi applique le multiplicateur de la tactique choisie. Terminer les sept questions du défi quotidien rapporte un bonus de 250 XP.

## Structure du projet

```text
dragon ball/
├── index.html             interface et écrans du jeu
├── styles.css             direction artistique principale
├── polish.css             finitions graphiques
├── gameplay.css           rangs, bonus et états de jeu
├── app.js                 modes, score, XP et sauvegarde
├── questions.js           validation et publication de la banque
├── wiki-bank.js           10 000 objets-question, un par ligne
├── README.md              documentation principale
├── HISTORIQUE_PROMPTS.md  historique des demandes utilisateur
├── SOURCES.md             crédits des images
├── tools/
│   └── build_wiki_bank.py régénérateur de la banque Wiki
└── assets/
    ├── dragon-ball-flat.svg
    └── quiz-*.jpg
```

## Compatibilité et accessibilité

- Mise en page responsive pour ordinateur et mobile.
- La carte des statistiques d’accueil utilise trois colonnes centrées ; le nom du rang s’adapte à la largeur disponible et occupe une ligne dédiée sur petit écran afin de ne jamais dépasser.
- Navigation utilisable au clavier avec les contrôles natifs.
- Respect de `prefers-reduced-motion`.
- Images de questions accompagnées d’un texte alternatif.
- Aucun framework, tracker ou compte utilisateur. Les miniatures distantes sont chargées directement depuis leurs URL Wiki et ne sont jamais téléchargées dans le projet ; le jeu reste utilisable avec l’icône locale de secours lorsqu’elles ne répondent pas.

## Règle de maintenance

Ce README fait partie du produit. Toute modification future d’un mode, d’un rang, d’un bonus, de la banque ou de la structure des fichiers doit être reportée ici au même moment afin que la documentation reste fidèle au jeu.

---

<div align="center">
  <strong>Monte ton Ki. Trouve les sept boules. Atteins le rang d’Ange.</strong>
</div>
