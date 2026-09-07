# Sources des visuels

Les six images de questions proviennent de la série « Weekly Character Showcase » du site officiel Dragon Ball. Elles restent la propriété de Bird Studio/Shueisha et de leurs ayants droit et servent ici de supports de quiz.

- Goku : https://en.dragon-ball-official.com/news/01_478.html
- Vegeta : https://en.dragon-ball-official.com/news/01_3929.html
- Bulma : https://en.dragon-ball-official.com/news/01_3933.html
- Freezer : https://en.dragon-ball-official.com/news/01_576.html
- Piccolo : https://en.dragon-ball-official.com/news/01_1178.html
- C-16 : https://en.dragon-ball-official.com/news/01_839.html

L’icône `dragon-ball-flat.svg` est une création originale réalisée pour ce projet ; elle ne provient pas de Flaticon.

Le fichier local `goku-kamehameha-slider-v2.png` est une illustration originale générée spécialement pour l’interface sur fond transparent. Aucune image n’a été téléchargée depuis Internet. Le rayon, son remplissage et sa légère pulsation sont produits en CSS.

## Documentation des questions

Des faits de la banque ont été recoupés avec les pages francophones suivantes :

- Accueil du Wiki : https://dragonball.fandom.com/fr/wiki/Dragon_Ball_Wiki
- Personnages : https://dragonball.fandom.com/fr/wiki/Catégorie:Personnages
- Fusion : https://dragonball.fandom.com/fr/wiki/Fusion
- Télékinésie : https://dragonball.fandom.com/fr/wiki/Télékinésie
- Ki et transformations : https://dragonball.fandom.com/fr/wiki/Ki
- Matérialisation : https://dragonball.fandom.com/fr/wiki/Matérialisation

La banque `wiki-bank.js` a été construite à partir des infobox et introductions de 1 992 articles accessibles via l’API MediaWiki du site. Chaque question conserve l’URL précise de sa fiche source dans ses données.

Le bloc **Histoire** exploite en plus les sections narratives des pages de chapitres et d’épisodes disponibles. Le générateur examine 713 titres potentiels de Dragon Ball, Dragon Ball Z et Dragon Ball Super, conserve les récits suffisamment détaillés, puis construit des questions sur l’ordre des scènes, les événements d’ouverture et de conclusion ainsi que leurs conséquences. Chaque phrase reste rattachée à la page Wiki exacte dont elle provient.

## Miniatures contextuelles

La banque référence également les URL de miniatures exposées par l’API MediaWiki du Wiki Dragon Ball. Aucune de ces images supplémentaires n’est téléchargée ni copiée dans le projet : le navigateur les charge directement depuis le domaine du Wiki, uniquement après la validation d’une réponse hors défi visuel. L’association cherche d’abord un personnage ou un élément nommé dans la réponse, puis dans l’énoncé, et utilise enfin l’image de la fiche source. Cette origine est conservée dans le champ `answerImageEntity` pour permettre son audit. L’icône locale `dragon-ball-flat.svg` sert de dernier recours.

- API utilisée : https://dragonball.fandom.com/fr/api.php
- Domaine des miniatures : https://static.wikia.nocookie.net/
- Questions disposant directement d’une miniature Wiki de correction : 9 958.
- Questions disposant actuellement d’une illustration ou d’un visuel de secours : 10 000 sur 10 000.
- Fichier d’image Wiki téléchargé dans le projet : aucun.
