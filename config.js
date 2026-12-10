/* Configuration propre à Dragon Quiz (Dragon Ball).
   Le moteur app.js est commun aux deux applications : tout ce qui diffère est ici. */
window.QUIZ_CONFIG={
  app:"dragon-ball",
  // Clé historique : ne pas changer, sinon les joueurs perdent XP, rangs et classements.
  storageKey:"dragonQuizStats",
  modes:{
    classic:{name:"La Route du Saiyan"},
    memory:{name:"Capsule Memory"}
  },
  ranks:[
    {xp:0,name:"Terrien"},{xp:1500,name:"Disciple de Kamé Sennin"},{xp:5000,name:"Guerrier Z"},
    {xp:12000,name:"Saiyan"},{xp:25000,name:"Super Saiyan"},{xp:45000,name:"Super Saiyan God"},
    {xp:75000,name:"Super Saiyan Blue"},{xp:120000,name:"Ultra Instinct"},{xp:180000,name:"Dieu de la Destruction"},{xp:260000,name:"Ange"}
  ],
  // Portraits locaux affichés après une réponse et sur les tuiles réponse du Memory (clé = réponse exacte).
  portraits:{
    "Son Goku":"assets/quiz-goku.jpg",Goku:"assets/quiz-goku.jpg",Vegeta:"assets/quiz-vegeta.jpg",Bulma:"assets/quiz-bulma.jpg",
    Freezer:"assets/quiz-frieza.jpg","Freezer première forme":"assets/quiz-frieza.jpg",Piccolo:"assets/quiz-piccolo.jpg","C-16":"assets/quiz-c16.jpg","Android 16":"assets/quiz-c16.jpg"
  },
  // Image de repli de la révélation après réponse.
  fallbackImage:"assets/dragon-ball-flat.svg",
  labels:{
    hero:"{count} questions écrites à la main sur Dragon Ball, Z, Super et GT — plus quatre mini-jeux pour faire exploser ton Ki.",
    maxRank:"Rang maximal atteint — ton Ki est absolu !",
    leaderboardButton:"CLASSEMENT ROUTE DU SAIYAN",
    leaderboardTitle:"Route du Saiyan — Top 10",
    placementTitle:"CLASSEMENT ROUTE DU SAIYAN",
    memoryHead:"Capsule Memory",
    notEnough:"{mode} exige {count} questions. Sélectionne davantage de catégories ou une autre difficulté.",
    arcadeErrorTitle:"Oups, ce jeu a été pulvérisé !",
    doubleBonus:"Double Ki",
    powerups:{fifty:"⚡ 50/50",skip:"☁️ Esquive",double:"🔥 Double Ki"}
  },
  results:{
    // [précision minimale en %, titre] du meilleur au moins bon.
    tiers:[[90,"Niveau divin !"],[70,"Puissance Saiyan !"],[45,"Beau combat !"],[0,"Continue l’entraînement !"]]
  }
};
