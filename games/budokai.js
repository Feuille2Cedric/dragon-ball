/* =====================================================================
   TENKAICHI BUDOKAI — « Qui l'emporte ? »
   Tableau à élimination (quarts → demies → finale) × 3 tableaux.
   Chaque match = un vrai combat canon (DB, DBZ, DBS) : le joueur MISE
   1 à 3 points de Ki sur le vainqueur canon, en 10 secondes maximum.
   Juste = mise doublée (+mise), faux = mise perdue (−mise). 10 Ki au départ, 0 Ki = éliminé.
   Des « matchs surprise » (le favori a mordu la poussière) se cachent
   dans chaque tableau : gains doublés pour qui flaire le piège.
   ===================================================================== */
(function () {
  "use strict";

  /* ---------- Repli : emoji + couleur de médaillon ---------- */
  const F = {
    "Son Goku": ["☁️", "#ff8a00"], "Vegeta": ["👑", "#2f62d8"], "Son Gohan": ["📚", "#8a4bd6"],
    "Ma Junior": ["🧘", "#2f9e57"], "Piccolo Daimao": ["👹", "#1f7a43"], "Krilin": ["🥚", "#e0702a"],
    "Yamcha": ["🐺", "#c2512b"], "Ten Shin Han": ["👁️", "#3c8f6a"], "Jackie Chun": ["🐢", "#7a5a3a"],
    "Kame Sennin": ["🐢", "#3f7d3a"], "Nam": ["💧", "#2b7fb8"], "Bacterian": ["🦨", "#6b7a3a"],
    "Giran": ["🦖", "#4f8a3a"], "Chichi": ["💐", "#c23b6a"], "Tao Pai Pai": ["🎯", "#b03a3a"],
    "Tao Pai Pai (cyborg)": ["🦾", "#8a3a3a"], "Shen": ["✨", "#5a6fb0"], "Tambourine": ["🦇", "#5b3a8a"],
    "Raditz": ["🦹", "#4a3a6a"], "Nappa": ["💪", "#7a6a3a"], "Dodoria": ["🐡", "#c25a8a"],
    "Zabon": ["💎", "#2a8a8a"], "Kiwi": ["🥝", "#5a8a2a"], "Reacum": ["🦬", "#b0503a"],
    "Barta": ["💨", "#3a5ab0"], "Guldo": ["⏱️", "#4f9a5a"], "Freezer": ["❄️", "#8a5ac2"],
    "Freezer (cyborg)": ["⚙️", "#6a5a8a"], "Trunks (du futur)": ["⚔️", "#6a4ab0"], "C-19": ["🤖", "#8a8a9a"],
    "C-18": ["💠", "#3a8ac2"], "Cell": ["🦗", "#3f8a3a"], "Mr Satan": ["🏆", "#c28a2a"],
    "Trunks": ["💜", "#7a4ac2"], "Son Goten": ["🌟", "#e08a2a"], "Majin Boo": ["🍬", "#e06aa0"],
    "Majin Boo (forme originelle)": ["😈", "#c24a7a"], "Dabra": ["🔱", "#a02a3a"], "Pui Pui": ["🌀", "#5a7a3a"],
    "Yakon": ["🌑", "#3a3a5a"], "Majin Vegeta": ["Ⓜ️", "#2a3ab0"], "Beerus": ["😼", "#7a3ac2"],
    "Botamo": ["🐻", "#c29a3a"], "Frost": ["🧊", "#3aa0c2"], "Cabba": ["⭐", "#2a6ac2"],
    "Hit": ["⏳", "#6a2a8a"], "Magetta": ["🌋", "#7a7a8a"], "Toppo": ["⚖️", "#b03a2a"],
    "Jiren": ["🔴", "#c22a2a"], "Kefla": ["💚", "#2ab06a"], "Cell Max": ["👾", "#c23a3a"],
    "Moro": ["🐐", "#5a5a6a"]
  };

  /* ---------- Portraits : wiki fan français Dragon Ball (lien direct, sans referrer) ----------
     Clé « Nom#variante » pour adapter le portrait à l'époque du combat. */
  const IMG_BASE = "https://static.wikia.nocookie.net/dragonball/images/";
  const IMG = {
    "Son Goku": "9/92/Gok%C3%BB_%28adulte%29.png/revision/latest?cb=20170801234801&path-prefix=fr",
    "Vegeta": "2/2d/Design_de_Vegeta_%28Broly%2C_le_film%29.png/revision/latest/scale-to-width-down/152?cb=20181202185058&path-prefix=fr",
    "Son Gohan": "7/7f/Son_Gohan_%28Armure_de_Combat%29_%28Saga_de_Cell%29_%28Artwork%29.png/revision/latest/scale-to-width-down/400?cb=20241207235104&path-prefix=fr",
    "Ma Junior": "b/b1/Piccolo_%28Artwork_DBS_Broly%29.png/revision/latest/scale-to-width-down/400?cb=20181202182035&path-prefix=fr",
    "Piccolo Daimao": "e/e3/Old_Piccolo.png/revision/latest/scale-to-width-down/227?cb=20200917104920&path-prefix=fr",
    "Krilin": "9/94/Kid_Krilin_-_DB_Training_with_Mutenroshi.png/revision/latest/scale-to-width-down/375?cb=20170811004526&path-prefix=fr",
    "Yamcha": "b/bb/Yamcha_saga23%C3%A8metenkaishibudokai.png/revision/latest/scale-to-width-down/400?cb=20180127133857&path-prefix=fr",
    "Ten Shin Han": "3/30/Dragon_Ball_Ten_Shin_Han.png/revision/latest/scale-to-width-down/400?cb=20170905192849&path-prefix=fr",
    "Jackie Chun": "5/59/Jackie_chun_master_roshi_render_by_tattydesigns-d59kcpn.png/revision/latest/scale-to-width-down/295?cb=20171219120814&path-prefix=fr",
    "Kame Sennin": "a/a2/Master_Roshi_Anime.jpg/revision/latest?cb=20170731182653&path-prefix=fr",
    "Nam": "2/27/Namm.png/revision/latest/scale-to-width-down/145?cb=20171219115737&path-prefix=fr",
    "Bacterian": "5/5f/Bacterie.jpg/revision/latest?cb=20150601235433&path-prefix=fr",
    "Giran": "d/d3/Girann.png/revision/latest/scale-to-width-down/400?cb=20171219120238&path-prefix=fr",
    "Chichi": "9/9a/Chi-jeune_femme.png/revision/latest/scale-to-width-down/400?cb=20170910190347&path-prefix=fr",
    "Tao Pai Pai": "3/3c/Tao_Pai_Pai_Trans.png/revision/latest/scale-to-width-down/141?cb=20170924172913&path-prefix=fr",
    "Shen": "9/94/Shen_Artwork.png/revision/latest/scale-to-width-down/315?cb=20171221193915&path-prefix=fr",
    "Tambourine": "a/a7/Pandereta_by_alexiscabo1-d9a2e4u.png/revision/latest/scale-to-width-down/350?cb=20171217111507&path-prefix=fr",
    "Raditz": "4/43/Raditz_HD.png/revision/latest/scale-to-width-down/223?cb=20170917203731&path-prefix=fr",
    "Nappa": "c/c1/Nappa.png/revision/latest/scale-to-width-down/400?cb=20150704144819&path-prefix=fr",
    "Dodoria": "f/f8/F3e828092eb76962d68504ca5f626b29.png/revision/latest/scale-to-width-down/300?cb=20170901150933&path-prefix=fr",
    "Zabon": "b/b1/Zarbon05.png/revision/latest/scale-to-width-down/355?cb=20170901144259&path-prefix=fr",
    "Kiwi": "1/1e/Kiwi_Trans.png/revision/latest/scale-to-width-down/228?cb=20171217203215&path-prefix=fr",
    "Reacum": "c/c5/Reacum2.png/revision/latest/scale-to-width-down/241?cb=20170728160724&path-prefix=fr",
    "Barta": "7/73/Burta.png/revision/latest/scale-to-width-down/236?cb=20170728155159&path-prefix=fr",
    "Guldo": "7/7a/Ghourd2.png/revision/latest/scale-to-width-down/339?cb=20170728160056&path-prefix=fr",
    "Freezer": "0/06/FreezerFinal.png/revision/latest/scale-to-width-down/400?cb=20150608000800&path-prefix=fr",
    "Trunks (du futur)": "6/65/Trunks_du_Futur_%28DBS%29.png/revision/latest/scale-to-width-down/156?cb=20170505142443&path-prefix=fr",
    "C-19": "2/21/E48e4b12345b6074850706bcc048f14ecad5da69_hq.jpg/revision/latest/scale-to-width-down/288?cb=20170813152740&path-prefix=fr",
    "C-18": "d/d3/N%C2%B018_%28Super_Hero%29_%28Artwork%29.png/revision/latest/scale-to-width-down/103?cb=20220307172346&path-prefix=fr",
    "Cell": "9/94/Cell_%28Forme_parfaite%29.png/revision/latest/scale-to-width-down/400?cb=20190217200359&path-prefix=fr",
    "Mr Satan": "d/d1/Mr_Satan_Artwork.png/revision/latest/scale-to-width-down/300?cb=20170904190549&path-prefix=fr",
    "Trunks": "a/a6/Trunks_%28enfant%29.png/revision/latest?cb=20200524152634&path-prefix=fr",
    "Son Goten": "3/31/Son_Goten_%28Artwork%29.png/revision/latest?cb=20170725141846&path-prefix=fr",
    "Majin Boo": "3/3f/Majin_Boo_gros_%28artwork_Dokkan%29.png/revision/latest/scale-to-width-down/301?cb=20201119110926&path-prefix=fr",
    "Majin Boo (forme originelle)": "6/69/Boo_original_form.png/revision/latest/scale-to-width-down/379?cb=20170710180512&path-prefix=fr",
    "Dabra": "3/39/Dabra.png/revision/latest/scale-to-width-down/235?cb=20170913211826&path-prefix=fr",
    "Pui Pui": "0/07/Puipui.png/revision/latest/scale-to-width-down/357?cb=20130527175529&path-prefix=fr",
    "Yakon": "0/06/Yakon.jpg/revision/latest/scale-to-width-down/400?cb=20130527191105&path-prefix=fr",
    "Beerus": "9/93/Beerus-original-design.png/revision/latest/scale-to-width-down/177?cb=20170609222229&path-prefix=fr",
    "Botamo": "5/57/Botamo2.png/revision/latest/scale-to-width-down/307?cb=20170609201809&path-prefix=fr",
    "Frost": "c/c8/Frost2.png/revision/latest/scale-to-width-down/242?cb=20170609201913&path-prefix=fr",
    "Cabba": "d/d0/Cabba.png/revision/latest/scale-to-width-down/129?cb=20170609202112&path-prefix=fr",
    "Hit": "c/cd/Hit5.png/revision/latest/scale-to-width-down/133?cb=20170609205039&path-prefix=fr",
    "Magetta": "0/06/Dbs_magetta.png/revision/latest/scale-to-width-down/358?cb=20171016222739&path-prefix=fr",
    "Toppo": "4/4e/Toppo.png/revision/latest/scale-to-width-down/389?cb=20170217142925&path-prefix=fr",
    "Jiren": "9/9c/Jiren.png/revision/latest/scale-to-width-down/192?cb=20170414155641&path-prefix=fr",
    "Kefla": "e/ec/Kafla_Render.png/revision/latest/scale-to-width-down/154?cb=20171116195503&path-prefix=fr",
    "Cell Max": "d/da/Cell_Max_%28Artwork%29.png/revision/latest/scale-to-width-down/400?cb=20220820151139&path-prefix=fr",
    "Moro": "a/a2/Moro_artwork.png/revision/latest?cb=20200411161257&path-prefix=fr",
    "Son Goku#DB": "d/d3/KidGokuBlueGi.png/revision/latest/scale-to-width-down/400?cb=20230530080853&path-prefix=fr",
    "Son Goku#ado": "d/d1/Gok%C3%BB_%28ado%29.png/revision/latest?cb=20170801235000&path-prefix=fr",
    "Freezer (cyborg)": "d/d7/MechaFreezer.png/revision/latest/scale-to-width-down/400?cb=20150608002803&path-prefix=fr",
    "Majin Vegeta": "3/3c/Majin_Vegeta.png/revision/latest/scale-to-width-down/400?cb=20210915154240&path-prefix=fr",
    "Son Gohan#SH": "6/6f/Ultimate_Son_Gohan_%28Super_Hero%29_%28Artwork%29.png/revision/latest/scale-to-width-down/400?cb=20211218162554&path-prefix=fr",
    "Vegeta#Z": "c/c0/Vegeta_frieza_saga.png/revision/latest/scale-to-width-down/400?cb=20170802014227&path-prefix=fr",
    "Tao Pai Pai (cyborg)": "0/0f/Tao_Pai_Pai_dans_Z.png/revision/latest/scale-to-width-down/400?cb=20150702195241&path-prefix=fr",
    "Krilin#Z": "3/3f/Kuririn_%28Saga_de_Freezer%29_%28Artwork_02%29.png/revision/latest/scale-to-width-down/400?cb=20211120140444&path-prefix=fr"
  };

  /* ---------- Combats canon (vainqueur = w) ----------
     t = tier (1 incontournables, 2 fans, 3 pointus) ; c = contexte ; s = série ; r = récit
     u = 1 : match surprise (le favori — héros ou légende — a perdu). */
  const FIGHTS = [
    // ===== Dragon Ball =====
    { a: "Son Goku", b: "Jackie Chun", w: "Jackie Chun", t: 1, s: "Dragon Ball", c: "Finale du 21e Tenkaichi Budokai",
      r: "Kame Sennin, caché sous le nom de Jackie Chun, va jusqu'à détruire la lune pour calmer l'Oozaru, puis l'emporte de justesse." },
    { a: "Son Goku", b: "Nam", w: "Son Goku", t: 3, s: "Dragon Ball", c: "Demi-finale du 21e Tenkaichi Budokai",
      r: "Goku vient à bout de Nam, venu gagner la prime pour sauver son village de la sécheresse, et file en finale." },
    { a: "Krilin", b: "Jackie Chun", w: "Jackie Chun", t: 3, s: "Dragon Ball", c: "Demi-finale du 21e Tenkaichi Budokai",
      r: "Krilin ignore qu'il affronte son propre maître déguisé : Jackie Chun prend le dessus et l'élimine." },
    { a: "Krilin", b: "Bacterian", w: "Krilin", t: 2, s: "Dragon Ball", c: "Quart de finale du 21e Tenkaichi Budokai",
      r: "Bacterian mise tout sur son odeur pestilentielle… mais Krilin n'a pas de nez ! Victoire nette du petit moine." },
    { a: "Yamcha", b: "Jackie Chun", w: "Jackie Chun", t: 2, s: "Dragon Ball", c: "Quart de finale du 21e Tenkaichi Budokai",
      r: "Jackie Chun ne laisse aucune chance à Yamcha, sorti dès son premier match du tournoi." },
    { a: "Son Goku", b: "Giran", w: "Son Goku", t: 3, s: "Dragon Ball", c: "Quart de finale du 21e Tenkaichi Budokai",
      r: "Ligoté par le chewing-gum du monstre ailé, Goku se libère et finit par faire sortir Giran du ring." },
    { a: "Son Goku", b: "Ten Shin Han", w: "Ten Shin Han", t: 1, s: "Dragon Ball", c: "Finale du 22e Tenkaichi Budokai",
      r: "Finale au millimètre : les deux tombent hors du ring, mais Goku touche le sol une fraction de seconde avant." },
    { a: "Yamcha", b: "Ten Shin Han", w: "Ten Shin Han", t: 2, s: "Dragon Ball", c: "Quart de finale du 22e Tenkaichi Budokai",
      r: "Ten Shin Han, élève de l'école de la Grue, domine Yamcha et lui brise la jambe." },
    { a: "Son Goku", b: "Ma Junior", w: "Son Goku", t: 1, s: "Dragon Ball", c: "Finale du 23e Tenkaichi Budokai",
      r: "Après un combat titanesque, Goku terrasse le fils de Piccolo Daimao et remporte enfin le Tenkaichi Budokai !" },
    { a: "Son Goku", b: "Chichi", w: "Son Goku", t: 1, s: "Dragon Ball", c: "Quart de finale du 23e Tenkaichi Budokai",
      r: "Goku sort Chichi du ring… et tient la promesse faite enfant : il accepte de l'épouser !" },
    { a: "Krilin", b: "Ma Junior", w: "Ma Junior", t: 2, s: "Dragon Ball", c: "Quart de finale du 23e Tenkaichi Budokai",
      r: "Krilin tente sa chance, mais Ma Junior est d'un tout autre calibre et poursuit sa route vers la finale." },
    { a: "Ten Shin Han", b: "Tao Pai Pai (cyborg)", w: "Ten Shin Han", t: 2, s: "Dragon Ball", c: "Quart de finale du 23e Tenkaichi Budokai",
      r: "Revenu en cyborg pour se venger, Tao Pai Pai est corrigé par son ancien élève Ten Shin Han." },
    { a: "Yamcha", b: "Shen", w: "Shen", t: 3, s: "Dragon Ball", c: "Quart de finale du 23e Tenkaichi Budokai",
      r: "Derrière le mystérieux Shen se cache le Tout-Puissant (Kami-sama), qui élimine Yamcha sans forcer." },
    { a: "Son Goku", b: "Tao Pai Pai", w: "Tao Pai Pai", t: 2, s: "Dragon Ball", c: "Premier duel — Saga du Ruban Rouge",
      r: "Le tueur à gages laisse Goku pour mort ; seule la Dragon Ball rangée dans son kimono lui sauve la vie." },
    { a: "Son Goku", b: "Tao Pai Pai", w: "Son Goku", t: 1, s: "Dragon Ball", c: "La revanche — Saga du Ruban Rouge",
      r: "Entraîné à la tour de Karin, Goku prend sa revanche et Tao Pai Pai saute avec sa propre grenade." },
    { a: "Son Goku", b: "Tambourine", w: "Son Goku", t: 2, s: "Dragon Ball", c: "Saga Piccolo Daimao",
      r: "Goku venge la mort de Krilin en faisant payer Tambourine, le démon qui l'avait assassiné." },
    { a: "Kame Sennin", b: "Piccolo Daimao", w: "Piccolo Daimao", t: 2, s: "Dragon Ball", c: "Saga Piccolo Daimao",
      r: "Kame Sennin lance le Mafuba mais manque de peu le récipient… et y laisse la vie." },
    { a: "Son Goku", b: "Piccolo Daimao", w: "Son Goku", t: 1, s: "Dragon Ball", c: "Duel final — Saga Piccolo Daimao",
      r: "Goku se propulse et transperce Piccolo Daimao de part en part : le roi des démons est vaincu." },

    // ===== Dragon Ball Z =====
    { a: "Son Goku", b: "Raditz", w: "Raditz", t: 2, s: "Dragon Ball Z", c: "Premier affrontement — Saga Saiyan",
      r: "Raditz terrasse son petit frère d'un simple coup de genou et enlève le petit Gohan." },
    { a: "Son Goku", b: "Nappa", w: "Son Goku", t: 1, s: "Dragon Ball Z", c: "Saga Saiyan",
      r: "De retour de chez Kaio, Goku met Nappa hors de combat… avant que Vegeta n'achève lui-même son acolyte." },
    { a: "Ten Shin Han", b: "Nappa", w: "Nappa", t: 2, s: "Dragon Ball Z", c: "Saga Saiyan",
      r: "Ten Shin Han perd un bras face au colosse, puis succombe après un ultime Kikoho." },
    { a: "Vegeta", b: "Dodoria", w: "Vegeta", t: 3, s: "Dragon Ball Z", c: "Saga Freezer (Namek)",
      r: "Vegeta trahit Freezer et élimine sans pitié son sbire Dodoria." },
    { a: "Vegeta", b: "Zabon", w: "Vegeta", t: 2, s: "Dragon Ball Z", c: "La revanche — Saga Freezer (Namek)",
      r: "Guéri et plus fort après sa première défaite, Vegeta règle définitivement son compte à Zabon." },
    { a: "Vegeta", b: "Kiwi", w: "Vegeta", t: 3, s: "Dragon Ball Z", c: "Saga Freezer (Namek)",
      r: "Vegeta pulvérise Kiwi, vieux rival au sein de l'armée de Freezer, dès leur arrivée sur Namek." },
    { a: "Son Goku", b: "Reacum", w: "Son Goku", t: 2, s: "Dragon Ball Z", c: "Commando Ginyu — Saga Freezer",
      r: "Goku débarque sur Namek et met Reacum K.O. d'un seul coup." },
    { a: "Son Goku", b: "Barta", w: "Son Goku", t: 3, s: "Dragon Ball Z", c: "Commando Ginyu — Saga Freezer",
      r: "Le « plus rapide de l'univers » ne parvient jamais à toucher Goku, qui l'assomme sans peine." },
    { a: "Vegeta", b: "Guldo", w: "Vegeta", t: 2, s: "Dragon Ball Z", c: "Commando Ginyu — Saga Freezer",
      r: "Guldo a beau figer le temps, Vegeta surgit et l'élimine d'un geste." },
    { a: "Vegeta", b: "Freezer", w: "Freezer", t: 1, s: "Dragon Ball Z", c: "Saga Freezer (Namek)",
      r: "Dans sa forme ultime, Freezer humilie Vegeta avant de l'achever d'un rayon." },
    { a: "Son Goku", b: "Freezer", w: "Son Goku", t: 1, s: "Dragon Ball Z", c: "Duel final — Saga Freezer (Namek)",
      r: "La mort de Krilin éveille le Super Saiyan légendaire : Goku domine Freezer sur une Namek qui explose." },
    { a: "Trunks (du futur)", b: "Freezer (cyborg)", w: "Trunks (du futur)", t: 1, s: "Dragon Ball Z", c: "Retour de Freezer sur Terre",
      r: "Un mystérieux jeune homme se transforme en Super Saiyan et découpe Freezer d'un coup d'épée." },
    { a: "Vegeta", b: "C-19", w: "Vegeta", t: 2, s: "Dragon Ball Z", c: "Saga des cyborgs",
      r: "Fraîchement devenu Super Saiyan, Vegeta arrache les bras de C-19 et le détruit." },
    { a: "Vegeta", b: "C-18", w: "C-18", t: 2, s: "Dragon Ball Z", c: "Saga des cyborgs",
      r: "Le prince arrogant tombe de haut : C-18 lui brise le bras et le met au tapis." },
    { a: "Son Gohan", b: "Cell", w: "Son Gohan", t: 1, s: "Dragon Ball Z", c: "Jeux de Cell — duel final",
      r: "Super Saiyan 2, porté par l'esprit de son père, Gohan pulvérise Cell dans un Kamehameha monumental." },
    { a: "Mr Satan", b: "Cell", w: "Cell", t: 1, s: "Dragon Ball Z", c: "Jeux de Cell",
      r: "Le champion du monde fonce… et Cell l'envoie s'écraser contre une falaise d'un simple revers." },
    { a: "Trunks", b: "Son Goten", w: "Trunks", t: 1, s: "Dragon Ball Z", c: "Finale junior du 25e Tenkaichi Budokai",
      r: "Les deux petits Super Saiyan font le spectacle, mais c'est Trunks qui remporte le tournoi junior." },
    { a: "Majin Boo", b: "Dabra", w: "Majin Boo", t: 2, s: "Dragon Ball Z", c: "Saga Majin Boo",
      r: "Boo transforme le roi des démons Dabra en biscuit… et le croque." },
    { a: "Vegeta", b: "Pui Pui", w: "Vegeta", t: 3, s: "Dragon Ball Z", c: "Vaisseau de Babidi — Saga Majin Boo",
      r: "Même sur la gravité de sa planète, Pui Pui ne fait pas le poids : Vegeta l'élimine en un éclair." },
    { a: "Son Goku", b: "Yakon", w: "Son Goku", t: 2, s: "Dragon Ball Z", c: "Vaisseau de Babidi — Saga Majin Boo",
      r: "Yakon dévore la lumière du Super Saiyan… jusqu'à en exploser." },
    { a: "Majin Vegeta", b: "Majin Boo", w: "Majin Boo", t: 2, s: "Dragon Ball Z", c: "Saga Majin Boo",
      r: "Vegeta se sacrifie dans une explosion finale, mais Boo se reconstitue morceau par morceau." },
    { a: "Son Goku", b: "Majin Boo (forme originelle)", w: "Son Goku", t: 1, s: "Dragon Ball Z", c: "Duel final — Saga Majin Boo",
      r: "Grâce à l'énergie offerte par toute la Terre, le Genkidama de Goku efface Boo pour de bon." },

    // ===== Dragon Ball Super =====
    { a: "Son Goku", b: "Beerus", w: "Beerus", t: 1, s: "Dragon Ball Super", c: "Saga Battle of Gods",
      r: "Même en Super Saiyan God, Goku finit par s'incliner devant le dieu de la destruction." },
    { a: "Son Goku", b: "Botamo", w: "Son Goku", t: 2, s: "Dragon Ball Super", c: "Tournoi Univers 6 contre Univers 7",
      r: "Les coups rebondissent sur Botamo, alors Goku le soulève et l'envoie hors du ring." },
    { a: "Vegeta", b: "Frost", w: "Vegeta", t: 3, s: "Dragon Ball Super", c: "Tournoi Univers 6 contre Univers 7",
      r: "Le tricheur Frost croyait gagner avec son aiguille empoisonnée : Vegeta le balaie sans ménagement." },
    { a: "Vegeta", b: "Magetta", w: "Vegeta", t: 3, s: "Dragon Ball Super", c: "Tournoi Univers 6 contre Univers 7",
      r: "Le colosse de métal en fusion résiste un moment, mais Vegeta finit par l'éliminer." },
    { a: "Vegeta", b: "Cabba", w: "Vegeta", t: 2, s: "Dragon Ball Super", c: "Tournoi Univers 6 contre Univers 7",
      r: "Vegeta pousse le jeune Saiyan de l'Univers 6 à devenir Super Saiyan… puis l'élimine." },
    { a: "Vegeta", b: "Hit", w: "Hit", t: 2, s: "Dragon Ball Super", c: "Tournoi Univers 6 contre Univers 7",
      r: "Le tueur à gages et son saut temporel viennent à bout du prince des Saiyans." },
    { a: "Vegeta", b: "Toppo", w: "Vegeta", t: 3, s: "Dragon Ball Super", c: "Tournoi du Pouvoir (anime)",
      r: "Toppo libère son énergie de destruction, mais Vegeta, au prix d'un effort colossal, l'élimine." },
    { a: "Hit", b: "Jiren", w: "Jiren", t: 3, s: "Dragon Ball Super", c: "Tournoi du Pouvoir (anime)",
      r: "Le tueur de l'Univers 6 tente le tout pour le tout, mais Jiren le sort de l'arène." },
    { a: "Son Goku", b: "Kefla", w: "Son Goku", t: 2, s: "Dragon Ball Super", c: "Tournoi du Pouvoir (anime)",
      r: "En Ultra Instinct, Goku élimine Kefla, fusion de Kale et Caulifla." },
    { a: "Son Gohan", b: "Cell Max", w: "Son Gohan", t: 2, s: "Dragon Ball Super", c: "Film Super Hero (canon)",
      r: "Devenu Gohan Bête, il transperce Cell Max d'un Makankosappo inspiré de son maître Piccolo." },
    { a: "Son Goku", b: "Moro", w: "Son Goku", t: 3, s: "Dragon Ball Super", c: "Saga Moro (manga)",
      r: "Maîtrisant enfin l'Ultra Instinct, Goku met un terme aux ravages du sorcier mangeur de planètes." }
  ];

  const UPSETS = new Set([
    "Finale du 21e Tenkaichi Budokai", "Finale du 22e Tenkaichi Budokai", "Premier duel — Saga du Ruban Rouge",
    "Premier affrontement — Saga Saiyan", "Saga Battle of Gods"
  ]);
  const UPSET_PAIRS = [["Kame Sennin", "Piccolo Daimao"], ["Vegeta", "C-18"], ["Vegeta", "Hit"], ["Yamcha", "Shen"]];
  FIGHTS.forEach(f => {
    f.u = UPSETS.has(f.c) || UPSET_PAIRS.some(([x, y]) => f.a === x && f.b === y);
  });

  const TABLEAUX = [
    { name: "Tableau des Novices", tier: 1, mult: 1 },
    { name: "Tableau des Maîtres", tier: 2, mult: 2 },
    { name: "Tableau des Dieux", tier: 3, mult: 3 }
  ];
  const ROUNDS = ["QUART", "QUART", "QUART", "QUART", "DEMI", "DEMI", "FINALE"];
  const ROUND_MULT = [1, 1, 1, 1, 1.5, 1.5, 2];
  const KI_START = 10;
  const KI_GAUGE = 20;          // affichage de la jauge
  const MATCH_TIME = 10;        // secondes par match

  const CHEERS_OK = [
    "Quel flair ! Le public est debout !",
    "Pronostic parfait, digne d'un grand maître !",
    "Incroyable ! Vous lisez le combat comme un scouter !",
    "Exact ! Même Kame Sennin applaudit !",
    "Dans le mille ! Le ring tremble encore !"
  ];
  const CHEERS_KO = [
    "Oh non ! Le public n'en revient pas !",
    "Mauvais pronostic ! Retour à l'entraînement !",
    "Aïe ! Le destin en a décidé autrement !",
    "Raté ! Même Mr Satan aurait hésité !"
  ];
  const CHEERS_TIME = [
    "Trop tard ! L'arbitre a déjà levé le bras !",
    "Le gong a sonné sans vous ! Il faut être plus vif que ça !"
  ];

  const esc = s => String(s).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const fmt = n => Math.round(n).toLocaleString("fr-FR");
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const look = name => F[name] || ["🥋", "#ff8a00"];
  const short = name => name.replace(/ \(.*\)$/, "").replace(/^Son /, "");

  /* Portrait adapté à l'époque du combat */
  function imgFor(name, f) {
    let key = name;
    const db = f.s === "Dragon Ball", z = f.s === "Dragon Ball Z";
    if (name === "Son Goku") key = db ? (/23e/.test(f.c) ? "Son Goku#ado" : "Son Goku#DB") : "Son Goku";
    else if (name === "Krilin" && !db) key = "Krilin#Z";
    else if (name === "Vegeta" && z) key = "Vegeta#Z";
    else if (name === "Son Gohan" && /Super Hero/.test(f.c)) key = "Son Gohan#SH";
    const path = IMG[key] || IMG[name];
    return path ? IMG_BASE + path : "";
  }

  (window.QUIZ_GAMES = window.QUIZ_GAMES || []).push({
    id: "budokai",
    order: 4,
    icon: "🥋",
    color: "#e5484d",
    small: "QUI L'EMPORTE ? • MISES",
    title: "TENKAICHI BUDOKAI",
    tagline: "Mise ton Ki sur les vrais combats du manga !",
    objective: "Mise 1 à 3 Ki sur le vainqueur canon en 10 s : juste, ta mise est doublée ; faux, tu la perds. 0 Ki = éliminé !",
    fights: FIGHTS,

    start(ctx) {
      const root = ctx.root;
      const S = {
        tab: 0, idx: 0, ki: KI_START, bet: 1, score: 0, streak: 0, best: 0, right: 0, played: 0,
        surprises: 0, tabErrors: 0, bracket: [], phase: "intro", left: MATCH_TIME, t0: 0, timer: null
      };
      const pool = {};
      [1, 2, 3].forEach(t => { pool[t] = ctx.shuffle(FIGHTS.filter(f => f.t === t).slice()); });

      /* Tableau : 7 combats du niveau, dont au plus 1 match surprise (s'il en reste) */
      function buildBracket() {
        const p = pool[TABLEAUX[S.tab].tier];
        const surpriseIdx = p.findIndex(f => f.u);
        let chosen = [];
        if (surpriseIdx >= 0) chosen.push(p.splice(surpriseIdx, 1)[0]);
        for (let i = p.length - 1; i >= 0 && chosen.length < 7; i--) {
          if (!p[i].u) chosen.push(p.splice(i, 1)[0]);
        }
        while (chosen.length < 7 && p.length) chosen.push(p.pop());
        chosen = ctx.shuffle(chosen);
        S.bracket = chosen.map(f => {
          const flip = Math.random() < 0.5;
          return { f, left: flip ? f.b : f.a, right: flip ? f.a : f.b, state: "todo" };
        });
        S.idx = 0; S.tabErrors = 0;
        // Préchargement discret des portraits du tableau
        S.bracket.forEach(m => [m.left, m.right].forEach(n => {
          const src = imgFor(n, m.f); if (!src) return;
          const im = new Image(); im.referrerPolicy = "origin"; im.src = src;
        }));
      }

      function hud() {
        const label = S.phase === "intro" ? "TENKAICHI BUDOKAI"
          : "TABLEAU " + (S.tab + 1) + "/3 • " + ROUNDS[Math.min(S.idx, 6)];
        ctx.hud({
          label, score: fmt(S.score) + " POINTS",
          timer: S.phase === "pick" ? Math.ceil(S.left) + "s" : "KI " + S.ki,
          progress: S.played / 21
        });
      }

      /* ---------- Rendu ---------- */
      function medal(name, big) {
        const [emo, col] = look(name);
        return '<span class="budokai-medal' + (big ? " big" : "") + '" style="--fc:' + col + '" aria-hidden="true">' + emo + "</span>";
      }
      function portrait(name, f) {
        const src = imgFor(name, f);
        const [emo, col] = look(name);
        return '<span class="budokai-portrait' + (src ? "" : " noimg") + '" style="--fc:' + col + '">' +
          '<span class="budokai-fallback" aria-hidden="true">' + emo + "</span>" +
          (src ? '<img src="' + esc(src) + '" alt="' + esc(name) + '" referrerpolicy="origin" decoding="async" draggable="false">' : "") +
          "</span>";
      }

      function bracketHTML() {
        const node = (m, i) => {
          const cur = i === S.idx && S.phase !== "tabdone";
          const cls = "budokai-node " + m.state + (cur ? " current" : "") + (i === 6 ? " final" : "");
          let body;
          if (m.state === "todo" && !cur && i >= 4) {
            body = '<span class="budokai-node-vs muted">? <i>vs</i> ?</span>';
          } else if (m.state === "todo") {
            body = '<span class="budokai-node-vs">' + esc(short(m.left)) + " <i>vs</i> " + esc(short(m.right)) + "</span>";
          } else {
            body = '<span class="budokai-node-win">' + (m.state === "ok" ? "✓ " : "✗ ") + (m.f.u ? "⚡" : "") + esc(short(m.f.w)) + "</span>";
          }
          return '<div class="' + cls + '" data-i="' + i + '"><small>' + (i < 4 ? "Q" + (i + 1) : i < 6 ? "D" + (i - 3) : "FINALE") + "</small>" + body + "</div>";
        };
        const b = S.bracket;
        return '<div class="budokai-bracket" aria-label="Tableau du tournoi">' +
          '<div class="budokai-col q">' + [0, 1, 2, 3].map(i => node(b[i], i)).join("") + "</div>" +
          '<div class="budokai-col s">' + [4, 5].map(i => node(b[i], i)).join("") + "</div>" +
          '<div class="budokai-col f">' + node(b[6], 6) + '<span class="budokai-trophy" aria-hidden="true">🏆</span></div>' +
          "</div>";
      }

      function topHTML() {
        const pct = Math.min(1, S.ki / KI_GAUGE) * 100;
        return '<div class="budokai-top"><div class="budokai-tabname"><small>TABLEAU ' + (S.tab + 1) + "/3</small><b>" +
          esc(TABLEAUX[S.tab].name) + "</b></div>" +
          '<div class="budokai-ki' + (S.ki <= 3 ? " low" : "") + '" aria-label="' + S.ki + ' points de Ki"><span class="budokai-ki-label">KI</span>' +
          '<span class="budokai-ki-bar"><i style="width:' + pct + '%"></i></span><b>' + S.ki + "</b></div></div>";
      }

      function renderIntro() {
        S.phase = "intro"; hud();
        root.innerHTML =
          '<div class="budokai-wrap"><section class="budokai-intro panel">' +
          '<div class="budokai-banner"><span>天下一武道会</span><b>TENKAICHI BUDOKAI</b></div>' +
          '<div class="budokai-arena intro" aria-hidden="true"><div class="budokai-tiles"></div>' +
          '<div class="budokai-intro-duel">' + medal("Son Goku", true) + '<span class="budokai-vs-mini">VS</span>' + medal("Ten Shin Han", true) + "</div></div>" +
          '<ul class="budokai-rules">' +
          "<li><b>🥊</b><span>Chaque match est un <em>vrai combat</em> de Dragon Ball, Z ou Super : désigne le <em>vainqueur canon</em>.</span></li>" +
          "<li><b>🔥</b><span>Mise <em>1, 2 ou 3 Ki</em> sur ton pronostic. Juste : ta mise est <em>doublée</em>. Faux : tu la <em>perds</em>. Tu pars avec 10 Ki ; à 0, éliminé !</span></li>" +
          "<li><b>⏱️</b><span><em>10 secondes</em> par match. Plus tu es rapide, plus le bonus de points grimpe.</span></li>" +
          "<li><b>⚡</b><span>Méfie-toi des <em>matchs surprise</em> : dans chaque tableau, un favori a mordu la poussière. Les flairer double tes gains de Ki et de points !</span></li>" +
          "<li><b>🏆</b><span>Remporte les <em>3 tableaux</em> (Novices, Maîtres, Dieux) pour devenir champion.</span></li>" +
          "</ul>" +
          '<p class="budokai-keys">Clavier : ← / → pour choisir, 1 / 2 / 3 ou ↑ / ↓ pour miser, Entrée pour continuer.</p>' +
          '<button class="primary-btn budokai-go" type="button">C\'EST PARTI !</button>' +
          "</section></div>";
        root.querySelector(".budokai-go").addEventListener("click", startTableau);
      }

      function startTableau() {
        buildBracket();
        renderMatch();
      }

      function betHTML() {
        return '<div class="budokai-bet" role="group" aria-label="Mise en Ki"><span>MISE</span>' +
          [1, 2, 3].map(v => '<button type="button" class="budokai-chip' + (v === S.bet ? " on" : "") + '" data-bet="' + v + '"' +
            (v > S.ki ? " disabled" : "") + ' aria-pressed="' + (v === S.bet) + '">' + v + " <small>KI</small></button>").join("") +
          '<em class="budokai-bet-hint">juste : <b>+' + S.bet + " Ki</b> • faux : <b class=\"neg\">−" + S.bet + " Ki</b></em></div>";
      }
      function setBet(v) {
        if (S.phase !== "pick" || v < 1 || v > 3 || v > S.ki) return;
        S.bet = v;
        const box = root.querySelector(".budokai-bet");
        if (box) { box.outerHTML = betHTML(); bindBet(); }
      }
      function bindBet() {
        root.querySelectorAll(".budokai-chip").forEach(c => c.addEventListener("click", () => setBet(+c.dataset.bet)));
      }

      function renderMatch() {
        const m = S.bracket[S.idx];
        S.phase = "pick"; S.left = MATCH_TIME; S.bet = Math.max(1, Math.min(S.bet, 3, S.ki));
        const fighter = (name, side) =>
          '<button class="budokai-fighter ' + side + '" type="button" data-name="' + esc(name) + '">' +
          portrait(name, m.f) + '<span class="budokai-fname">' + esc(name) + "</span>" +
          '<span class="budokai-key" aria-hidden="true">' + (side === "left" ? "←" : "→") + "</span></button>";
        root.innerHTML =
          '<div class="budokai-wrap">' + topHTML() + bracketHTML() +
          '<section class="budokai-arena"><div class="budokai-tiles" aria-hidden="true"></div>' +
          '<div class="budokai-card">' +
          '<div class="budokai-context"><span class="budokai-round">' + (S.idx === 6 ? "🏆 FINALE" : ROUNDS[S.idx] + (S.idx < 4 ? " DE FINALE" : "-FINALE")) + "</span>" +
          "<b>" + esc(m.f.c) + "</b><small>" + esc(m.f.s) + "</small></div>" +
          '<div class="budokai-clock" aria-hidden="true"><i></i><span>10</span></div>' +
          '<div class="budokai-duel">' + fighter(m.left, "left") +
          '<span class="budokai-vs" aria-hidden="true"><span>VS</span></span>' + fighter(m.right, "right") + "</div>" +
          '<p class="budokai-ask">Qui l\'emporte ?</p>' +
          betHTML() +
          '<div class="budokai-ref" aria-live="polite"></div>' +
          "</div></section></div>";
        root.querySelectorAll(".budokai-portrait img").forEach(img => {
          const bad = () => img.parentNode && img.parentNode.classList.add("noimg");
          img.addEventListener("error", bad);
          if (img.complete && !img.naturalWidth) bad();
        });
        root.querySelectorAll(".budokai-fighter").forEach(btn =>
          btn.addEventListener("click", () => choose(btn.dataset.name)));
        bindBet();
        if (!ctx.reducedMotion) root.querySelector(".budokai-card").classList.add("enter");
        startClock();
        hud();
      }

      function startClock() {
        S.t0 = Date.now();
        const clock = root.querySelector(".budokai-clock");
        const bar = clock.querySelector("i"), txt = clock.querySelector("span");
        S.timer = ctx.setInterval(() => {
          if (S.phase !== "pick") return;
          S.left = Math.max(0, MATCH_TIME - (Date.now() - S.t0) / 1000);
          bar.style.width = (S.left / MATCH_TIME) * 100 + "%";
          txt.textContent = Math.ceil(S.left);
          clock.classList.toggle("hurry", S.left <= 3);
          hud();
          if (S.left <= 0) choose(null);
        }, 100);
      }
      function stopClock() { if (S.timer) { clearInterval(S.timer); S.timer = null; } }

      function choose(name) {
        if (S.phase !== "pick") return;
        stopClock();
        const m = S.bracket[S.idx];
        const timeout = name === null;
        const ok = !timeout && name === m.f.w;
        const elapsed = Math.min(MATCH_TIME, (Date.now() - S.t0) / 1000);
        S.left = Math.max(0, MATCH_TIME - elapsed);
        S.phase = "result"; S.played++;
        ctx.beep(ok); ctx.recordAnswer(ok);
        const bet = S.bet;
        const mult = TABLEAUX[S.tab].mult;
        let gain = 0, kiDelta, speed = 0;
        if (ok) {
          S.right++; S.streak++; S.best = Math.max(S.best, S.streak);
          speed = Math.round(S.left * 10) * mult;
          gain = 100 * mult * ROUND_MULT[S.idx] * bet + speed + 20 * (S.streak - 1);
          kiDelta = bet;
          if (m.f.u) { gain *= 2; kiDelta *= 2; S.surprises++; }
          S.score += gain; m.state = "ok";
        } else {
          S.streak = 0; S.tabErrors++; m.state = "ko";
          kiDelta = -bet;
        }
        S.ki = Math.max(0, S.ki + kiDelta);
        hud();

        root.querySelectorAll(".budokai-fighter").forEach(btn => {
          btn.disabled = true;
          btn.classList.add(btn.dataset.name === m.f.w ? "winner" : "loser");
          if (btn.dataset.name === name) btn.classList.add("picked");
        });
        root.querySelectorAll(".budokai-chip").forEach(c => { c.disabled = true; });
        const duel = root.querySelector(".budokai-duel");
        duel.classList.add("done", m.left === m.f.w ? "win-left" : "win-right");
        if (!ctx.reducedMotion) duel.classList.add("impact");
        const top = root.querySelector(".budokai-top"); if (top) top.outerHTML = topHTML();
        const br = root.querySelector(".budokai-bracket"); if (br) br.outerHTML = bracketHTML();
        const filled = root.querySelector('.budokai-node[data-i="' + S.idx + '"]');
        if (filled && !ctx.reducedMotion) filled.classList.add("pop");
        const clock = root.querySelector(".budokai-clock"); if (clock) clock.classList.add("stopped");

        const out = S.ki <= 0;
        const btnTxt = out ? "VOIR LE VERDICT" : S.idx === 6 ? "RÉSULTAT DU TABLEAU" : "MATCH SUIVANT ›";
        const ref = root.querySelector(".budokai-ref");
        ref.className = "budokai-ref show " + (ok ? "ok" : "ko") + (m.f.u ? " surprise" : "");
        const verdict = ok
          ? "✓ " + esc(m.f.u ? "Vous avez flairé le piège ! Gains doublés !" : pick(CHEERS_OK)) +
            ' <span class="budokai-gain">+' + fmt(gain) + ' pts</span> <span class="budokai-kigain">+' + kiDelta + " Ki</span>" +
            (speed ? ' <small class="budokai-speed">dont bonus éclair +' + fmt(speed) + "</small>" : "")
          : "✗ " + esc(timeout ? pick(CHEERS_TIME) : m.f.u ? "Le piège s'est refermé : le favori est tombé !" : pick(CHEERS_KO)) +
            ' <span class="budokai-kiloss">' + kiDelta + " Ki</span>";
        ref.innerHTML =
          (m.f.u ? '<div class="budokai-surprise-tag">⚡ MATCH SURPRISE ! Le favori a mordu la poussière !</div>' : "") +
          '<div class="budokai-mic"><span aria-hidden="true">🎙️</span><div><small>L\'ARBITRE</small>' +
          "<b>« Et le vainqueur est… " + esc(m.f.w) + " ! »</b></div></div>" +
          '<p class="budokai-story">' + esc(m.f.r) + "</p>" +
          '<p class="budokai-verdict">' + verdict + "</p>" +
          '<button class="primary-btn budokai-next" type="button">' + btnTxt + "</button>";
        const next = ref.querySelector(".budokai-next");
        next.addEventListener("click", advance);
        try { next.focus({ preventScroll: true }); } catch (e) { /* vieux navigateurs */ }
        if (window.innerWidth < 700 && ref.scrollIntoView) ref.scrollIntoView({ block: "nearest", behavior: ctx.reducedMotion ? "auto" : "smooth" });
      }

      function advance() {
        if (S.phase !== "result") return;
        if (S.ki <= 0) return end(false);
        if (S.idx === 6) return renderTabDone();
        S.idx++; renderMatch();
        const wrap = root.querySelector(".budokai-wrap");
        if (wrap && window.innerWidth < 700 && wrap.scrollIntoView) wrap.scrollIntoView({ block: "start", behavior: "auto" });
      }

      function renderTabDone() {
        S.phase = "tabdone";
        const perfect = S.tabErrors === 0;
        const bonus = perfect ? 250 * TABLEAUX[S.tab].mult : 0;
        S.score += bonus;
        if (perfect) S.ki += 2;
        hud();
        const lastTab = S.tab === TABLEAUX.length - 1;
        root.innerHTML =
          '<div class="budokai-wrap">' + topHTML() + bracketHTML() +
          '<section class="budokai-arena"><div class="budokai-tiles" aria-hidden="true"></div><div class="budokai-card budokai-tabdone">' +
          '<span class="budokai-big-emoji" aria-hidden="true">' + (perfect ? "🏆" : "🥋") + "</span>" +
          "<h3>" + esc(TABLEAUX[S.tab].name) + " remporté !</h3>" +
          "<p>" + (7 - S.tabErrors) + "/7 pronostics justes" + (perfect ? " — <b>tableau parfait : +" + fmt(bonus) + " points et +2 Ki !</b>" : ".") + "</p>" +
          "<p>Ki restant : <b>" + S.ki + "</b></p>" +
          (lastTab ? "<p>Le public scande votre nom : il est temps de monter sur le podium !</p>"
            : "<p>Prochain tableau : <b>" + esc(TABLEAUX[S.tab + 1].name) + "</b>. Les combats se corsent…</p>") +
          '<button class="primary-btn budokai-next" type="button">' + (lastTab ? "SOULEVER LE TROPHÉE" : "TABLEAU SUIVANT ›") + "</button>" +
          "</div></section></div>";
        const next = root.querySelector(".budokai-next");
        next.addEventListener("click", () => {
          if (S.phase !== "tabdone") return;
          if (lastTab) return end(true);
          S.tab++; startTableau();
        });
        try { next.focus({ preventScroll: true }); } catch (e) { /* rien */ }
      }

      function end(won) {
        S.phase = "end";
        stopClock();
        let bonus = 0;
        if (won) { bonus = S.ki * 50; S.score += bonus; }
        hud();
        const title = won ? "CHAMPION DU TENKAICHI BUDOKAI !" : "ÉLIMINÉ DU TOURNOI !";
        const message = won
          ? "Les 3 tableaux remportés avec " + S.ki + " Ki en réserve (+" + fmt(bonus) + " pts). Même Mr Satan n'ose pas réclamer ta ceinture !"
          : "Plus une goutte de Ki : sorti au " + TABLEAUX[S.tab].name + " (" + ROUNDS[S.idx].toLowerCase() + "). Retourne t'entraîner chez Kame Sennin et reviens prendre ta revanche !";
        ctx.finish({
          title, message, score: Math.round(S.score),
          details: [
            { value: S.right + "/" + S.played, label: "PRONOSTICS" },
            { value: (won ? 3 : S.tab) + "/3", label: "TABLEAUX" },
            { value: String(S.surprises), label: "PIÈGES DÉJOUÉS" }
          ]
        });
      }

      ctx.onKey(e => {
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        const k = e.key;
        if (S.phase === "pick") {
          const m = S.bracket[S.idx];
          if (k === "ArrowLeft") { e.preventDefault(); choose(m.left); }
          else if (k === "ArrowRight") { e.preventDefault(); choose(m.right); }
          else if (k === "1" || k === "2" || k === "3") { e.preventDefault(); setBet(+k); }
          else if (k === "ArrowUp") { e.preventDefault(); setBet(S.bet + 1); }
          else if (k === "ArrowDown") { e.preventDefault(); setBet(S.bet - 1); }
        } else if ((S.phase === "result" || S.phase === "tabdone" || S.phase === "intro") && (k === "Enter" || k === " ")) {
          const btn = root.querySelector(S.phase === "intro" ? ".budokai-go" : ".budokai-next");
          if (btn && document.activeElement !== btn) { e.preventDefault(); btn.click(); }
        }
      });

      renderIntro();
    }
  });
})();
