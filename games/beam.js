/* =====================================================================
   DUEL DE KAMEHAMEHA — bras de fer d'énergie (Dragon Quiz)
   Le point de collision entre le Kamehameha de Goku et l'attaque adverse
   recule en continu vers le joueur. Bonne réponse = grosse poussée,
   mauvaise réponse = recul. 6 adversaires de plus en plus rapides.
   ===================================================================== */
(function () {
  "use strict";

  // Adversaires : vitesse = fraction de la piste avalée par seconde (avant accélération).
  // Calibrage simulé (voir rapport) : un bon joueur bat Raditz à coup sûr et Jiren ~4 fois sur 10.
  // À partir de Freezer, 3 choix au lieu de 2 (choices).
  // Visuels : artworks détourés du wiki fan français (lien direct, aucune image dans le dépôt),
  // chargés avec referrerpolicy="origin" ; repli automatique sur l'emoji si l'image échoue.
  const WIKI = "https://static.wikia.nocookie.net/dragonball/images/";
  const FOES = [
    { name: "Raditz", epithet: "Le grand frère venu de l'espace", attack: "Rafale de ki", the: "la Rafale de ki", face: "🐒",
      img: WIKI + "4/43/Raditz_HD.png/revision/latest?cb=20170917203731&path-prefix=fr",
      color: "#ff8a3d", speed: 0.008, levels: ["moyen"], choices: 2, surge: false },
    { name: "Vegeta", epithet: "Le prince des Saiyans", attack: "Galick Ho", the: "le Galick Ho", face: "👑",
      img: WIKI + "e/e3/Scouter_vegeta.png/revision/latest/scale-to-width-down/600?cb=20170710171758&path-prefix=fr",
      color: "#a865ff", speed: 0.011, levels: ["moyen", "difficile"], choices: 2, surge: true },
    { name: "Freezer", epithet: "L'empereur de l'univers", attack: "Rayon de la mort", the: "le Rayon de la mort", face: "❄️",
      img: WIKI + "a/a0/2204548-frieza_final_form.png/revision/latest/scale-to-width-down/600?cb=20170720190747&path-prefix=fr",
      color: "#ff4fd8", speed: 0.012, levels: ["difficile"], choices: 3, surge: true },
    { name: "Cell", epithet: "La forme parfaite", attack: "Kamehameha", the: "le Kamehameha", face: "🦗",
      img: WIKI + "9/94/Cell_%28Forme_parfaite%29.png/revision/latest/scale-to-width-down/600?cb=20190217200359&path-prefix=fr",
      color: "#8cff4a", speed: 0.0135, levels: ["difficile"], choices: 3, surge: true },
    { name: "Majin Boo", epithet: "Le démon rose de Bibidi", attack: "Rayon bonbon", the: "le Rayon bonbon", face: "🍬",
      img: WIKI + "3/3f/Majin_Boo_gros_%28artwork_Dokkan%29.png/revision/latest?cb=20201119110926&path-prefix=fr",
      color: "#ff8ac4", speed: 0.014, levels: ["difficile", "impossible"], choices: 3, surge: true },
    { name: "Jiren", epithet: "Le plus fort de l'univers 11", attack: "Onde de ki", the: "l'Onde de ki", face: "💪",
      img: WIKI + "0/01/JRDBZDB.png/revision/latest?cb=20180809181938&path-prefix=fr",
      color: "#ff3346", speed: 0.0135, levels: ["impossible"], choices: 3, surge: true }
  ];

  const RAMP = 60;          // accélération : ×(1 + t/RAMP), plafonnée
  const RAMP_MAX = 1.8;
  const PUSH = 0.18;        // poussée d'une bonne réponse
  const PUSH_STREAK = 0.02; // + par bonne réponse d'affilée (max 5)
  const PUSH_FAST = 0.02;   // bonus si réponse en moins de 2,2 s
  const RECOIL = 0.075;     // recul d'une mauvaise réponse
  const SURGE_MULT = 1.6;   // « pleine puissance » adverse
  const START = 0.5;
  const LEVELS = ["facile", "moyen", "difficile", "impossible"];

  function esc(s) {
    return String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  }
  function fmt(n) { return Math.round(n).toLocaleString("fr-FR").replace(/ | /g, " "); }

  function start(ctx) {
    const root = ctx.root;
    const reduced = !!ctx.reducedMotion;

    // ---------- Banque : questions valides à 2 choix ----------
    const valid = (ctx.questions || []).filter(q => q && q.question && q.answer &&
      Array.isArray(q.options) && q.options.some(o => o !== q.answer));
    const pools = {};
    LEVELS.forEach(l => { pools[l] = ctx.shuffle(valid.filter(q => q.difficulty === l)); });
    const used = new Set();
    function pickQuestion(levels) {
      const order = levels.concat(LEVELS.filter(l => !levels.includes(l)));
      for (const l of order) {
        const q = pools[l].find(x => !used.has(x));
        if (q) { used.add(q); return q; }
      }
      used.clear(); // banque épuisée : on recycle
      const all = ctx.shuffle(valid.slice());
      return all[0] || null;
    }

    // ---------- État ----------
    const S = {
      round: 0, score: 0, pos: START, streak: 0, best: 0, good: 0, total: 0, won: 0,
      phase: "intro", t: 0, last: 0, q: null, qShownAt: 0, locked: false,
      surgeAt: 0, surgeWarn: false, surging: false, impulse: 0, shownTimer: -1, kiFlash: 0
    };

    // ---------- DOM ----------
    let sparks = "";
    for (let i = 0; i < 12; i++) {
      sparks += `<i class="beam-spark" style="--a:${i * 30 + (i % 2) * 11}deg;--d:${(i * 0.083).toFixed(3)}s;--l:${28 + (i * 7) % 26}px"></i>`;
    }
    root.innerHTML = `
      <div class="beam-wrap${reduced ? " beam-reduced" : ""}">
        <div class="beam-arena" aria-hidden="true">
          <div class="beam-lines"></div>
          <div class="beam-ground"></div>
          <div class="beam-tag beam-tag-me"><b>SON GOKU</b><small>KAMEHAMEHA</small></div>
          <div class="beam-tag beam-tag-opp"><b class="beam-foe-name"></b><small class="beam-foe-attack"></small></div>
          <div class="beam-player"><div class="beam-player-aura"></div><div class="beam-player-img"></div></div>
          <div class="beam-opp"><div class="beam-opp-aura"></div><span class="beam-opp-face"></span><img class="beam-opp-img" alt="" referrerpolicy="origin" decoding="async"></div>
          <div class="beam-track">
            <div class="beam-ray beam-ray-me"><i></i></div>
            <div class="beam-ray beam-ray-opp"><i></i></div>
            <div class="beam-ball"><div class="beam-core"></div><div class="beam-ring"></div>${sparks}</div>
          </div>
          <div class="beam-gauge"><i class="beam-gauge-me"></i><i class="beam-gauge-mid"></i></div>
          <div class="beam-callout"></div>
          <div class="beam-flash"></div>
        </div>
        <div class="beam-console panel">
          <div class="beam-stage"></div>
        </div>
      </div>`;
    const $ = s => root.querySelector(s);
    const wrap = $(".beam-wrap"), arena = $(".beam-arena"), stage = $(".beam-stage");
    const ball = $(".beam-ball"), callout = $(".beam-callout"), flash = $(".beam-flash");

    function foe() { return FOES[S.round]; }

    // Image du wiki avec repli emoji : la classe beam-has-img n'est posée qu'une fois l'image chargée.
    function attachPortrait(img, holder, f) {
      holder.classList.remove("beam-has-img");
      img.referrerPolicy = "origin";
      img.onload = () => { if (img.naturalWidth > 0) holder.classList.add("beam-has-img"); };
      img.onerror = () => { holder.classList.remove("beam-has-img"); };
      if (img.getAttribute("src") !== f.img) img.src = f.img;
      else if (img.complete && img.naturalWidth > 0) holder.classList.add("beam-has-img");
    }
    // Préchargement discret des 6 portraits
    FOES.forEach(f => { const im = new Image(); im.referrerPolicy = "origin"; im.src = f.img; });

    function setFoeVisual() {
      const f = foe();
      wrap.style.setProperty("--opp", f.color);
      $(".beam-foe-name").textContent = f.name.toUpperCase();
      $(".beam-foe-attack").textContent = f.attack.toUpperCase();
      $(".beam-opp-face").textContent = f.face;
      attachPortrait($(".beam-opp-img"), $(".beam-opp"), f);
      arena.classList.remove("beam-ko-opp", "beam-ko-me");
    }

    function hud() {
      const f = foe();
      ctx.hud({
        label: `MANCHE ${S.round + 1}/6 • ${f.name.toUpperCase()}`,
        score: `${fmt(S.score)} POINT${S.score > 1 ? "S" : ""}`,
        timer: S.phase === "fight" ? `${Math.floor(S.t)}s` : "∞",
        progress: S.won / FOES.length
      });
    }

    function shout(text, cls) {
      callout.className = "beam-callout";
      void callout.offsetWidth;
      callout.textContent = text;
      callout.className = "beam-callout beam-show " + (cls || "");
    }

    function retrigger(el, cls) {
      el.classList.remove(cls); void el.offsetWidth; el.classList.add(cls);
    }

    // ---------- Rendu de la collision ----------
    function render(now) {
      const wob = reduced ? 0 : Math.sin(now / 90) * 0.006 + Math.sin(now / 37) * 0.003;
      const p = Math.max(0, Math.min(1, S.pos + wob));
      arena.style.setProperty("--p", p.toFixed(4));
      const danger = Math.max(0, 1 - S.pos / 0.3); // 0..1 près du joueur
      arena.style.setProperty("--danger", danger.toFixed(3));
      arena.classList.toggle("beam-danger", S.phase === "fight" && S.pos < 0.22);
      arena.classList.toggle("beam-winning", S.phase === "fight" && S.pos > 0.78);
      const scale = 1 + (reduced ? 0 : Math.sin(now / 70) * 0.08) + S.impulse * 0.5 + (S.surging ? 0.15 : 0);
      ball.style.setProperty("--s", scale.toFixed(3));
      if (!reduced && S.phase === "fight") {
        const amp = 0.8 + danger * 2.5 + S.impulse * 9 + (S.surging ? 2 : 0);
        arena.style.transform = `translate(${((Math.random() - 0.5) * amp).toFixed(2)}px,${((Math.random() - 0.5) * amp).toFixed(2)}px)`;
      } else if (!reduced && S.impulse > 0.01) {
        const amp = S.impulse * 10;
        arena.style.transform = `translate(${((Math.random() - 0.5) * amp).toFixed(2)}px,${((Math.random() - 0.5) * amp).toFixed(2)}px)`;
      } else {
        arena.style.transform = "";
      }
    }

    // ---------- Boucle ----------
    let alive = true;
    function tick() {
      if (!root.isConnected) { alive = false; return; }
      if (!alive) return;
      const now = performance.now();
      const dt = Math.min(0.1, (now - S.last) / 1000 || 0);
      S.last = now;
      S.impulse = Math.max(0, S.impulse - dt * 2.5);
      if (S.phase === "fight") {
        S.t += dt;
        const f = foe();
        let v = f.speed * Math.min(RAMP_MAX, 1 + S.t / RAMP);
        // Pleine puissance adverse : annonce 1,2 s puis 2 s de poussée renforcée
        if (f.surge) {
          if (S.t >= S.surgeAt && !S.surgeWarn) {
            S.surgeWarn = true;
            shout(`${f.attack.toUpperCase()} À PLEINE PUISSANCE !`, "beam-warn");
          }
          S.surging = S.t >= S.surgeAt + 1.2 && S.t < S.surgeAt + 3.2;
          if (S.surging) v *= SURGE_MULT;
          arena.classList.toggle("beam-surge", S.surging);
          if (S.t >= S.surgeAt + 3.2) { S.surgeAt = S.t + 9 + Math.random() * 4; S.surgeWarn = false; }
        }
        S.pos -= v * dt;
        if (S.pos >= 1) { S.pos = 1; roundWon(); }
        else if (S.pos <= 0) { S.pos = 0; roundLost(); }
        const sec = Math.floor(S.t);
        if (sec !== S.shownTimer) { S.shownTimer = sec; hud(); }
      }
      render(now);
    }
    S.last = performance.now();
    ctx.setInterval(tick, 16);

    // ---------- Écrans de la console ----------
    function showIntro() {
      S.phase = "intro";
      const f = foe();
      const first = S.round === 0;
      stage.innerHTML = `
        <div class="beam-card">
          <p class="beam-kicker">${first ? "BRAS DE FER D'ÉNERGIE" : `ADVERSAIRE ${S.round + 1}/6`}</p>
          <div class="beam-vs-pic"><span>${f.face}</span><img alt="${esc(f.name)}" referrerpolicy="origin" decoding="async"></div>
          <h3 class="beam-vs">${esc(f.name.toUpperCase())}</h3>
          <p class="beam-epithet">${esc(f.epithet)} • attaque : <b>${esc(f.attack)}</b></p>
          ${first ? `<ul class="beam-rules">
            <li><b>${esc(f.name)}</b> pousse sans arrêt, de plus en plus fort.</li>
            <li>Bonne réponse = grosse poussée du Kamehameha. Enchaîne pour pousser encore plus fort !</li>
            <li>Erreur = recul. Si la boule d'énergie t'atteint, c'est fini.</li>
            <li>À partir de Freezer : 3 réponses au lieu de 2, et des questions de plus en plus pointues.</li>
            <li>Clavier : <kbd>←</kbd> <kbd>→</kbd> ou <kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> (ou <kbd>A</kbd> <kbd>B</kbd> <kbd>C</kbd>).</li>
          </ul>` : `<p class="beam-hint">Il pousse plus fort que le précédent${f.surge ? " et passe parfois à pleine puissance" : ""}.${f.choices > 2 ? " <b>3 réponses possibles !</b>" : ""} Tiens bon !</p>`}
          <button type="button" class="primary-btn beam-go">${first ? "C'EST PARTI !" : "AU COMBAT !"}</button>
        </div>`;
      stage.querySelector(".beam-go").addEventListener("click", beginRound);
      attachPortrait(stage.querySelector(".beam-vs-pic img"), stage.querySelector(".beam-vs-pic"), f);
      S.pos = START; S.t = 0; S.shownTimer = -1;
      setFoeVisual();
      hud();
    }

    function beginRound() {
      if (S.phase !== "intro") return;
      S.phase = "countdown";
      S.pos = START; S.t = 0; S.streak = 0; S.surging = false; S.surgeWarn = false;
      S.surgeAt = 6 + Math.random() * 4;
      stage.innerHTML = `<div class="beam-card beam-count"><b>3</b></div>`;
      const b = stage.querySelector("b");
      let n = 3;
      const step = () => {
        n--;
        if (n > 0) { b.textContent = n; retrigger(b, "beam-pop"); ctx.setTimeout(step, 550); }
        else { shout("KA…ME…HA…ME…HAAA !", "beam-me"); S.phase = "fight"; S.last = performance.now(); nextQuestion(); }
      };
      retrigger(b, "beam-pop");
      ctx.setTimeout(step, 550);
    }

    function nextQuestion() {
      if (S.phase !== "fight") return;
      const q = pickQuestion(foe().levels);
      if (!q) { roundLost(); return; }
      const wrongs = ctx.shuffle(q.options.filter(o => o !== q.answer));
      const opts = ctx.shuffle([q.answer].concat(wrongs.slice(0, foe().choices - 1)));
      S.q = { q, opts, ok: opts.indexOf(q.answer) };
      S.locked = false;
      S.qShownAt = performance.now();
      stage.innerHTML = `
        <div class="beam-quiz">
          <div class="beam-qmeta"><span>${esc(q.category || "Quiz")}</span><span class="beam-diff beam-diff-${esc(q.difficulty || "")}">${esc(q.difficulty || "")}</span>
            <span class="beam-streak${S.streak >= 2 ? " on" : ""}">SÉRIE ×${S.streak}</span></div>
          <p class="beam-q">${esc(q.question)}</p>
          <div class="beam-choices beam-n${opts.length}">
            ${opts.map((o, i) => `<button type="button" class="answer beam-choice" data-i="${i}">
              <b>${"ABC"[i]}</b><span>${esc(o)}</span><kbd>${opts.length === 2 ? (i ? "→" : "←") : i + 1}</kbd></button>`).join("")}
          </div>
          <p class="beam-feedback" aria-live="polite"></p>
        </div>`;
      stage.querySelectorAll(".beam-choice").forEach(btn =>
        btn.addEventListener("click", () => answer(+btn.dataset.i)));
      retrigger(stage.firstElementChild, "beam-in");
    }

    function answer(i) {
      if (S.phase !== "fight" || S.locked || !S.q) return;
      S.locked = true;
      const ok = i === S.q.ok;
      const elapsed = (performance.now() - S.qShownAt) / 1000;
      const btns = stage.querySelectorAll(".beam-choice");
      btns.forEach(b => { b.disabled = true; });
      btns[S.q.ok].classList.add("correct");
      const fb = stage.querySelector(".beam-feedback");
      S.total++;
      ctx.recordAnswer(ok);
      ctx.beep(ok);
      if (ok) {
        S.good++; S.streak++; S.best = Math.max(S.best, S.streak);
        const fast = elapsed < 2.2;
        const push = PUSH + PUSH_STREAK * Math.min(S.streak - 1, 5) + (fast ? PUSH_FAST : 0);
        S.pos += push;
        S.impulse = 1;
        const pts = Math.round((100 + 25 * Math.min(S.streak - 1, 8) + (fast ? 50 : 0)) * (1 + 0.25 * S.round));
        S.score += pts;
        fb.className = "beam-feedback ok";
        fb.textContent = `+${fmt(pts)} • POUSSÉE${S.streak >= 3 ? ` ×${S.streak}` : ""}${fast ? " • ÉCLAIR !" : ""}`;
        retrigger(ball, "beam-burst");
        retrigger(arena, "beam-push");
        if (S.streak >= 3 && S.streak % 2 === 1) shout(S.streak >= 5 ? "KAIOKEN ×" + S.streak + " !" : "ÇA POUSSE !", "beam-me");
        hud();
        ctx.setTimeout(nextQuestion, 380);
      } else {
        btns[i].classList.add("wrong");
        S.streak = 0;
        S.pos -= RECOIL;
        S.impulse = 0.6;
        fb.className = "beam-feedback ko";
        fb.innerHTML = `RECUL ! Réponse : <b>${esc(S.q.q.answer)}</b>`;
        retrigger(arena, "beam-hit");
        ctx.setTimeout(nextQuestion, 1150);
      }
      if (S.pos >= 1) { S.pos = 1; roundWon(); }
      else if (S.pos <= 0) { S.pos = 0; roundLost(); }
    }

    function roundWon() {
      if (S.phase !== "fight") return;
      S.phase = "won";
      S.surging = false; arena.classList.remove("beam-surge", "beam-danger");
      S.won++;
      const f = foe();
      const bonus = 400 * (S.round + 1) + Math.max(0, Math.round((40 - S.t) * 10));
      S.score += bonus;
      S.impulse = 1.4;
      arena.classList.add("beam-ko-opp");
      retrigger(flash, "beam-flash-on");
      shout("K.O. !", "beam-ko");
      hud();
      const last = S.round >= FOES.length - 1;
      stage.innerHTML = `
        <div class="beam-card beam-win">
          <p class="beam-kicker">MANCHE ${S.round + 1} GAGNÉE</p>
          <h3>${esc(f.name)} est balayé !</h3>
          <p class="beam-epithet">Bonus de victoire : <b>+${fmt(bonus)}</b> • ${Math.floor(S.t)} s de combat</p>
          <button type="button" class="primary-btn beam-go">${last ? "VOIR LE BILAN" : "ADVERSAIRE SUIVANT"}</button>
        </div>`;
      const go = stage.querySelector(".beam-go");
      go.disabled = true;
      ctx.setTimeout(() => { go.disabled = false; }, 700);
      go.addEventListener("click", () => {
        if (S.phase !== "won" || go.disabled) return;
        if (last) { end(true); return; }
        S.round++;
        showIntro();
      });
    }

    function roundLost() {
      if (S.phase !== "fight") return;
      S.phase = "lost";
      S.surging = false; arena.classList.remove("beam-surge", "beam-danger");
      S.impulse = 1.4;
      arena.classList.add("beam-ko-me");
      retrigger(flash, "beam-flash-on");
      shout("SUBMERGÉ…", "beam-ko beam-ko-bad");
      stage.querySelectorAll(".beam-choice").forEach(b => { b.disabled = true; });
      hud();
      ctx.setTimeout(() => end(false), 1700);
    }

    let ended = false;
    function end(victory) {
      if (ended) return;
      ended = true; alive = false;
      const f = foe();
      ctx.finish({
        title: victory ? "Jiren est vaincu !" : `Balayé par ${f.name}…`,
        message: victory
          ? "Ton Kamehameha a écrasé les six adversaires. Le guerrier le plus fort, c'est toi !"
          : S.won
            ? `Tu as repoussé ${S.won} adversaire${S.won > 1 ? "s" : ""} avant de céder face à ${f.the} de ${f.name}.`
            : `${f.the.charAt(0).toUpperCase() + f.the.slice(1)} de ${f.name} a eu raison de ton Kamehameha. Entraîne-toi et reviens !`,
        score: S.score,
        details: [
          { value: `${S.won}/6`, label: "ADVERSAIRES" },
          { value: `${S.good}/${S.total}`, label: "BONNES RÉPONSES" },
          { value: `×${S.best}`, label: "MEILLEURE SÉRIE" }
        ]
      });
    }

    // ---------- Clavier ----------
    ctx.onKey(e => {
      if (!root.isConnected || e.repeat || e.ctrlKey || e.metaKey || e.altKey) return;
      const k = e.key;
      if (S.phase === "fight") {
        let i = -1;
        const n = S.q ? S.q.opts.length : 2;
        const low = k.length === 1 ? k.toLowerCase() : k;
        if (k === "ArrowLeft") i = 0;
        else if (k === "ArrowRight") i = n - 1;
        else if ((k === "ArrowUp" || k === "ArrowDown") && n === 3) i = 1;
        else if ("123".includes(low) && low.length === 1) i = +low - 1;
        else if ("abc".includes(low) && low.length === 1) i = "abc".indexOf(low);
        if (i >= n) i = -1;
        if (i >= 0) { e.preventDefault(); answer(i); }
      } else if ((S.phase === "intro" || S.phase === "won") && (k === "Enter" || k === " ")) {
        const go = stage.querySelector(".beam-go");
        if (go && !go.disabled && document.activeElement !== go) { e.preventDefault(); go.click(); }
      }
    });

    showIntro();
  }

  (window.QUIZ_GAMES = window.QUIZ_GAMES || []).push({
    id: "beam",
    order: 2,
    icon: "🌊",
    color: "#38b6ff",
    small: "BRAS DE FER • QUESTIONS ÉCLAIR",
    title: "DUEL DE KAMEHAMEHA",
    tagline: "Repousse l'attaque adverse à coups de bonnes réponses\u00a0!",
    objective: "Réponds vite et juste pour repousser la boule d'énergie jusqu'à l'adversaire. 6 manches, de Raditz à Jiren.",
    start
  });
})();
