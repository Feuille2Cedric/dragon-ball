/* =====================================================================
   DRAGON RADAR — jeu arcade Dragon Ball (id « radar »)
   Grille 7×7 façon écran de radar : chaque scan coûte 1 énergie et
   affiche la distance (Tchebychev, diagonales comprises) jusqu'à la
   Dragon Ball la plus proche. Trouver une boule = question QCM :
   juste → boule récupérée, faux → elle s'envole ailleurs.
   Les 7 réunies → invocation de Shenron.
   ===================================================================== */
(function () {
  "use strict";

  const SIZE = 7;
  const ENERGY = 22;
  const BALLS = 7;
  const LEVELS = ["facile", "moyen", "difficile", "impossible"];
  const LEVEL_LABEL = { facile: "FACILE", moyen: "MOYEN", difficile: "DIFFICILE", impossible: "IMPOSSIBLE" };
  // Difficulté visée selon le numéro de la boule (1 → 7)
  const BALL_LEVEL = ["facile", "facile", "moyen", "moyen", "difficile", "difficile", "impossible"];
  const PTS_BALL = 1000;
  const PTS_ENERGY = 100;

  // Disposition des étoiles (coordonnées sur 100) pour 1 à 7 étoiles
  const hex = Array.from({ length: 6 }, (_, k) => {
    const a = (Math.PI / 3) * k - Math.PI / 2;
    return [50 + 23 * Math.cos(a), 50 + 23 * Math.sin(a)];
  });
  const STAR_POS = {
    1: [[50, 50]],
    2: [[36, 50], [64, 50]],
    3: [[50, 34], [35, 60], [65, 60]],
    4: [[36, 36], [64, 36], [36, 64], [64, 64]],
    5: [[50, 30], [30, 47], [70, 47], [38, 70], [62, 70]],
    6: [[30, 40], [50, 40], [70, 40], [30, 62], [50, 62], [70, 62]],
    7: [[50, 50]].concat(hex)
  };
  const STAR_R = { 1: 17, 2: 13, 3: 12, 4: 11, 5: 10, 6: 9, 7: 9 };

  function starPoints(cx, cy, r) {
    const pts = [];
    for (let i = 0; i < 10; i++) {
      const rad = i % 2 ? r * 0.43 : r;
      const a = -Math.PI / 2 + (Math.PI / 5) * i;
      pts.push((cx + rad * Math.cos(a)).toFixed(1) + "," + (cy + rad * Math.sin(a)).toFixed(1));
    }
    return pts.join(" ");
  }

  // Boule orange dessinée en CSS + étoiles rouges en SVG inline
  function ballHTML(n, extra) {
    const r = STAR_R[n] || 10;
    const stars = (STAR_POS[n] || []).map(p => '<polygon points="' + starPoints(p[0], p[1], r) + '"/>').join("");
    return '<span class="radar-ball ' + (extra || "") + '" data-stars="' + n + '" aria-hidden="true">' +
      '<svg viewBox="0 0 100 100" focusable="false">' + stars + "</svg></span>";
  }

  function el(tag, cls, html) {
    const e = document.createElement(tag);
    if (cls) e.className = cls;
    if (html != null) e.innerHTML = html;
    return e;
  }

  function cheb(a, b) {
    return Math.max(Math.abs((a % SIZE) - (b % SIZE)), Math.abs(Math.floor(a / SIZE) - Math.floor(b / SIZE)));
  }

  const plural = (n, w) => n + " " + w + (n > 1 ? "s" : "");
  const fmt = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, " ");
  const starsLabel = n => "Boule à " + plural(n, "étoile");

  // Silhouette originale de dragon (SVG inline, aucun visuel officiel)
  const SHENRON_SVG =
    '<svg class="radar-shenron-svg" viewBox="0 0 300 380" aria-hidden="true" focusable="false">' +
    '<defs><linearGradient id="radarShenBody" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#5ff07a"/><stop offset=".55" stop-color="#1fa443"/><stop offset="1" stop-color="#0b5d28"/></linearGradient>' +
    '<radialGradient id="radarShenEye"><stop offset="0" stop-color="#fff2a8"/><stop offset=".45" stop-color="#ff3b2f"/><stop offset="1" stop-color="#8a0d0d"/></radialGradient></defs>' +
    '<g class="radar-shen-body">' +
    '<path class="radar-shen-outline" pathLength="1" d="M150 372 C 30 345, 30 268, 140 250 S 285 180, 175 135 S 50 98, 118 70"/>' +
    '<path class="radar-shen-main" pathLength="1" d="M150 372 C 30 345, 30 268, 140 250 S 285 180, 175 135 S 50 98, 118 70"/>' +
    '<path class="radar-shen-belly" d="M150 372 C 30 345, 30 268, 140 250 S 285 180, 175 135 S 50 98, 118 70"/>' +
    '<path class="radar-shen-spikes" d="M64 312 l-14 -10 l18 -2 M70 276 l-12 -14 l18 4 M206 210 l16 -8 l-6 16 M226 170 l18 -2 l-12 12 M142 118 l-6 -16 l14 8 M98 98 l-14 -8 l16 -2"/>' +
    "</g>" +
    '<g class="radar-shen-head" transform="translate(126 62)">' +
    '<path class="radar-shen-mane" d="M-30 6 l-22 -4 l14 -10 l-20 -12 l20 -2 l-10 -18 l20 8 l2 -18 l12 16 z"/>' +
    '<path class="radar-shen-horn" d="M-14 -16 Q -26 -52 2 -66"/><path class="radar-shen-horn" d="M2 -18 Q 4 -48 32 -54"/>' +
    '<path class="radar-shen-skull" d="M-30 -2 Q -26 -30 4 -28 Q 30 -26 56 -8 Q 66 0 60 8 Q 40 12 20 12 Q -4 24 -28 14 Z"/>' +
    '<path class="radar-shen-jaw" d="M-22 14 Q 10 30 52 14 Q 48 24 30 26 Q 4 34 -20 22 Z"/>' +
    '<path class="radar-shen-teeth" d="M24 12 l3 7 l3 -7 M34 11 l3 7 l3 -7 M44 10 l2 6 l3 -6"/>' +
    '<ellipse class="radar-shen-brow" cx="10" cy="-18" rx="14" ry="5" transform="rotate(12 10 -18)"/>' +
    '<circle class="radar-shen-eye" cx="12" cy="-12" r="6"/>' +
    '<path class="radar-shen-whisker" d="M58 4 Q 96 -6 112 -46"/><path class="radar-shen-whisker" d="M54 14 Q 98 22 110 64"/>' +
    "</g></svg>";

  // Visuel optionnel de Shenron (lien direct, aucune image dans le dépôt). Vide = dragon SVG original.
  // Si l'image ne charge pas, le dragon SVG prend le relais automatiquement.
  const SHENRON_IMG = "https://static.wikia.nocookie.net/dragonball/images/1/12/Shenron.png/revision/latest?cb=20150401085211&path-prefix=fr";
  function shenronVisual() {
    const svg = SHENRON_SVG;
    if (!SHENRON_IMG) return svg;
    return '<img class="radar-shenron-img" src="' + SHENRON_IMG + '" alt="Shenron" referrerpolicy="origin" decoding="async">' +
      '<div class="radar-shenron-backup">' + svg + "</div>";
  }

  const WISHES = [
    { label: "Ressusciter tous mes amis", answer: "C'est chose faite ! Tous tes amis reviennent à la vie… le prochain combat peut commencer." },
    { label: "Une petite culotte", answer: "Hé hé… Oolong avait déjà eu cette idée. Ton vœu est exaucé ! Ne demande pas d'où elle vient." },
    { label: "Un entraînement avec Son Goku", answer: "Exaucé ! Son Goku arrive, affamé et ravi : « Salut, moi c'est Goku ! On se fait un petit combat ? »" },
    { label: "Que Yamcha gagne enfin un combat", answer: "Ce vœu… dépasse mes pouvoirs. Même un dieu-dragon a ses limites." }
  ];

  (window.QUIZ_GAMES = window.QUIZ_GAMES || []).push({
    id: "radar",
    order: 1,
    icon: "📡",
    color: "#38e07b",
    small: "CHASSE AU TRÉSOR • 7 DRAGON BALLS",
    title: "DRAGON RADAR",
    tagline: "Scanne, localise et réunis les 7 Dragon Balls\u00a0!",
    objective: "Scanne la grille (22 énergies) : le chiffre = distance de la boule la plus proche. Réponds juste pour l'attraper !",

    start(ctx) {
      const root = ctx.root;
      const rm = !!ctx.reducedMotion;
      const wait = ms => (rm ? Math.min(ms, 120) : ms);
      root.innerHTML = "";

      // ---------- Banque de questions par difficulté ----------
      const pools = {};
      LEVELS.forEach(l => (pools[l] = []));
      (ctx.questions || []).forEach(q => {
        if (!q || !q.question || !q.answer || !Array.isArray(q.options) || q.options.length < 2) return;
        if (!q.options.includes(q.answer)) return;
        (pools[LEVELS.includes(q.difficulty) ? q.difficulty : "moyen"]).push(q);
      });
      LEVELS.forEach(l => ctx.shuffle(pools[l]));
      const used = new Set();
      function pickQuestion(level) {
        const idx = LEVELS.indexOf(level);
        // repli : niveau visé, puis les plus proches (d'abord plus facile)
        const order = [idx];
        for (let d = 1; d < LEVELS.length; d++) {
          if (idx - d >= 0) order.push(idx - d);
          if (idx + d < LEVELS.length) order.push(idx + d);
        }
        for (const i of order) {
          const q = pools[LEVELS[i]].find(x => !used.has(x));
          if (q) { used.add(q); return q; }
        }
        // tout a été utilisé : on recycle
        used.clear();
        for (const i of order) if (pools[LEVELS[i]].length) { const q = pools[LEVELS[i]][0]; used.add(q); return q; }
        return null;
      }

      // ---------- Mini-écran de règles ----------
      function intro() {
        mode = "intro";
        ctx.hud({ label: "DRAGON RADAR", score: "0 POINT", timer: "⚡ " + ENERGY, progress: 0 });
        root.innerHTML = "";
        const box = el("div", "radar-intro panel");
        box.innerHTML =
          '<div class="radar-intro-balls">' + [1, 2, 3, 4, 5, 6, 7].map(n => ballHTML(n)).join("") + "</div>" +
          '<p class="eyebrow">MISSION CAPSULE CORP.</p>' +
          '<h2 class="radar-intro-title">DRAGON RADAR</h2>' +
          '<ul class="radar-rules">' +
          "<li><b>📡</b><span>Touche une case pour la <strong>scanner</strong> : 1 scan = 1 énergie (tu en as " + ENERGY + ").</span></li>" +
          "<li><b>2</b><span>Le chiffre indique la distance en cases de la <strong>boule la plus proche</strong>, diagonales comprises.</span></li>" +
          "<li><b>❓</b><span>Boule détectée ? Réponds à la question : juste, elle est à toi ; faux, <strong>elle s'envole</strong> ailleurs !</span></li>" +
          "<li><b>🐉</b><span>Les questions se corsent à chaque boule. Réunis les 7 pour invoquer <strong>Shenron</strong>.</span></li>" +
          "</ul>";
        const go = el("button", "primary-btn radar-go", "C'EST PARTI <span>›</span>");
        go.type = "button";
        go.addEventListener("click", play);
        box.appendChild(go);
        root.appendChild(box);
      }

      // ---------- État de la partie ----------
      let mode = "intro";
      let shown = [];
      let energy, hidden, scanned, caughtAt, collected, asked, good, cursor, busy, lastScan;
      let wrap, stage, device, screen, grid, cells, readout, energyBar, energyNum, slots, quizBox, endBox;

      function play() {
        energy = ENERGY;
        collected = 0;
        asked = 0;
        good = 0;
        cursor = 24;
        busy = false;
        lastScan = -1;
        scanned = new Set();
        caughtAt = new Map();
        shown = [];
        const all = ctx.shuffle(Array.from({ length: SIZE * SIZE }, (_, i) => i));
        hidden = all.slice(0, BALLS);
        buildBoard();
        root._radarDebug = () => ({ hidden: hidden.slice(), energy, collected, mode }); // aide aux tests automatisés
        mode = "radar";
        refresh();
        setReadout("RADAR PRÊT", "Touche une case pour lancer un scan.");
      }

      function buildBoard() {
        root.innerHTML = "";
        wrap = el("div", "radar-game");

        // Énergie
        const top = el("div", "radar-top");
        top.innerHTML = '<span class="radar-top-label">⚡ ÉNERGIE</span>';
        energyBar = el("div", "radar-energy");
        for (let i = 0; i < ENERGY; i++) energyBar.appendChild(el("i"));
        energyNum = el("b", "radar-energy-num", String(ENERGY));
        top.append(energyBar, energyNum);

        // Scène (ciel) + appareil
        stage = el("div", "radar-stage");
        device = el("div", "radar-device");
        device.innerHTML = '<span class="radar-knob" aria-hidden="true"></span><span class="radar-brand" aria-hidden="true">CAPSULE CORP.</span>';
        screen = el("div", "radar-screen");
        grid = el("div", "radar-grid");
        grid.setAttribute("role", "grid");
        grid.setAttribute("aria-label", "Écran du Dragon Radar, 7 cases sur 7");
        cells = [];
        for (let i = 0; i < SIZE * SIZE; i++) {
          const c = el("button", "radar-cell");
          c.type = "button";
          c.dataset.i = i;
          c.setAttribute("aria-label", "Case " + "ABCDEFG"[i % SIZE] + (Math.floor(i / SIZE) + 1) + ", non scannée");
          c.addEventListener("click", () => scan(i));
          c.addEventListener("focus", () => (cursor = i));
          cells.push(c);
          grid.appendChild(c);
        }
        screen.append(grid, el("div", "radar-sweep"), el("div", "radar-rings"), el("div", "radar-center"));
        readout = el("div", "radar-readout");
        readout.setAttribute("aria-live", "polite");
        readout.innerHTML = "<b></b><span></span>";
        device.append(screen, readout);
        stage.appendChild(device);
        if (rm) stage.classList.add("radar-still");

        // Collection des 7 boules
        const col = el("div", "radar-collection");
        col.innerHTML = '<span class="radar-top-label">DRAGON BALLS</span>';
        const row = el("div", "radar-slots");
        slots = [];
        for (let n = 1; n <= BALLS; n++) {
          const s = el("span", "radar-slot", ballHTML(n, "radar-ball-ghost"));
          s.title = starsLabel(n);
          slots.push(s);
          row.appendChild(s);
        }
        col.appendChild(row);

        wrap.append(top, stage, col);
        root.appendChild(wrap);
      }

      function nearest(i) {
        let d = Infinity;
        hidden.forEach(h => (d = Math.min(d, cheb(i, h))));
        return d;
      }

      function setReadout(title, text) {
        readout.querySelector("b").textContent = title;
        readout.querySelector("span").textContent = text;
      }

      function score() {
        return collected * PTS_BALL;
      }

      function hud() {
        ctx.hud({
          label: "BOULES " + collected + "/" + BALLS,
          score: fmt(score()) + (score() > 1 ? " POINTS" : " POINT"),
          timer: "⚡ " + energy,
          progress: collected / BALLS
        });
      }

      // Redessine la grille : les distances sont recalculées en direct
      function refresh() {
        cells.forEach((c, i) => {
          if (!scanned.has(i) || caughtAt.has(i)) shown[i] = null;
          const name = "ABCDEFG"[i % SIZE] + (Math.floor(i / SIZE) + 1);
          c.className = "radar-cell";
          c.innerHTML = "";
          if (caughtAt.has(i)) {
            c.classList.add("is-caught");
            c.innerHTML = '<span class="radar-cell-caught">' + ballHTML(caughtAt.get(i)) + "</span>";
            c.setAttribute("aria-label", "Case " + name + ", boule récupérée");
          } else if (scanned.has(i)) {
            const d = nearest(i);
            c.classList.add("is-scanned");
            if (d === Infinity) {
              c.innerHTML = '<span class="radar-num">·</span>';
              c.setAttribute("aria-label", "Case " + name + ", vide");
            } else {
              c.classList.add("d" + Math.min(d, 4));
              // n'anime le chiffre que s'il vient d'apparaître ou de changer
              const fresh = shown[i] !== d ? " is-fresh" : "";
              c.innerHTML = '<span class="radar-num' + fresh + '">' + d + "</span>";
              shown[i] = d;
              c.setAttribute("aria-label", "Case " + name + ", boule la plus proche à " + plural(d, "case"));
            }
          } else {
            c.setAttribute("aria-label", "Case " + name + ", non scannée");
          }
          if (i === lastScan) c.classList.add("is-last");
        });
        energyBar.querySelectorAll("i").forEach((b, k) => b.classList.toggle("on", k < energy));
        energyBar.classList.toggle("low", energy <= 5);
        energyNum.textContent = energy;
        slots.forEach((s, k) => s.classList.toggle("filled", k < collected));
        hud();
      }

      function ping(i, cls) {
        const p = el("span", "radar-ping " + (cls || ""));
        p.style.left = ((i % SIZE) + 0.5) / SIZE * 100 + "%";
        p.style.top = (Math.floor(i / SIZE) + 0.5) / SIZE * 100 + "%";
        screen.appendChild(p);
        ctx.setTimeout(() => p.remove(), 1100);
      }

      function scan(i) {
        if (mode !== "radar" || busy) return;
        if (scanned.has(i) || caughtAt.has(i) || energy <= 0) {
          cells[i].classList.remove("radar-nope");
          void cells[i].offsetWidth;
          cells[i].classList.add("radar-nope");
          return;
        }
        energy--;
        scanned.add(i);
        lastScan = i;
        const found = hidden.includes(i);
        if (found) {
          busy = true;
          ping(i, "is-hit");
          refresh();
          cells[i].classList.add("is-blip");
          cells[i].innerHTML = '<span class="radar-blip"></span>';
          setReadout("BIP BIP BIP !", "Dragon Ball détectée ! Prépare-toi à l'attraper…");
          ctx.beep(true);
          ctx.setTimeout(() => { busy = false; askQuestion(i); }, wait(900));
          return;
        }
        ping(i);
        refresh();
        const d = nearest(i);
        if (d === 1) setReadout("SIGNAL : 1 CASE", "Tout proche ! Une boule touche cette case (diagonales comprises).");
        else if (d === 2) setReadout("SIGNAL : 2 CASES", "Ça chauffe… une boule est à 2 cases d'ici.");
        else setReadout("SIGNAL : " + d + " CASES", "Rien dans le coin. La boule la plus proche est à " + d + " cases.");
        if (energy <= 0) {
          busy = true;
          ctx.setTimeout(() => { busy = false; outOfEnergy(); }, wait(900));
        } else if (energy === 3) {
          setReadout("⚠ BATTERIE FAIBLE", "Plus que 3 scans ! Distance actuelle : " + plural(d, "case") + ".");
        }
      }

      // ---------- Question ----------
      function askQuestion(cell) {
        const n = collected + 1;
        const level = BALL_LEVEL[n - 1];
        const q = pickQuestion(level);
        mode = "quiz";
        if (!q) {
          // Aucune question disponible : la boule est offerte
          catchBall(cell);
          backToRadar();
          return;
        }
        device.classList.add("radar-hidden");
        if (quizBox) quizBox.remove();
        quizBox = el("div", "radar-quiz panel");
        const realLevel = LEVELS.includes(q.difficulty) ? q.difficulty : level;
        quizBox.innerHTML =
          '<div class="radar-quiz-head">' + ballHTML(n, "radar-ball-big") +
          '<div class="radar-quiz-title"><small>DRAGON BALL DÉTECTÉE</small><strong></strong>' +
          '<em><span class="radar-tag"></span><span class="radar-tag radar-tag-level"></span></em></div></div>' +
          '<p class="radar-quiz-hint">Bonne réponse : elle est à toi. Mauvaise : elle s\'envole !</p>';
        quizBox.querySelector("strong").textContent = starsLabel(n);
        quizBox.querySelector(".radar-tag").textContent = q.category || "Dragon Ball";
        quizBox.querySelector(".radar-tag-level").textContent = LEVEL_LABEL[realLevel];
        if (q.image) {
          const fig = el("div", "radar-quiz-img");
          const img = new Image();
          img.alt = "Indice visuel";
          img.src = q.image;
          img.onerror = () => fig.remove();
          fig.appendChild(img);
          quizBox.appendChild(fig);
        }
        const h = el("h3", "radar-q");
        h.textContent = q.question;
        quizBox.appendChild(h);
        const answers = el("div", "answers radar-answers");
        const opts = ctx.shuffle(q.options.slice());
        const buttons = opts.map((o, k) => {
          const b = el("button", "answer");
          b.type = "button";
          b.innerHTML = "<b>" + "ABCD"[k] + "</b><span></span>";
          b.querySelector("span").textContent = o;
          b.addEventListener("click", () => answer(o));
          answers.appendChild(b);
          return b;
        });
        quizBox.appendChild(answers);
        const fb = el("p", "radar-feedback");
        fb.setAttribute("aria-live", "polite");
        const ex = el("p", "explanation");
        const next = el("button", "primary-btn radar-next hidden", "CONTINUER <span>›</span>");
        next.type = "button";
        quizBox.append(fb, ex, next);
        stage.appendChild(quizBox);
        const r = quizBox.getBoundingClientRect();
        if (r.top < 0 || r.top > innerHeight * 0.6) quizBox.scrollIntoView({ block: "start", behavior: rm ? "auto" : "smooth" });

        let done = false;
        quizBox._answer = k => { if (buttons[k]) buttons[k].click(); };
        function answer(choice) {
          if (done) return;
          done = true;
          mode = "quiz-done";
          asked++;
          const ok = choice === q.answer;
          ctx.recordAnswer(ok);
          ctx.beep(ok);
          buttons.forEach(b => {
            b.disabled = true;
            const t = b.querySelector("span").textContent;
            if (t === q.answer) b.classList.add("correct");
            else if (t === choice) b.classList.add("wrong");
          });
          const big = quizBox.querySelector(".radar-ball-big");
          if (ok) {
            good++;
            big.classList.add("is-caught");
            fb.className = "radar-feedback ok";
            fb.textContent = "Attrapée ! " + starsLabel(n) + " ajoutée à ta collection.";
            catchBall(cell);
          } else {
            big.classList.add("is-fleeing");
            big.insertAdjacentHTML("afterend", '<span class="radar-puff" aria-hidden="true">💨</span>');
            fb.className = "radar-feedback ko";
            fb.textContent = "Raté ! La boule s'envole vers une autre case… Réponse : " + q.answer + ".";
            flee(cell);
          }
          if (q.explanation) { ex.textContent = q.explanation; ex.classList.add("show"); }
          const last = collected >= BALLS || energy <= 0;
          next.innerHTML = (collected >= BALLS ? "INVOQUER SHENRON" : last ? "VOIR LE RADAR" : "RETOUR AU RADAR") + " <span>›</span>";
          next.classList.remove("hidden");
          next.addEventListener("click", backToRadar, { once: true });
          next.focus({ preventScroll: true });
        }
      }

      function catchBall(cell) {
        hidden = hidden.filter(h => h !== cell);
        collected++;
        caughtAt.set(cell, collected);
      }

      function flee(cell) {
        hidden = hidden.filter(h => h !== cell);
        const blocked = c => c === cell || hidden.includes(c) || caughtAt.has(c);
        let free = [];
        for (let c = 0; c < SIZE * SIZE; c++) if (!blocked(c) && !scanned.has(c)) free.push(c);
        if (!free.length) {
          // grille saturée : on libère une case scannée
          for (let c = 0; c < SIZE * SIZE; c++) if (!blocked(c)) free.push(c);
        }
        const dest = free[Math.floor(Math.random() * free.length)];
        scanned.delete(dest);
        hidden.push(dest);
      }

      function backToRadar() {
        if (quizBox) { quizBox.remove(); quizBox = null; }
        device.classList.remove("radar-hidden");
        mode = "radar";
        refresh();
        if (collected > 0 && collected <= BALLS) {
          const s = slots[collected - 1];
          if (caughtAt.size === collected && lastScan >= 0 && caughtAt.get(lastScan) === collected) {
            s.classList.remove("pop");
            void s.offsetWidth;
            s.classList.add("pop");
          }
        }
        if (collected >= BALLS) { summon(); return; }
        const r = device.getBoundingClientRect();
        if (r.top < -40) device.scrollIntoView({ block: "start", behavior: rm ? "auto" : "smooth" });
        if (caughtAt.get(lastScan) === collected && collected > 0) {
          setReadout("BOULE RÉCUPÉRÉE !", "Encore " + plural(BALLS - collected, "boule") + " à trouver. Le radar recalcule…");
        } else {
          setReadout("ELLE S'EST ENVOLÉE !", "La boule a filé vers une case non scannée. Le radar recalcule !");
        }
        if (energy <= 0) outOfEnergy();
      }

      // ---------- Fin : énergie épuisée ----------
      function outOfEnergy() {
        if (mode === "end") return;
        mode = "end";
        hidden.forEach(h => {
          cells[h].classList.add("is-reveal");
          cells[h].innerHTML = '<span class="radar-blip"></span>';
        });
        device.classList.add("radar-dead");
        setReadout("BATTERIE À PLAT", "Les boules restantes clignotent sur l'écran… Il faudra recharger !");
        ctx.beep(false);
        endBox = el("div", "radar-endbar");
        const btn = el("button", "primary-btn", "VOIR LE BILAN <span>›</span>");
        btn.type = "button";
        btn.addEventListener("click", () => finish(false, null), { once: true });
        endBox.appendChild(btn);
        stage.appendChild(endBox);
        btn.focus({ preventScroll: true });
      }

      // ---------- Fin : invocation de Shenron ----------
      function summon() {
        mode = "end";
        device.classList.add("radar-hidden");
        stage.classList.add("radar-night");
        const s = el("div", "radar-summon");
        s.innerHTML =
          '<div class="radar-flash" aria-hidden="true"></div>' +
          '<div class="radar-bolts" aria-hidden="true"><i></i><i></i></div>' +
          '<div class="radar-clouds" aria-hidden="true"><i></i><i></i><i></i></div>' +
          '<div class="radar-beam" aria-hidden="true"></div>' +
          '<p class="radar-summon-call">« Sors de là, Shenron, et exauce mon vœu ! »</p>' +
          '<div class="radar-circle">' + [1, 2, 3, 4, 5, 6, 7].map(n => ballHTML(n)).join("") + "</div>" +
          '<div class="radar-shenron">' + shenronVisual() + "</div>" +
          '<div class="radar-wish"><p class="radar-wish-q">JE VAIS EXAUCER TON VŒU…</p><div class="radar-wish-list"></div></div>';
        stage.appendChild(s);
        const list = s.querySelector(".radar-wish-list");
        ctx.hud({ label: "SHENRON !", score: fmt(score()) + " POINTS", timer: "⚡ " + energy, progress: 1 });
        ctx.beep(true);
        const r = stage.getBoundingClientRect();
        if (r.top < 0) stage.scrollIntoView({ block: "start", behavior: rm ? "auto" : "smooth" });
        // Séquence : nuit → orage → colonne de lumière → apparition → vœux
        const img = s.querySelector(".radar-shenron-img");
        if (img) {
          img.addEventListener("error", () => s.querySelector(".radar-shenron").classList.add("is-fallback"), { once: true });
          if (img.complete && !img.naturalWidth) s.querySelector(".radar-shenron").classList.add("is-fallback");
        }
        ctx.setTimeout(() => s.classList.add("is-storm"), wait(900));
        ctx.setTimeout(() => s.classList.add("is-beam"), wait(1800));
        ctx.setTimeout(() => s.classList.add("is-rising"), wait(2600));
        ctx.setTimeout(() => {
          s.classList.add("is-wish");
          WISHES.forEach((w, k) => {
            const b = el("button", "secondary-btn radar-wish-btn");
            b.type = "button";
            b.textContent = w.label;
            b.addEventListener("click", () => grant(s, w), { once: true });
            list.appendChild(b);
            if (k === 0) b.focus({ preventScroll: true });
          });
        }, wait(4600));
      }

      function grant(s, w) {
        const wishBox = s.querySelector(".radar-wish");
        wishBox.innerHTML = "";
        const q = el("p", "radar-wish-q");
        q.textContent = "« " + w.label + " »";
        const a = el("p", "radar-wish-a");
        a.textContent = w.answer;
        const bye = el("p", "radar-wish-bye", "Shenron disparaît… et les 7 boules s'éparpillent aux quatre coins du monde.");
        const btn = el("button", "primary-btn", "VOIR LE BILAN <span>›</span>");
        btn.type = "button";
        btn.addEventListener("click", () => finish(true, w), { once: true });
        wishBox.append(q, a, bye, btn);
        ctx.setTimeout(() => s.classList.add("is-gone"), wait(1500));
        btn.focus({ preventScroll: true });
      }

      function finish(win, wish) {
        mode = "done";
        const total = collected * PTS_BALL + energy * PTS_ENERGY;
        ctx.finish({
          title: win ? "SHENRON INVOQUÉ !" : "BATTERIE À PLAT",
          message: win
            ? "Les 7 Dragon Balls sont réunies avec " + plural(energy, "énergie") + " en réserve. Vœu choisi : « " + wish.label + " »."
            : collected
              ? "Tu as récupéré " + plural(collected, "Dragon Ball") + " sur 7. Shenron attendra ta prochaine expédition !"
              : "Aucune Dragon Ball récupérée… Bulma va devoir recharger le radar !",
          score: total,
          details: [
            { value: collected + "/7", label: "DRAGON BALLS" },
            { value: energy + "/" + ENERGY, label: "ÉNERGIE RESTANTE" },
            { value: good + "/" + asked, label: "BONNES RÉPONSES" }
          ]
        });
      }

      // ---------- Clavier ----------
      ctx.onKey(e => {
        if (e.ctrlKey || e.metaKey || e.altKey) return;
        if (mode === "radar") {
          const moves = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] };
          const m = moves[e.key];
          if (!m || !cells) return;
          e.preventDefault();
          const x = Math.max(0, Math.min(SIZE - 1, (cursor % SIZE) + m[0]));
          const y = Math.max(0, Math.min(SIZE - 1, Math.floor(cursor / SIZE) + m[1]));
          cursor = y * SIZE + x;
          cells[cursor].focus();
        } else if (mode === "quiz" && quizBox) {
          const k = "1234".indexOf(e.key) >= 0 ? "1234".indexOf(e.key) : "abcd".indexOf(e.key.toLowerCase());
          if (k >= 0 && e.key.length === 1) { e.preventDefault(); quizBox._answer(k); }
        }
      });

      intro();
    }
  });
})();
