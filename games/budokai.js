/* =====================================================================
   TENKAICHI BUDOKAI — « Qui l'emporte ? »
   Tableau à élimination (quarts → demies → finale) × 3 tableaux.
   Chaque match = un vrai combat canon (DB, DBZ, DBS) : le joueur désigne
   le vainqueur. 3 cœurs, une erreur = −1 cœur.
   ===================================================================== */
(function () {
  "use strict";

  /* ---------- Combattants : emoji + couleur de médaillon ---------- */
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

  /* ---------- Combats canon (vainqueur = w) ----------
     t = tier (1 incontournables, 2 fans, 3 pointus) ; c = contexte ; s = saga ; r = récit */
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

  const TABLEAUX = [
    { name: "Tableau des Novices", tier: 1, mult: 1 },
    { name: "Tableau des Maîtres", tier: 2, mult: 2 },
    { name: "Tableau des Dieux", tier: 3, mult: 3 }
  ];
  const ROUNDS = ["QUART", "QUART", "QUART", "QUART", "DEMI", "DEMI", "FINALE"];
  const ROUND_MULT = [1, 1, 1, 1, 1.5, 1.5, 2];
  const MAX_HEARTS = 3;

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

  const esc = s => String(s).replace(/[&<>"']/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[ch]));
  const fmt = n => Math.round(n).toLocaleString("fr-FR");
  const pick = arr => arr[Math.floor(Math.random() * arr.length)];
  const look = name => F[name] || ["🥋", "#ff8a00"];
  const short = name => name.replace(/ \(.*\)$/, "").replace(/^Son /, "");

  (window.QUIZ_GAMES = window.QUIZ_GAMES || []).push({
    id: "budokai",
    order: 4,
    icon: "🥋",
    color: "#e5484d",
    small: "QUI L'EMPORTE ? • TOURNOI",
    title: "TENKAICHI BUDOKAI",
    tagline: "Pronostique les vrais combats du manga\u00a0!",
    objective: "Désigne le vainqueur canon de chaque combat. 3 tableaux à remporter, 3 cœurs, une erreur = un cœur en moins.",
    fights: FIGHTS,

    start(ctx) {
      const root = ctx.root;
      const S = {
        tab: 0, idx: 0, hearts: MAX_HEARTS, score: 0, streak: 0, best: 0,
        right: 0, played: 0, tabErrors: 0, bracket: [], phase: "intro", choice: null
      };
      const pool = {};
      [1, 2, 3].forEach(t => { pool[t] = ctx.shuffle(FIGHTS.filter(f => f.t === t).slice()); });

      function buildBracket() {
        const tier = TABLEAUX[S.tab].tier;
        S.bracket = pool[tier].splice(0, 7).map(f => {
          const flip = Math.random() < 0.5;
          return { f, left: flip ? f.b : f.a, right: flip ? f.a : f.b, state: "todo" };
        });
        S.idx = 0; S.tabErrors = 0;
      }

      function heartsTxt() { return "♥".repeat(S.hearts) + "♡".repeat(MAX_HEARTS - S.hearts); }
      function hud() {
        const label = S.phase === "intro" ? "TENKAICHI BUDOKAI"
          : "TABLEAU " + (S.tab + 1) + "/3 • " + (ROUNDS[Math.min(S.idx, 6)]);
        ctx.hud({ label, score: fmt(S.score) + " POINTS", timer: heartsTxt(), progress: S.played / 21 });
      }

      /* ---------- Rendu ---------- */
      function medal(name, big) {
        const [emo, col] = look(name);
        return '<span class="budokai-medal' + (big ? " big" : "") + '" style="--fc:' + col + '" aria-hidden="true">' + emo + "</span>";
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
            body = '<span class="budokai-node-win">' + (m.state === "ok" ? "✓ " : "✗ ") + esc(short(m.f.w)) + "</span>";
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
        const hearts = Array.from({ length: MAX_HEARTS }, (_, i) =>
          '<span class="budokai-heart' + (i < S.hearts ? "" : " lost") + '">' + (i < S.hearts ? "❤️" : "🖤") + "</span>").join("");
        return '<div class="budokai-top"><div class="budokai-tabname"><small>TABLEAU ' + (S.tab + 1) + "/3</small><b>" +
          esc(TABLEAUX[S.tab].name) + '</b></div><div class="budokai-hearts" aria-label="' + S.hearts + ' cœurs restants">' + hearts + "</div></div>";
      }

      function renderIntro() {
        S.phase = "intro"; hud();
        root.innerHTML =
          '<div class="budokai-wrap"><section class="budokai-intro panel">' +
          '<div class="budokai-banner"><span>天下一武道会</span><b>TENKAICHI BUDOKAI</b></div>' +
          '<div class="budokai-arena intro" aria-hidden="true"><div class="budokai-tiles"></div>' +
          '<div class="budokai-intro-duel">' + medal("Son Goku", true) + '<span class="budokai-vs-mini">VS</span>' + medal("Ten Shin Han", true) + "</div></div>" +
          '<ul class="budokai-rules">' +
          "<li><b>🥊</b><span>Chaque match est un <em>vrai combat</em> de Dragon Ball, Z ou Super.</span></li>" +
          "<li><b>🎯</b><span>Désigne le <em>vainqueur canon</em> : quarts, demies, finale.</span></li>" +
          "<li><b>🏆</b><span>Remporte les <em>3 tableaux</em> (Novices, Maîtres, Dieux) pour gagner le tournoi.</span></li>" +
          "<li><b>❤️</b><span>3 cœurs : une erreur, un cœur en moins. Un tableau parfait rapporte un bonus.</span></li>" +
          "</ul>" +
          '<p class="budokai-keys">Clavier : ← / → (ou 1 / 2) pour choisir, Entrée pour continuer.</p>' +
          '<button class="primary-btn budokai-go" type="button">C\'EST PARTI !</button>' +
          "</section></div>";
        root.querySelector(".budokai-go").addEventListener("click", startTableau);
      }

      function startTableau() {
        buildBracket();
        S.phase = "pick"; renderMatch();
      }

      function renderMatch() {
        const m = S.bracket[S.idx];
        S.phase = "pick"; S.choice = null; hud();
        const fighter = (name, side) =>
          '<button class="budokai-fighter ' + side + '" type="button" data-name="' + esc(name) + '">' +
          medal(name, true) + '<span class="budokai-fname">' + esc(name) + "</span>" +
          '<span class="budokai-key">' + (side === "left" ? "← 1" : "2 →") + "</span></button>";
        root.innerHTML =
          '<div class="budokai-wrap">' + topHTML() + bracketHTML() +
          '<section class="budokai-arena"><div class="budokai-tiles" aria-hidden="true"></div>' +
          '<div class="budokai-card">' +
          '<div class="budokai-context"><span class="budokai-round">' + (S.idx === 6 ? "🏆 FINALE" : ROUNDS[S.idx] + (S.idx < 4 ? " DE FINALE" : "-FINALE")) + "</span>" +
          "<b>" + esc(m.f.c) + "</b><small>" + esc(m.f.s) + "</small></div>" +
          '<p class="budokai-ask">Qui l\'emporte ?</p>' +
          '<div class="budokai-duel">' + fighter(m.left, "left") + '<span class="budokai-vs" aria-hidden="true">VS</span>' + fighter(m.right, "right") + "</div>" +
          '<div class="budokai-ref" aria-live="polite"></div>' +
          "</div></section></div>";
        root.querySelectorAll(".budokai-fighter").forEach(btn =>
          btn.addEventListener("click", () => choose(btn.dataset.name)));
        if (!ctx.reducedMotion) root.querySelector(".budokai-card").classList.add("enter");
      }

      function choose(name) {
        if (S.phase !== "pick") return;
        const m = S.bracket[S.idx];
        const ok = name === m.f.w;
        S.phase = "result"; S.choice = name; S.played++;
        ctx.beep(ok); ctx.recordAnswer(ok);
        let gain = 0;
        if (ok) {
          S.right++; S.streak++; S.best = Math.max(S.best, S.streak);
          gain = 100 * TABLEAUX[S.tab].mult * ROUND_MULT[S.idx] + 20 * (S.streak - 1);
          S.score += gain; m.state = "ok";
        } else {
          S.streak = 0; S.hearts--; S.tabErrors++; m.state = "ko";
        }
        hud();
        // Mise à jour visuelle
        root.querySelectorAll(".budokai-fighter").forEach(btn => {
          btn.disabled = true;
          const isW = btn.dataset.name === m.f.w;
          btn.classList.add(isW ? "winner" : "loser");
          if (btn.dataset.name === name) btn.classList.add("picked");
        });
        const top = root.querySelector(".budokai-top"); if (top) top.outerHTML = topHTML();
        const br = root.querySelector(".budokai-bracket"); if (br) br.outerHTML = bracketHTML();
        const filled = root.querySelector('.budokai-node[data-i="' + S.idx + '"]');
        if (filled && !ctx.reducedMotion) filled.classList.add("pop");

        const out = S.hearts <= 0;
        const lastOfTab = S.idx === 6;
        const btnTxt = out ? "VOIR LE VERDICT" : lastOfTab ? "RÉSULTAT DU TABLEAU" : "MATCH SUIVANT ›";
        const ref = root.querySelector(".budokai-ref");
        ref.className = "budokai-ref show " + (ok ? "ok" : "ko");
        ref.innerHTML =
          '<div class="budokai-mic"><span aria-hidden="true">🎙️</span><div><small>L\'ARBITRE</small>' +
          "<b>« Et le vainqueur est… " + esc(m.f.w) + " ! »</b></div></div>" +
          '<p class="budokai-story">' + esc(m.f.r) + "</p>" +
          '<p class="budokai-verdict">' + (ok ? "✓ " + esc(pick(CHEERS_OK)) + ' <span class="budokai-gain">+' + fmt(gain) + "</span>"
            : "✗ " + esc(pick(CHEERS_KO)) + " <span>−1 ❤️</span>") + "</p>" +
          '<button class="primary-btn budokai-next" type="button">' + btnTxt + "</button>";
        const next = ref.querySelector(".budokai-next");
        next.addEventListener("click", advance);
        try { next.focus({ preventScroll: true }); } catch (e) { /* vieux navigateurs */ }
        if (window.innerWidth < 700 && ref.scrollIntoView) ref.scrollIntoView({ block: "nearest", behavior: ctx.reducedMotion ? "auto" : "smooth" });
      }

      function advance() {
        if (S.phase !== "result") return;
        if (S.hearts <= 0) return end(false);
        if (S.idx === 6) return renderTabDone();
        S.idx++; renderMatch();
        const card = root.querySelector(".budokai-wrap");
        if (card && window.innerWidth < 700 && card.scrollIntoView) card.scrollIntoView({ block: "start", behavior: "auto" });
      }

      function renderTabDone() {
        S.phase = "tabdone";
        const perfect = S.tabErrors === 0;
        const bonus = perfect ? 250 * TABLEAUX[S.tab].mult : 0;
        S.score += bonus; hud();
        const lastTab = S.tab === TABLEAUX.length - 1;
        root.innerHTML =
          '<div class="budokai-wrap">' + topHTML() + bracketHTML() +
          '<section class="budokai-arena"><div class="budokai-tiles" aria-hidden="true"></div><div class="budokai-card budokai-tabdone">' +
          '<span class="budokai-big-emoji" aria-hidden="true">' + (perfect ? "🏆" : "🥋") + "</span>" +
          "<h3>" + esc(TABLEAUX[S.tab].name) + " remporté !</h3>" +
          "<p>" + (7 - S.tabErrors) + "/7 pronostics justes" + (perfect ? " — <b>tableau parfait, +" + fmt(bonus) + " points !</b>" : ".") + "</p>" +
          (lastTab ? "<p>Le public scande votre nom : il est temps de monter sur le podium !</p>"
            : "<p>Prochain tableau : <b>" + esc(TABLEAUX[S.tab + 1].name) + "</b>. Les combats se corsent…</p>") +
          '<button class="primary-btn budokai-next" type="button">' + (lastTab ? "SOULEVER LE TROPHÉE" : "TABLEAU SUIVANT ›") + "</button>" +
          "</div></section></div>";
        const next = root.querySelector(".budokai-next");
        next.addEventListener("click", () => {
          if (lastTab) return end(true);
          S.tab++; startTableau();
        });
        try { next.focus({ preventScroll: true }); } catch (e) { /* rien */ }
      }

      function end(won) {
        S.phase = "end";
        let bonus = 0;
        if (won) { bonus = S.hearts * 300; S.score += bonus; }
        hud();
        const title = won ? "CHAMPION DU TENKAICHI BUDOKAI !" : "ÉLIMINÉ DU TOURNOI !";
        const message = won
          ? "Les 3 tableaux remportés avec " + S.hearts + " cœur" + (S.hearts > 1 ? "s" : "") + " restant" + (S.hearts > 1 ? "s" : "") +
            " (+" + fmt(bonus) + " pts). Même Mr Satan n'ose pas réclamer ta ceinture !"
          : "Plus de cœurs : sorti au " + TABLEAUX[S.tab].name + " (" + ROUNDS[S.idx].toLowerCase() + "). Retourne t'entraîner chez Kame Sennin et reviens prendre ta revanche !";
        ctx.finish({
          title, message, score: Math.round(S.score),
          details: [
            { value: S.right + "/" + S.played, label: "PRONOSTICS" },
            { value: (won ? 3 : S.tab) + "/3", label: "TABLEAUX" },
            { value: String(S.best), label: "MEILLEURE SÉRIE" }
          ]
        });
      }

      ctx.onKey(e => {
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        const k = e.key;
        if (S.phase === "pick") {
          const m = S.bracket[S.idx];
          if (k === "ArrowLeft" || k === "1") { e.preventDefault(); choose(m.left); }
          else if (k === "ArrowRight" || k === "2") { e.preventDefault(); choose(m.right); }
        } else if ((S.phase === "result" || S.phase === "tabdone" || S.phase === "intro") && (k === "Enter" || k === " ")) {
          const btn = root.querySelector(S.phase === "intro" ? ".budokai-go" : ".budokai-next");
          if (btn && document.activeElement !== btn) { e.preventDefault(); btn.click(); }
        }
      });

      renderIntro();
    }
  });
})();
