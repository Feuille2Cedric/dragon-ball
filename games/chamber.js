/* SALLE DE L'ESPRIT ET DU TEMPS — remettre 4 éléments dans l'ordre canon.
   Le joueur touche les cartes dans l'ordre (1-2-3-4), re-toucher une carte retire son numéro,
   puis il valide. 10 manches, points par élément bien placé, explication après chaque manche. */
(function(){
  "use strict";

  // items : TOUJOURS dans l'ordre correct. Exactitude avant tout : uniquement des ordres canon certains.
  const SERIES=[
    {cat:"Transformations",prompt:"Les transformations de Son Goku, dans l'ordre où il les obtient.",
      items:["Super Saiyan","Super Saiyan 2","Super Saiyan 3","Super Saiyan God"],
      explain:"Super Saiyan sur Namek face à Freezer, Super Saiyan 2 dévoilé contre Majin Vegeta, Super Saiyan 3 face à Majin Boo, puis Super Saiyan God dans Battle of Gods."},
    {cat:"Transformations",prompt:"Les états de Son Goku, du plus ancien au plus récent.",
      items:["Super Saiyan 3","Super Saiyan God","Super Saiyan Blue","Ultra Instinct (Signe)"],
      explain:"Le SSJ3 date de la saga Boo. Dans Super : God face à Beerus, Blue contre Freezer ressuscité, et l'Ultra Instinct surgit pendant le Tournoi du Pouvoir."},
    {cat:"Freezer",prompt:"Les formes de Freezer sur Namek, dans l'ordre où il les révèle.",
      items:["Première forme","Deuxième forme","Troisième forme","Forme finale"],
      explain:"Freezer se transforme trois fois sur Namek : la deuxième empale Krilin, la troisième au crâne allongé affronte Piccolo, puis la forme finale, lisse et compacte."},
    {cat:"Freezer",prompt:"Les visages de Freezer, du plus ancien au plus récent.",
      items:["Forme finale","Freezer à 100 %","Mecha-Freezer","Golden Freezer"],
      explain:"Forme finale puis 100 % contre Goku sur Namek, Mecha-Freezer découpé par Trunks sur Terre, et enfin Golden Freezer dans La Résurrection de F."},
    {cat:"Cell",prompt:"Les formes de Cell, dans l'ordre où il les atteint.",
      items:["Première forme","Deuxième forme","Forme parfaite","Super Perfect Cell"],
      explain:"Cell absorbe C-17 (deuxième forme), puis C-18 (forme parfaite). Après son auto-destruction, il se régénère en Super Perfect Cell."},
    {cat:"Majin Boo",prompt:"Les formes de Majin Boo, dans l'ordre de l'histoire.",
      items:["Le gros Boo","Super Boo","Super Boo après avoir absorbé Gohan","Boo originel (le petit)"],
      explain:"Le gros Boo expulse sa part maléfique, qui l'absorbe et devient Super Boo ; celui-ci absorbe Gotenks, Piccolo puis Gohan, avant de redevenir le petit Boo originel."},
    {cat:"Sagas",prompt:"Les grandes sagas de Dragon Ball Z, de la première à la dernière.",
      items:["Saga des Saiyans","Saga Freezer","Saga des Cyborgs et de Cell","Saga Majin Boo"],
      explain:"Raditz ouvre Z, Freezer règne sur Namek, les cyborgs du Dr Gero et Cell arrivent ensuite, et Majin Boo conclut la série."},
    {cat:"Sagas",prompt:"Les arcs de Dragon Ball (la série originale), dans l'ordre.",
      items:["La première quête (Pilaf)","L'Armée du Ruban Rouge","Piccolo Daimaō","23e Tenkaichi Budokai"],
      explain:"Après Pilaf et le 21e tournoi, Goku démantèle le Ruban Rouge, affronte Piccolo Daimaō après le 22e tournoi, puis Ma Junior au 23e."},
    {cat:"Tenkaichi Budokai",prompt:"Ces grands combats de Goku, du plus ancien au plus récent.",
      items:["Finale contre Jackie Chun","Finale contre Ten Shin Han","Combat contre Piccolo Daimaō","Finale contre Ma Junior"],
      explain:"21e tournoi : défaite face à Jackie Chun. 22e : défaite face à Ten Shin Han. Puis victoire sur Piccolo Daimaō, et enfin le titre au 23e contre Ma Junior."},
    {cat:"Sagas",prompt:"Les arcs de Dragon Ball Super, du premier au dernier.",
      items:["Beerus, le Dieu de la Destruction","La Résurrection de Freezer","Le tournoi Univers 6 contre Univers 7","Le Tournoi du Pouvoir"],
      explain:"Super démarre avec Beerus, enchaîne avec le retour de Freezer, le tournoi contre l'Univers 6 de Champa, Black Goku, puis le Tournoi du Pouvoir."},
    {cat:"Sagas",prompt:"La suite de Dragon Ball Super, dans l'ordre de l'histoire.",
      items:["Le Tournoi du Pouvoir","Le film Broly","L'arc Moro","L'arc Granola"],
      explain:"Le film Broly se déroule juste après le Tournoi du Pouvoir ; le manga enchaîne ensuite avec le sorcier Moro puis Granola le survivant."},
    {cat:"Films",prompt:"Les films canon de l'ère Super, du plus ancien au plus récent.",
      items:["Battle of Gods","La Résurrection de F","Broly","Super Hero"],
      explain:"Battle of Gods (2013), La Résurrection de F (2015), Dragon Ball Super : Broly (2018) et Super Hero (2022)."},
    {cat:"Séries",prompt:"Les séries animées, de la première diffusée à la plus récente.",
      items:["Dragon Ball","Dragon Ball Z","Dragon Ball GT","Dragon Ball Super"],
      explain:"Dragon Ball (1986), Dragon Ball Z (1989), Dragon Ball GT (1996), puis Dragon Ball Super à partir de 2015."},
    {cat:"Maîtres",prompt:"Les maîtres de Son Goku, dans l'ordre où il les rencontre.",
      items:["Kame Sennin","Maître Karin","Le Tout-Puissant","Maître Kaio"],
      explain:"Kame Sennin dès le début, Karin au sommet de sa tour pendant le Ruban Rouge, le Tout-Puissant avant le 23e tournoi, et Kaio après sa mort face à Raditz."},
    {cat:"Voyages",prompt:"Les planètes où Goku pose le pied, de la première à la dernière.",
      items:["La planète de Maître Kaio","Namek","Yardrat","La planète de Beerus"],
      explain:"Mort, il s'entraîne chez Kaio ; il combat Freezer sur Namek, apprend le déplacement instantané sur Yardrat, puis s'entraîne chez Beerus et Whis dans Super."},
    {cat:"Saga des Saiyans",prompt:"Les héros tombés face aux Saiyans, dans l'ordre.",
      items:["Yamcha","Chaozu","Ten Shin Han","Piccolo"],
      explain:"Yamcha est tué par un Saibaiman, Chaozu se fait exploser sur Nappa, Ten Shin Han s'épuise au Kikoho, puis Piccolo se sacrifie pour protéger Gohan."},
    {cat:"Saga Freezer",prompt:"Les membres du Commando Ginyu mis hors jeu, dans l'ordre.",
      items:["Gurdo","Recoome","Barta","Ginyu"],
      explain:"Vegeta tue Gurdo, Goku arrive et met KO Recoome puis Barta ; Ginyu, après son échange de corps raté, finit transformé en grenouille."},
    {cat:"Rencontres",prompt:"Les compagnons de Goku, dans l'ordre où il les rencontre.",
      items:["Bulma","Yamcha","Krilin","Ten Shin Han"],
      explain:"Bulma au tout premier chapitre, Yamcha dans le désert pendant la quête des boules, Krilin chez Kame Sennin, Ten Shin Han au 22e Tenkaichi Budokai."},
    {cat:"Famille",prompt:"Ces enfants de héros, du plus âgé au plus jeune.",
      items:["Son Gohan","Trunks","Son Goten","Pan"],
      explain:"Gohan naît avant la saga des Saiyans, Trunks pendant l'attente des cyborgs, Goten après le Cell Game, et Pan, fille de Gohan, après la saga Boo."},
    {cat:"Famille",prompt:"La famille Brief, du plus jeune au plus âgé.",
      items:["Bra","Trunks","Bulma","Docteur Brief"],
      explain:"Bra, petite sœur de Trunks, naît après la saga Boo ; Bulma est leur mère et le Docteur Brief, leur grand-père."},
    {cat:"Transformations",prompt:"Les transformations de Son Gohan, dans l'ordre où il les obtient.",
      items:["Super Saiyan","Super Saiyan 2","Gohan Ultime","Gohan Beast"],
      explain:"Super Saiyan dans la Salle de l'esprit et du temps, Super Saiyan 2 au Cell Game, Ultime grâce au Vieux Kaioshin, et Beast face à Cell Max dans Super Hero."},
    {cat:"Transformations",prompt:"Les transformations de Vegeta, dans l'ordre où il les obtient.",
      items:["Super Saiyan","Super Saiyan 2","Super Saiyan Blue","Ultra Ego"],
      explain:"Super Saiyan face aux cyborgs, Super Saiyan 2 en Majin Vegeta, Blue dans La Résurrection de F, et l'Ultra Ego de Beerus dans l'arc Granola du manga."},
    {cat:"Fusions",prompt:"Ces fusions, dans l'ordre de leur première apparition.",
      items:["Gotenks","Vegetto","Zamasu fusionné","Kefla"],
      explain:"Gotenks (danse de fusion) puis Vegetto (Potalas) contre Boo, Zamasu fusionné dans l'arc Black Goku, et Kefla au Tournoi du Pouvoir."},
    {cat:"Piccolo",prompt:"L'évolution de Piccolo, de la plus ancienne à la plus récente.",
      items:["Ma Junior au 23e tournoi","Fusion avec Nail","Fusion avec le Tout-Puissant","Piccolo Orange"],
      explain:"Ma Junior défie Goku au 23e tournoi, fusionne avec Nail sur Namek, avec le Tout-Puissant face aux cyborgs, puis devient Piccolo Orange dans Super Hero."},
    {cat:"Son Gohan",prompt:"Les grands adversaires de Gohan, dans l'ordre de l'histoire.",
      items:["Raditz","Cell","Super Boo","Cell Max"],
      explain:"Petit, il blesse Raditz d'un coup de tête rageur ; il terrasse Cell au Cell Game, défie Super Boo en Gohan Ultime et affronte Cell Max dans Super Hero."},
    {cat:"Dragon Balls",prompt:"Ces vœux exaucés par un dragon, du plus ancien au plus récent.",
      items:["La culotte d'Oolong","La jeunesse de Piccolo Daimaō","Polunga ressuscite Piccolo","Les Terriens oublient Majin Boo"],
      explain:"Oolong vole le vœu de Pilaf, Piccolo Daimaō retrouve sa jeunesse, Polunga ramène Piccolo sur Namek, et à la fin de Z la Terre oublie Majin Boo."},
    {cat:"Techniques",prompt:"Les techniques de Son Goku, dans l'ordre où il les maîtrise.",
      items:["Kamehameha","Kaioken","Déplacement instantané","Ultra Instinct"],
      explain:"Le Kamehameha copié sur Kame Sennin, le Kaioken appris chez Maître Kaio, le déplacement instantané sur Yardrat, et l'Ultra Instinct pendant Super."},
    {cat:"Saga Freezer",prompt:"Les événements sur Namek, dans l'ordre.",
      items:["Krilin et Gohan arrivent sur Namek","Goku affronte le Commando Ginyu","Freezer tue Krilin","Goku devient Super Saiyan"],
      explain:"Krilin et Gohan cherchent les boules, Goku arrive pour le Commando Ginyu, puis la mort de Krilin déclenche le premier Super Saiyan."},
    {cat:"Saga des Saiyans",prompt:"Les événements de la saga des Saiyans, dans l'ordre.",
      items:["Mort de Raditz","Entraînement chez Maître Kaio","Goku contre Nappa","Vegeta se transforme en Oozaru"],
      explain:"Goku meurt avec Raditz, s'entraîne chez Kaio, revient balayer Nappa, puis Vegeta crée une lune artificielle pour devenir Oozaru."},
    {cat:"Saga Cell",prompt:"Les événements de la saga Cell, dans l'ordre.",
      items:["Trunks tue Mecha-Freezer","Goku tombe malade du cœur","Cell devient parfait","Gohan passe Super Saiyan 2"],
      explain:"Trunks surgit du futur face à Freezer, la maladie cardiaque terrasse Goku contre C-19, Cell absorbe C-18, puis Gohan explose au Cell Game."},
    {cat:"Saga Majin Boo",prompt:"Les événements de la saga Boo, dans l'ordre.",
      items:["Babidi contrôle Vegeta","Majin Boo est libéré","Gotenks affronte Super Boo","Le Genkidama détruit Boo"],
      explain:"Majin Vegeta naît au 25e tournoi, son énergie aide à réveiller Boo, Gotenks défie Super Boo, et le Genkidama de Goku achève le petit Boo."},
    {cat:"Ruban Rouge",prompt:"La guerre contre le Ruban Rouge, dans l'ordre.",
      items:["La Tour Muscle","Défaite face à Tao Pai Pai","L'ascension de la Tour Karin","L'assaut du QG du Ruban Rouge"],
      explain:"Goku grimpe la tour du Général White, se fait battre par Tao Pai Pai, gravit la Tour Karin, puis élimine Tao et prend d'assaut le QG."},
    {cat:"Cyborgs",prompt:"Ces créations du Dr Gero, dans l'ordre où elles se dévoilent.",
      items:["C-19","C-17","C-16","Cell"],
      explain:"C-19 accompagne Gero (C-20) ; Gero réveille C-17 et C-18, qui activent ensuite C-16 ; Cell, né dans un labo secret, surgit plus tard."}
  ];

  const ROUNDS=10;
  const PTS_PLACE=100, PTS_PERFECT=200, PTS_FAST=100, FAST_SEC=20;
  const RATIO=365; // 1 jour dehors = 1 an dedans

  function el(tag,cls,html){const e=document.createElement(tag);if(cls)e.className=cls;if(html!=null)e.innerHTML=html;return e}
  function esc(s){return String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]))}
  function fmtPts(n){return n.toLocaleString("fr-FR").replace(/ | /g," ")+(n>1?" POINTS":" POINT")}
  // Temps symbolique passé « dedans » pour un nombre de secondes passées dehors.
  function inside(sec){
    const s=Math.round(sec*RATIO), d=Math.floor(s/86400), h=Math.floor(s%86400/3600), m=Math.floor(s%3600/60);
    if(d>0)return d+" j "+String(h).padStart(2,"0")+" h";
    if(h>0)return h+" h "+String(m).padStart(2,"0")+" min";
    return m+" min";
  }
  const HOURGLASS='<svg viewBox="0 0 60 90" aria-hidden="true"><defs><linearGradient id="chamberSand" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffd76a"/><stop offset="1" stop-color="#f29a12"/></linearGradient></defs>'+
    '<rect x="6" y="2" width="48" height="7" rx="3" fill="#0c3d78"/><rect x="6" y="81" width="48" height="7" rx="3" fill="#0c3d78"/>'+
    '<path d="M12 9 H48 C48 30 34 38 32 45 C34 52 48 60 48 81 H12 C12 60 26 52 28 45 C26 38 12 30 12 9 Z" fill="#e8f4ff" fill-opacity=".55" stroke="#7fb2e0" stroke-width="2"/>'+
    '<path class="chamber-sand-top" d="M16 16 H44 C42 30 33 36 30 43 C27 36 18 30 16 16 Z" fill="url(#chamberSand)"/>'+
    '<rect class="chamber-sand-stream" x="29.2" y="43" width="1.6" height="34" fill="#f2a61e"/>'+
    '<path class="chamber-sand-bottom" d="M14 79 H46 C45 70 38 64 30 62 C22 64 15 70 14 79 Z" fill="url(#chamberSand)"/></svg>';

  (window.QUIZ_GAMES=window.QUIZ_GAMES||[]).push({
    id:"chamber",order:3,icon:"⏳",color:"#9fd8ff",
    small:"REMETS DANS L'ORDRE • CHRONOLOGIE",
    title:"SALLE DE L'ESPRIT ET DU TEMPS",
    tagline:"Un an d'entraînement pour remettre l'histoire en ordre\u00a0!",
    objective:"Touche les 4 cartes dans le bon ordre (1 → 4), puis valide. 10 manches.",
    start(ctx){
      const root=ctx.root;
      const deck=ctx.shuffle(SERIES.slice()).slice(0,ROUNDS);
      const st={round:0,score:0,perfect:0,placed:0,picks:[],order:[],locked:false,t0:0,roundStart:0,elapsed:0,phase:"intro"};
      root.innerHTML="";
      const room=el("div","chamber-room"+(ctx.reducedMotion?" chamber-still":""));
      room.innerHTML='<div class="chamber-sky"></div><div class="chamber-floor"></div><div class="chamber-glow"></div>';
      const stage=el("div","chamber-stage");
      room.appendChild(stage);root.appendChild(room);

      function hud(){
        ctx.hud({label:st.phase==="intro"?"SALLE DE L'ESPRIT":"MANCHE "+Math.min(st.round+1,ROUNDS)+"/"+ROUNDS,
          score:fmtPts(st.score),timer:st.phase==="intro"?"∞":Math.floor(st.elapsed)+"s",progress:(st.round+(st.locked?1:0))/ROUNDS});
      }

      function intro(){
        st.phase="intro";hud();
        stage.innerHTML='<div class="chamber-intro">'+
          '<div class="chamber-glass big">'+HOURGLASS+'</div>'+
          '<p class="chamber-kicker">Palais du Tout-Puissant • Porte de la Salle</p>'+
          '<h2>Salle de l\'Esprit et du Temps</h2>'+
          '<p class="chamber-lead">Ici, <b>1 jour dehors = 1 an dedans</b>. Profite de chaque seconde pour remettre l\'histoire de Dragon Ball dans l\'ordre !</p>'+
          '<ol class="chamber-rules"><li><span>1</span>Touche les 4 cartes dans l\'ordre demandé.</li><li><span>↺</span>Re-touche une carte pour annuler son numéro.</li><li><span>✓</span>Valide : +100 par carte bien placée, +200 si tout est juste, +100 si c\'est parfait en moins de '+FAST_SEC+' s.</li></ol>'+
          '<button type="button" class="primary-btn chamber-go">ENTRER DANS LA SALLE</button>'+
          '<p class="chamber-keys">Clavier : 1-4 pour choisir, Retour arrière pour annuler, Entrée pour valider.</p></div>';
        stage.querySelector(".chamber-go").onclick=()=>{st.t0=performance.now();round()};
      }

      function round(){
        st.phase="play";st.locked=false;st.picks=[];
        const s=deck[st.round];
        // ordre d'affichage mélangé, jamais déjà correct
        let order;do{order=ctx.shuffle([0,1,2,3])}while(order.every((v,i)=>v===i));
        st.order=order;st.roundStart=performance.now();
        stage.innerHTML="";
        const head=el("div","chamber-head");
        head.innerHTML='<div class="chamber-glass">'+HOURGLASS+'</div><div class="chamber-q"><small>'+esc(s.cat)+' • Manche '+(st.round+1)+'/'+ROUNDS+'</small><h3>'+esc(s.prompt)+'</h3></div>';
        const clock=el("div","chamber-clock");
        const grid=el("div","chamber-cards");
        order.forEach((idx,pos)=>{
          const b=el("button","chamber-card");b.type="button";b.dataset.idx=idx;
          b.innerHTML='<span class="chamber-num" aria-hidden="true"></span><span class="chamber-label">'+esc(s.items[idx])+'</span><span class="chamber-key">'+(pos+1)+'</span><span class="chamber-verdict" aria-hidden="true"></span>';
          b.setAttribute("aria-label",s.items[idx]);
          b.onclick=()=>toggle(idx);
          grid.appendChild(b);
        });
        const bar=el("div","chamber-actions");
        bar.innerHTML='<button type="button" class="secondary-btn chamber-reset">EFFACER</button><button type="button" class="primary-btn chamber-validate" disabled>VALIDER L\'ORDRE</button>';
        const feedback=el("div","chamber-feedback");feedback.hidden=true;
        stage.append(head,clock,grid,bar,feedback);
        bar.querySelector(".chamber-reset").onclick=()=>{if(!st.locked){st.picks=[];paint()}};
        bar.querySelector(".chamber-validate").onclick=validate;
        paint();tick();hud();
      }

      function toggle(idx){
        if(st.locked||st.phase!=="play")return;
        const at=st.picks.indexOf(idx);
        if(at>=0)st.picks.splice(at,1);else if(st.picks.length<4)st.picks.push(idx);
        paint();
        if(st.picks.length===4){const v=stage.querySelector(".chamber-validate");v&&v.focus({preventScroll:true})}
      }

      function paint(){
        stage.querySelectorAll(".chamber-card").forEach(b=>{
          const idx=+b.dataset.idx,at=st.picks.indexOf(idx);
          b.classList.toggle("picked",at>=0);
          b.querySelector(".chamber-num").textContent=at>=0?at+1:"";
          b.setAttribute("aria-pressed",at>=0?"true":"false");
        });
        const v=stage.querySelector(".chamber-validate");if(v)v.disabled=st.locked||st.picks.length!==4;
        const r=stage.querySelector(".chamber-reset");if(r)r.disabled=st.locked||!st.picks.length;
      }

      function tick(){
        st.elapsed=st.t0?(performance.now()-st.t0)/1000:0;
        const c=stage.querySelector(".chamber-clock");
        if(c){
          const rsec=st.locked?st.lockedSec:(performance.now()-st.roundStart)/1000;
          c.innerHTML='<span><small>DEHORS</small><b>'+Math.floor(st.elapsed)+' s</b></span><i aria-hidden="true">=</i><span class="in"><small>DEDANS</small><b>'+inside(st.elapsed)+'</b></span>'+
            '<span class="chamber-fast'+(rsec<=FAST_SEC&&!st.locked?" on":"")+'"><small>BONUS ÉCLAIR</small><b>'+(st.locked?"—":Math.max(0,Math.ceil(FAST_SEC-rsec))+" s")+'</b></span>';
        }
        if(st.phase==="play")ctx.hud({timer:Math.floor(st.elapsed)+"s"});
      }
      ctx.setInterval(tick,250);

      function validate(){
        if(st.locked||st.picks.length!==4)return;
        st.locked=true;st.lockedSec=(performance.now()-st.roundStart)/1000;
        const s=deck[st.round];
        let good=0;
        stage.querySelectorAll(".chamber-card").forEach(b=>{
          const idx=+b.dataset.idx,mine=st.picks.indexOf(idx),ok=mine===idx;
          if(ok)good++;
          b.classList.add(ok?"ok":"ko");b.disabled=true;
          b.querySelector(".chamber-verdict").textContent=ok?"✓":"→ "+(idx+1);
          if(!ok)b.setAttribute("aria-label",s.items[idx]+" : place correcte "+(idx+1));
        });
        const perfect=good===4,fast=perfect&&st.lockedSec<=FAST_SEC;
        const gain=good*PTS_PLACE+(perfect?PTS_PERFECT:0)+(fast?PTS_FAST:0);
        st.score+=gain;st.placed+=good;if(perfect)st.perfect++;
        ctx.recordAnswer(perfect);ctx.beep(perfect);
        hud();tick();
        const fb=stage.querySelector(".chamber-feedback");
        const title=perfect?(fast?"ÉCLAIR DIVIN !":"PARFAIT !"):good>=2?"PRESQUE…":good===1?"ENTRAÎNE-TOI ENCORE":"RETOUR AU PALAIS !";
        fb.className="chamber-feedback "+(perfect?"win":"lose");
        fb.innerHTML='<div class="chamber-fb-top"><b>'+title+'</b><span>'+good+'/4 bien placé'+(good>1?"s":"")+' • +'+gain+' pts'+(fast?" (bonus éclair)":"")+'</span></div>'+
          '<ol class="chamber-answer">'+s.items.map(t=>'<li>'+esc(t)+'</li>').join("")+'</ol>'+
          '<p>'+esc(s.explain)+'</p>'+
          '<button type="button" class="primary-btn chamber-next">'+(st.round+1>=ROUNDS?"SORTIR DE LA SALLE":"MANCHE SUIVANTE")+'</button>';
        fb.hidden=false;
        stage.querySelector(".chamber-actions").hidden=true;
        const glass=stage.querySelector(".chamber-glass");glass&&glass.classList.add("flip");
        const next=fb.querySelector(".chamber-next");next.onclick=nextRound;
        next.focus({preventScroll:true});
        if(!ctx.reducedMotion)fb.scrollIntoView({block:"nearest",behavior:"smooth"});
      }

      function nextRound(){
        if(st.round+1>=ROUNDS)return end();
        st.round++;
        round();
        const top=stage.querySelector(".chamber-head");
        if(top&&top.getBoundingClientRect().top<0)top.scrollIntoView({block:"start",behavior:ctx.reducedMotion?"auto":"smooth"});
      }

      function end(){
        if(st.phase==="end")return;st.phase="end";
        const max=ROUNDS*(4*PTS_PLACE+PTS_PERFECT+PTS_FAST);
        const r=st.score/max;
        const title=r>=.8?"MAÎTRE DU TEMPS":r>=.55?"GUERRIER AGUERRI":r>=.3?"APPRENTI DU PALAIS":"PERDU DANS LE BLANC";
        const msg=r>=.8?"Une année dans la Salle et tu ressors avec la chronologie gravée dans le crâne. Même le Tout-Puissant est bluffé !":
          r>=.55?"Beau séjour dans la Salle : quelques détails t'ont échappé, mais tu ressors bien plus fort.":
          r>=.3?"L'horizon infini t'a un peu donné le tournis… Mr. Popo te conseille d'y retourner.":
          "Le vide blanc a eu raison de toi. Repose-toi, mange un haricot magique et réessaie !";
        ctx.finish({title,message:msg,score:st.score,details:[
          {value:st.perfect+"/"+ROUNDS,label:"ORDRES PARFAITS"},
          {value:st.placed+"/"+ROUNDS*4,label:"CARTES BIEN PLACÉES"},
          {value:inside(st.elapsed),label:"PASSÉS DANS LA SALLE"}]});
      }

      ctx.onKey(e=>{
        if(st.phase==="intro"&&e.key==="Enter"){const g=stage.querySelector(".chamber-go");if(g&&document.activeElement!==g){e.preventDefault();g.click()}return}
        if(st.phase!=="play")return;
        if(st.locked){
          if(e.key==="Enter"||e.key===" "){const n=stage.querySelector(".chamber-next");if(n&&document.activeElement!==n){e.preventDefault();n.click()}}
          return;
        }
        if(/^[1-4]$/.test(e.key)){e.preventDefault();toggle(st.order[+e.key-1])}
        else if(e.key==="Backspace"){e.preventDefault();st.picks.pop();paint()}
        else if(e.key==="Enter"&&st.picks.length===4){if(document.activeElement&&document.activeElement.classList.contains("chamber-validate"))return;e.preventDefault();validate()}
      });

      intro();
    }
  });
})();
