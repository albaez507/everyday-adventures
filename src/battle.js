// Oefengevecht: combate de practica Pikachu vs Marill, con el guardabosques como entrenador.
// Es una extension (la biblia v0.5.1 dice que las batallas completas no son prioritarias): corta, opcional, sin castigo,
// y pensada para el idioma: el entrenador GRITA una orden en neerlandes; entender y obedecer da un bonus.
// Entender la orden es evidencia de comprension (action_ok). Elegir otra cosa NO es un error: es estrategia.
(function () {
  const EA = window.EA;
  const $ = (id) => document.getElementById(id);
  const SCENE = 'b1_01';
  const BASE = 'assets/essentials/battle/';

  const MOVES = {
    thundershock: { nl: 'Donderschok', en: 'Thunder Shock', type: 'elektrisch', power: 40, pp: 30, call: { nl: 'Gebruik Donderschok!', en: 'Use Thunder Shock!' }, hint: { nl: 'Water houdt niet van stroom.', en: 'Water does not like electricity.' } },
    quick: { nl: 'Snelle aanval', en: 'Quick Attack', type: 'normaal', power: 30, pp: 30, call: { nl: 'Wees snel! Snelle aanval!', en: 'Be quick! Quick Attack!' } },
    tail: { nl: 'Staartzwiep', en: 'Tail Whip', type: 'normaal', power: 0, pp: 20, effect: 'tail', call: { nl: 'Zwaai met je staart!', en: 'Wag your tail!' } },
    growl: { nl: 'Grauw', en: 'Growl', type: 'normaal', power: 0, pp: 20, effect: 'growl', call: { nl: 'Maak hem bang! Grauw!', en: 'Scare him! Growl!' } },
  };
  const MOVE_IDS = ['thundershock', 'quick', 'tail', 'growl'];
  // Rivales. weak = el Impactrueno les hace doble dano. Nombres de ataques en neerlandes sencillo (A1-A2).
  const ENEMIES = {
    marill: { name: 'Marill', sprite: 'MARILL_front', lv: 5, hp: 60, weak: { nl: 'Water houdt niet van stroom.', en: 'Water does not like electricity.' },
      moves: [{ nl: 'Bubbel', power: 30, fx: 'bubble' }, { nl: 'Botsing', power: 25 }, { nl: 'speelt met zijn staart', power: 0 }] },
    rattata: { name: 'Rattata', sprite: 'RATTATA_front', lv: 3, hp: 36,
      moves: [{ nl: 'Botsing', power: 25 }, { nl: 'Snelle aanval', power: 25 }, { nl: 'knabbelt op iets', power: 0 }] },
    pidgey: { name: 'Pidgey', sprite: 'PIDGEY_front', lv: 3, hp: 38, weak: { nl: 'Vogels houden niet van stroom.', en: 'Birds do not like electricity.' },
      moves: [{ nl: 'Windstoot', power: 28 }, { nl: 'Botsing', power: 22 }, { nl: 'slaat met zijn vleugels', power: 0 }] },
    caterpie: { name: 'Caterpie', sprite: 'CATERPIE_front', lv: 2, hp: 30,
      moves: [{ nl: 'Botsing', power: 20 }, { nl: 'Spinrag', power: 0 }, { nl: 'kruipt rond', power: 0 }] },
    oddish: { name: 'Oddish', sprite: 'ODDISH_front', lv: 4, hp: 36,
      moves: [{ nl: 'Absorberen', power: 26 }, { nl: 'Botsing', power: 22 }, { nl: 'wiegt heen en weer', power: 0 }] },
    zigzagoon: { name: 'Zigzagoon', sprite: 'ZIGZAGOON_front', lv: 3, hp: 40,
      moves: [{ nl: 'Botsing', power: 25 }, { nl: 'Kopstoot', power: 30 }, { nl: 'rent in cirkels', power: 0 }] },
  };
  const WILD = ['rattata', 'pidgey', 'caterpie', 'oddish', 'zigzagoon'];
  const MENU = [
    { id: 'fight', nl: 'Vechten', en: 'Fight' },
    { id: 'bag', nl: 'Tas', en: 'Bag' },
    { id: 'pet', nl: 'Aaien', en: 'Pet' },
    { id: 'run', nl: 'Vluchten', en: 'Run' },
  ];

  const imgs = {};
  let loaded = false;
  function loadImages() {
    if (loaded) return; loaded = true;
    [['bg', 'field_bg'], ['base0', 'field_base0'], ['base1', 'field_base1'], ['pika', 'PIKACHU_back']].forEach(([k, f]) => {
      const im = new Image(); im.onload = () => { imgs[k] = im; }; im.src = BASE + f + '.png';
    });
  }

  let B = null, raf = 0;
  const pickWild = () => WILD[(Math.random() * WILD.length) | 0];
  const Battle = (EA.Battle = {
    get active() { return !!B; },
    get wild() { return !!B && B.wild; },
    get canPause() { return !!B && B.phase !== 'msg'; }, // sin mensajes ni golpes pendientes
    pickWild() { return pickWild(); },
    ENEMIES,
    // opts: { enemy, kind: 'trainer'|'wild', scene, trainer, intro: [...], win: {nl,en}, lose: {nl,en} }
    start(opts) {
      loadImages();
      const S = EA.S;
      const o = Object.assign({ enemy: 'marill', kind: 'trainer', scene: SCENE, trainer: 'Boswachter', intro: null,
        win: { nl: 'Goed gedaan! Jullie zijn een sterk team.', en: 'Well done! You two are a strong team.' },
        lose: { nl: 'Niet erg. Rust maar even uit en probeer het later opnieuw.', en: 'No problem. Rest a little and try again later.' } }, opts || {});
      const E = ENEMIES[o.enemy];
      const eimg = new Image(); eimg.src = BASE + E.sprite + '.png';
      B = {
        opts: o, wild: o.kind === 'wild', scene: o.scene, coachName: o.kind === 'wild' ? 'Tip' : o.trainer,
        phase: 'msg', queue: [], after: null, sel: 0, gloss: false, glossUsed: false, turn: 0,
        pk: { name: 'Pikachu', lv: 5, hp: 40, max: 40, shown: 40, pp: { thundershock: 30, quick: 30, tail: 20, growl: 20 } },
        en: { name: E.name, lv: E.lv, hp: E.hp, max: E.hp, shown: E.hp, data: E, img: eimg },
        enemyDefDown: false, enemyAtkDown: false, call: null, shake: { pk: 0, en: 0 }, t0: performance.now(),
        wins: S.seen.battleWins || 0, fx: [], nums: [], blink: null, intro: 0, heard: 0, played: 0, typing: null,
      };
      EA.World.clearKeys();
      $('battle').hidden = false;
      say(o.intro || (o.kind === 'wild' ? [`Een wilde ${E.name} verschijnt!`, 'Ga, Pikachu!'] : [`${o.trainer === 'Boswachter' ? 'De boswachter' : 'De ' + o.trainer.toLowerCase()} wil een oefengevecht!`, `${E.name} springt tevoorschijn!`, 'Ga, Pikachu!']), () => startTurn());
      cancelAnimationFrame(raf); raf = requestAnimationFrame(loop);
    },
    close() {
      B = null; cancelAnimationFrame(raf); $('battle').hidden = true; $('btpanel').innerHTML = '';
      EA.UI && EA.UI.refresh && EA.UI.refresh();
      EA.save();
    },
    key(e) {
      if (!B) return false;
      const k = e.key;
      if (B.phase === 'msg') { if (k === 'Enter' || k === 'e' || k === 'E' || k === ' ') { nextOrFinish(); return true; } return true; }
      if (k === 't' || k === 'T') { B.gloss = !B.gloss; if (B.gloss) B.glossUsed = true; render(); return true; }
      if (B.phase === 'menu' || B.phase === 'moves' || B.phase === 'bag') {
        const n = optionCount();
        if (k === 'ArrowRight' || k === 'd' || k === 'D') { B.sel = (B.sel + 1) % n; render(); return true; }
        if (k === 'ArrowLeft' || k === 'a' || k === 'A') { B.sel = (B.sel + n - 1) % n; render(); return true; }
        if (k === 'ArrowDown' || k === 's' || k === 'S') { if (B.sel < 2) B.sel = Math.min(n - 1, B.sel + 2); render(); return true; }
        if (k === 'ArrowUp' || k === 'w' || k === 'W') { B.sel = Math.max(0, B.sel - 2); render(); return true; }
        if (k >= '1' && k <= '4' && +k <= n) { B.sel = +k - 1; choose(); return true; }
        if (k === 'Enter' || k === 'e' || k === 'E' || k === ' ') { choose(); return true; }
        if (k === 'Escape' && B.phase !== 'menu') { B.phase = 'menu'; B.sel = 0; render(); return true; }
      }
      return true;
    },
  });

  // ---------- Flujo ----------
  function say(lines, cb) { B.phase = 'msg'; B.queue = lines.map((l) => (typeof l === 'string' ? { t: l } : l)); B.after = cb; show(); }
  function show() {
    const m = B.queue[0];
    if (m.fn) m.fn();
    if (m.fx) fx(m.fx);
    if (m.hit) { const h = m.hit; setTimeout(() => hit(h.who, h.dmg), h.at || 300); }
    if (m.heal) setTimeout(() => { if (B) { B.pk.hp = Math.min(B.pk.max, B.pk.hp + m.heal); float('pk', '+' + m.heal, '#3bd26a'); } }, 350);
    startTyping(m.t || '');
    render();
  }
  // texto que se escribe letra a letra; Enter lo completa
  function startTyping(text) {
    clearInterval(B.typeTimer);
    B.typing = { text, pos: 0, done: !text };
    if (!text) return;
    B.typeTimer = setInterval(() => {
      if (!B || !B.typing) return;
      B.typing.pos += 1;
      if (B.typing.pos >= text.length) { B.typing.done = true; clearInterval(B.typeTimer); }
      const t = document.getElementById('bttxt'); if (t) t.textContent = text.slice(0, B.typing.pos);
    }, 22);
  }
  function hit(who, dmg) {
    if (!B) return;
    const t = who === 'en' ? B.en : B.pk;
    t.hp = Math.max(0, t.hp - dmg); B.blink = { who, t: 0.45 }; B.shake[who === 'en' ? 'en' : 'pk'] = 0.3;
    float(who === 'en' ? 'en' : 'pk', '-' + dmg, '#e04040');
    if (EA.vibrate) EA.vibrate(who === 'pk' ? [40, 30, 60] : 25);
  }
  function float(who, text, color) {
    const pos = who === 'en' ? { x: 486, y: 110 } : { x: 156, y: 215 };
    B.nums.push({ x: pos.x, y: pos.y, text, color, t: 0 });
  }
  function fx(k) { B.fx.push({ k, t: 0, dur: { bolt: 0.8, quick: 0.7, tail: 0.9, growl: 1.0, heal: 1.0, pet: 1.1, bubble: 0.9, tackle: 0.6, faintEn: 1.0, faintPk: 1.0 }[k] || 0.6 }); }
  function advance() {
    B.queue.shift();
    if (B.queue.length) { show(); return; }
    const cb = B.after; B.after = null;
    if (cb) cb(); else render();
  }
  function nextOrFinish() {
    if (B.typing && !B.typing.done) { B.typing.done = true; B.typing.pos = B.typing.text.length; clearInterval(B.typeTimer); const t = document.getElementById('bttxt'); if (t) t.textContent = B.typing.text; return; }
    advance();
  }
  function apples() { return (EA.S.bag && EA.S.bag.apple) || 0; }
  function pickCall() {
    const lowHp = B.pk.hp / B.pk.max < 0.4 && apples() > 0;
    if (lowHp) return { id: 'bag', nl: 'Pikachu is moe! Geef hem een appel!', en: 'Pikachu is tired! Give him an apple!' };
    let id;
    if (B.turn === 0) id = 'thundershock';
    else {
      const pool = ['thundershock', 'thundershock', 'quick', 'quick', 'tail', 'growl'].filter((m) => !(m === 'tail' && B.enemyDefDown) && !(m === 'growl' && B.enemyAtkDown) && B.pk.pp[m] > 0);
      id = pool[(Math.random() * pool.length) | 0] || 'quick';
    }
    const weak = B.en.data.weak;
    return { id, nl: MOVES[id].call.nl, en: MOVES[id].call.en, hint: B.turn === 0 && id === 'thundershock' && weak ? weak : null };
  }
  function startTurn() {
    B.call = pickCall(); B.glossUsed = false; B.gloss = false; B.phase = 'menu'; B.sel = 0; render();
  }
  function optionCount() { return B.phase === 'menu' ? 4 : B.phase === 'moves' ? 4 : 1 + 0; }
  function choose() {
    if (B.phase === 'menu') {
      const id = MENU[B.sel].id;
      if (id === 'fight') { B.phase = 'moves'; B.sel = 0; render(); }
      else if (id === 'bag') { B.phase = 'bag'; B.sel = 0; render(); }
      else if (id === 'pet') doTurn({ kind: 'pet' });
      else doTurn({ kind: 'run' });
    } else if (B.phase === 'moves') {
      const id = MOVE_IDS[B.sel];
      if (B.pk.pp[id] <= 0) return;
      doTurn({ kind: 'move', id });
    } else if (B.phase === 'bag') {
      if (apples() > 0) doTurn({ kind: 'apple' }); else { B.phase = 'menu'; B.sel = 0; render(); }
    }
  }
  const rnd = () => 0.85 + Math.random() * 0.15;

  function doTurn(a) {
    const steps = [];
    B.phase = 'msg';
    const matched = a.kind === 'move' ? a.id === B.call.id : a.kind === 'apple' ? B.call.id === 'bag' : false;
    if (a.kind === 'move' || a.kind === 'apple') { B.played++; if (matched) B.heard++; }
    if (matched) EA.Learn.log('action_ok', { scene: B.scene, item: 'battle-call', qty: 1, helped: B.glossUsed });
    if (a.kind === 'run') {
      if (B.wild) { steps.push('Je rent weg met Pikachu!'); return say(steps, () => Battle.close()); }
      steps.push('Je kunt niet vluchten bij een oefengevecht!', `${B.opts.trainer} lacht: "Probeer het maar, hoor!"`);
      return run(steps, true);
    }
    if (a.kind === 'pet') {
      steps.push({ t: 'Pikachu wordt geaaid. Hij is blij!', fx: 'pet' }, `${B.en.name} kijkt toe en wacht beleefd.`);
      return run(steps, true);
    }
    if (a.kind === 'apple') {
      const heal = 15 + (matched ? 10 : 0);
      steps.push({ t: 'Je geeft Pikachu een appel.', fn: () => { const S = EA.S; S.bag.apple--; if (S.bag.apple <= 0) delete S.bag.apple; EA.UI.refresh(); } });
      steps.push({ t: 'Pikachu krijgt weer energie!', fx: 'heal', heal });
      if (matched) steps.push('Goed geluisterd! Extra energie!');
      return run(steps, true);
    }
    const m = MOVES[a.id]; B.pk.pp[a.id]--;
    const fxName = a.id === 'thundershock' ? 'bolt' : a.id === 'quick' ? 'quick' : a.id === 'tail' ? 'tail' : 'growl';
    if (m.power > 0) {
      let mult = a.id === 'thundershock' && B.en.data.weak ? 2 : 1;
      let dmg = Math.round(m.power * 0.45 * mult * rnd() * (B.enemyDefDown ? 1.3 : 1) * (matched ? 1.3 : 1));
      steps.push({ t: `Pikachu gebruikt ${m.nl}!`, fx: fxName, hit: { who: 'en', dmg, at: a.id === 'bolt' || a.id === 'thundershock' ? 380 : 330 } });
      if (mult > 1) steps.push('Het is zeer effectief!');
      if (matched) steps.push('Goed geluisterd! Extra kracht!');
    } else if (m.effect === 'tail') {
      steps.push({ t: `Pikachu gebruikt ${m.nl}!`, fx: fxName });
      B.enemyDefDown = true; steps.push(`De verdediging van ${B.en.name} daalt!`);
      if (matched) steps.push('Goed geluisterd!');
    } else if (m.effect === 'growl') {
      steps.push({ t: `Pikachu gebruikt ${m.nl}!`, fx: fxName });
      B.enemyAtkDown = true; steps.push(`De aanval van ${B.en.name} daalt!`);
      if (matched) steps.push('Goed geluisterd!');
    }
    run(steps, true);
  }

  // Ejecuta los pasos del jugador, luego (si el rival sigue en pie) el turno del rival, y comprueba el final.
  function run(steps, enemyTurn) {
    const afterPlayer = () => {
      if (B.en.hp <= 0) return endBattle(true);
      if (!enemyTurn) return startTurn();
      const mvs = B.en.data.moves, mv = mvs[(Math.random() * mvs.length) | 0];
      const es = [];
      if (mv.power === 0) es.push(`${B.en.name} ${mv.nl}. Hij doet niets.`);
      else {
        const dmg = Math.round(mv.power * 0.45 * rnd() * (B.enemyAtkDown ? 0.75 : 1));
        es.push({ t: `${B.en.name} gebruikt ${mv.nl}!`, fx: mv.fx || 'tackle', hit: { who: 'pk', dmg, at: 420 } });
      }
      say(es, () => { B.turn++; if (B.pk.hp <= 0) endBattle(false); else startTurn(); });
    };
    say(steps, afterPlayer);
  }

  function endBattle(won) {
    const S = EA.S, lines = [];
    if (won) {
      lines.push({ t: `${B.en.name} is uitgeput!`, fx: 'faintEn' }, B.wild ? `Pikachu wint van de wilde ${B.en.name}!` : 'Pikachu wint het oefengevecht!');
      S.seen.battleWins = (S.seen.battleWins || 0) + 1;
      if (S.seen.battleWins === 1) { S.bond += 1; lines.push('Vriendschap +1. Pikachu is trots!'); }
    } else lines.push({ t: 'Pikachu is moe...', fx: 'faintPk' }, B.wild ? 'Pikachu rust even uit. Niet erg!' : 'Geen zorgen, het was maar oefenen. Probeer het nog eens!');
    if (B.played > 0) lines.push(`Goed geluisterd: ${B.heard} van ${B.played} beurten!`);
    EA.Learn.log('battle_end', { scene: B.scene, won });
    const o = B.opts, wild = B.wild;
    say(lines, () => {
      Battle.close();
      if (wild) { EA.UI.toast(won ? 'Goed gedaan, Pikachu!' : 'Pikachu rust even uit'); return; }
      const r = won ? o.win : o.lose;
      EA.Dialogue.say(o.trainer, r.nl, r.en);
    });
  }

  // ---------- Dibujo ----------
  const P0 = { x: 156, y: 262 }, E0 = { x: 486, y: 156 }; // centros aproximados de los cuerpos
  function loop(ts) {
    if (!B) return;
    const dt = EA.paused ? 0 : Math.min(0.05, (ts - (B.last || ts)) / 1000); B.last = ts;
    for (const w of [B.pk, B.en]) { const d = w.hp - w.shown; w.shown += Math.sign(d) * Math.min(Math.abs(d), dt * 40); }
    B.shake.pk = Math.max(0, B.shake.pk - dt); B.shake.en = Math.max(0, B.shake.en - dt);
    B.intro = Math.min(1, B.intro + dt / 0.9);
    if (B.blink) { B.blink.t -= dt; if (B.blink.t <= 0) B.blink = null; }
    B.fx.forEach((f) => { f.t += dt; }); B.fx = B.fx.filter((f) => f.t < f.dur + (f.k.startsWith('faint') ? 99 : 0));
    B.nums.forEach((n) => { n.t += dt; }); B.nums = B.nums.filter((n) => n.t < 1.1);
    draw((ts - B.t0) / 1000);
    raf = requestAnimationFrame(loop);
  }
  function hpBar(c, x, y, w, ratio) {
    c.fillStyle = '#3a3a3a'; c.fillRect(x, y, w, 10);
    c.fillStyle = '#fff'; c.fillRect(x + 2, y + 2, w - 4, 6);
    c.fillStyle = ratio > 0.5 ? '#3bd26a' : ratio > 0.2 ? '#f0c030' : '#e04040';
    c.fillRect(x + 2, y + 2, Math.max(0, (w - 4) * ratio), 6);
  }
  function box(c, x, y, w, h) {
    c.fillStyle = '#2b3350'; c.beginPath(); c.roundRect(x - 3, y - 3, w + 6, h + 6, 10); c.fill();
    c.fillStyle = '#f7efd2'; c.beginPath(); c.roundRect(x, y, w, h, 8); c.fill();
  }
  const ease = (x) => 1 - Math.pow(1 - x, 3);
  const fxOf = (k) => B.fx.find((f) => f.k === k);
  const prog = (f) => (f ? Math.min(1, f.t / f.dur) : 0);
  function draw(t) {
    const c = $('bcv').getContext('2d'); c.imageSmoothingEnabled = false;
    c.fillStyle = '#7ec8e3'; c.fillRect(0, 0, 640, 480);
    const slide = 1 - ease(B.intro);
    if (imgs.bg) c.drawImage(imgs.bg, 0, 0, 640, 360);
    // la plataforma del rival: base0 es solo media cupula (parecia cortada); se usa la elipse completa de base1, mas pequena
    if (imgs.base1) c.drawImage(imgs.base1, 365 + slide * 360, 122, 243, 122);
    if (imgs.base1) c.drawImage(imgs.base1, -30 - slide * 400, 250, 380, 190);
    // desplazamientos por efecto
    let ex = 0, ey = 0, pxo = 0, pyo = 0, prot = 0, ealpha = 1, palpha = 1;
    const q = fxOf('quick'); if (q) { const p = prog(q); pxo = Math.sin(Math.PI * Math.min(1, p * 1.1)) * (E0.x - P0.x - 120); }
    const tl = fxOf('tackle'); if (tl) { const p = prog(tl); ex = -Math.sin(Math.PI * p) * (E0.x - P0.x - 120); }
    const ta = fxOf('tail'); if (ta) prot = Math.sin(prog(ta) * Math.PI * 6) * 0.08;
    const fe = fxOf('faintEn'); if (fe) { const p = prog(fe); ey = p * 70; ealpha = 1 - p; }
    const fp = fxOf('faintPk'); if (fp) { const p = prog(fp); pyo = p * 70; palpha = 1 - p; }
    const bl = (who) => (B.blink && B.blink.who === who && Math.floor(B.blink.t * 16) % 2 === 0 ? 0 : 1);
    const sh = (k) => (B.shake[k] > 0 ? Math.sin(t * 60) * 6 : 0);
    if (fe && fe.t > fe.dur) ealpha = 0; if (fp && fp.t > fp.dur) palpha = 0;
    // enemigo
    if (B.en.img && B.en.img.complete && B.en.img.naturalWidth) { c.save(); c.globalAlpha = ealpha * bl('en'); c.drawImage(B.en.img, 400 + sh('en') + ex + slide * 360, 62 + ey + Math.sin(t * 2) * 3, 192, 192); c.restore(); }
    // jugador
    if (imgs.pika) {
      c.save(); c.globalAlpha = palpha * bl('pk');
      const cx = 14 + 144 + pxo, cy = 118 + 144 + pyo + Math.sin(t * 2.4) * 2;
      c.translate(cx + sh('pk') - slide * 400, cy); c.rotate(prot); c.drawImage(imgs.pika, -144, -144, 288, 288); c.restore();
    }
    // efectos
    const bo = fxOf('bolt');
    if (bo) {
      const p = prog(bo), x0 = P0.x + 50, y0 = P0.y - 70, x1 = E0.x, y1 = E0.y;
      if (p > 0.15 && p < 0.85) {
        const seed = Math.floor(t * 25); c.save(); c.lineJoin = 'round';
        const pts = []; for (let i = 0; i <= 9; i++) { const k = i / 9, j = i === 0 || i === 9 ? 0 : (Math.sin(seed * 7.3 + i * 12.9) * 26); pts.push([x0 + (x1 - x0) * k, y0 + (y1 - y0) * k + j]); }
        for (const [w, col] of [[10, 'rgba(255,230,60,.45)'], [5, '#ffe21f'], [2, '#fff']]) { c.strokeStyle = col; c.lineWidth = w; c.beginPath(); pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); }
        c.restore();
      }
      if (p > 0.4 && p < 0.6) { c.fillStyle = 'rgba(255,255,200,.35)'; c.fillRect(0, 0, 640, 360); }
    }
    if (q) {
      const p = prog(q); c.save(); c.globalAlpha = 0.6 * (1 - p); c.strokeStyle = '#fff'; c.lineWidth = 3;
      for (let i = 0; i < 4; i++) { const y = P0.y - 60 + i * 28; c.beginPath(); c.moveTo(P0.x + 40, y); c.lineTo(P0.x + 40 + pxo * 0.8, y); c.stroke(); } c.restore();
      if (p > 0.4 && p < 0.55) { c.fillStyle = '#fff'; c.beginPath(); for (let i = 0; i < 8; i++) { const a = (i / 8) * Math.PI * 2; c.lineTo(E0.x + Math.cos(a) * 34, E0.y + Math.sin(a) * 34); c.lineTo(E0.x + Math.cos(a + 0.4) * 14, E0.y + Math.sin(a + 0.4) * 14); } c.fill(); }
    }
    const gr = fxOf('growl');
    if (gr) { const p = prog(gr); c.save(); c.strokeStyle = `rgba(230,60,60,${1 - p})`; c.lineWidth = 5; for (let i = 0; i < 3; i++) { const r = ((p * 1.2 + i * 0.2) % 1) * 150 + 10; c.beginPath(); c.arc(P0.x + 70, P0.y - 60, r, -0.7, 0.7); c.stroke(); } c.restore(); }
    if (ta || gr) {
      const f = ta || gr, p = prog(f); if (p > 0.5) { c.save(); c.fillStyle = `rgba(230,60,60,${1 - (p - 0.5) * 2})`; c.font = 'bold 40px sans-serif'; c.textAlign = 'center'; c.fillText('▼', E0.x, E0.y - 30 + (p - 0.5) * 60); c.restore(); }
    }
    const he = fxOf('heal') || fxOf('pet');
    if (he) {
      const p = prog(he), pet = he.k === 'pet'; c.save(); c.textAlign = 'center'; c.font = 'bold 30px sans-serif';
      for (let i = 0; i < 5; i++) { const x = P0.x - 40 + i * 28 + Math.sin(t * 5 + i) * 6, y = P0.y - 20 - p * 110 - i * 12; c.fillStyle = (pet ? 'rgba(255,100,160,' : 'rgba(60,210,106,') + (1 - p) + ')'; c.fillText(pet ? '♥' : '+', x, y); }
      c.restore();
    }
    const bu = fxOf('bubble');
    if (bu) { const p = prog(bu); c.save(); for (let i = 0; i < 4; i++) { const k = Math.min(1, Math.max(0, p * 1.4 - i * 0.12)); if (k <= 0 || k >= 1) continue; const x = E0.x - 40 + (P0.x - E0.x + 60) * k, y = E0.y + (P0.y - E0.y - 20) * k + Math.sin(k * 9 + i) * 14; c.fillStyle = 'rgba(150,215,255,.75)'; c.strokeStyle = '#fff'; c.lineWidth = 2; c.beginPath(); c.arc(x, y, 12 + i * 2, 0, Math.PI * 2); c.fill(); c.stroke(); } c.restore(); }
    // numeros flotantes
    for (const n of B.nums) { c.save(); c.font = 'bold 30px sans-serif'; c.textAlign = 'center'; c.lineWidth = 5; c.strokeStyle = '#fff'; c.fillStyle = n.color; const y = n.y - n.t * 50; c.globalAlpha = Math.min(1, 1.3 - n.t); c.strokeText(n.text, n.x, y); c.fillText(n.text, n.x, y); c.restore(); }
    // cajas de datos (entran deslizando)
    c.save(); c.translate(-slide * 320, 0); box(c, 28, 28, 240, 62);
    c.fillStyle = '#2b3350'; c.font = 'bold 18px sans-serif'; c.fillText(B.en.name.toUpperCase(), 40, 52); c.font = '14px sans-serif'; c.fillText('Lv' + B.en.lv, 214, 52);
    c.fillStyle = '#e8a020'; c.font = 'bold 11px sans-serif'; c.fillText('HP', 40, 76); hpBar(c, 62, 67, 190, B.en.shown / B.en.max);
    c.font = 'bold 10px sans-serif'; let cx = 100;
    if (B.enemyDefDown) { c.fillStyle = '#e04040'; c.fillText('VER ▼', cx, 52); cx += 46; }
    if (B.enemyAtkDown) { c.fillStyle = '#e04040'; c.fillText('AAN ▼', cx, 52); }
    c.restore();
    c.save(); c.translate(slide * 320, 0); box(c, 360, 238, 252, 84);
    c.fillStyle = '#2b3350'; c.font = 'bold 18px sans-serif'; c.fillText(B.pk.name.toUpperCase(), 374, 266); c.font = '14px sans-serif'; c.fillText('Lv' + B.pk.lv, 566, 266);
    c.fillStyle = '#e8a020'; c.font = 'bold 11px sans-serif'; c.fillText('HP', 374, 290); hpBar(c, 396, 281, 190, B.pk.shown / B.pk.max);
    c.fillStyle = '#2b3350'; c.font = 'bold 15px sans-serif'; c.textAlign = 'right'; c.fillText(`${Math.round(B.pk.shown)} / ${B.pk.max}`, 586, 312); c.textAlign = 'start';
    c.restore();
  }

  // ---------- Panel (texto y menus) ----------
  function render() {
    const el = $('btpanel');
    if (!B) { el.innerHTML = ''; return; }
    const g = B.gloss;
    if (B.phase === 'msg') {
      const m = B.queue[0];
      const shown = B.typing ? m.t.slice(0, B.typing.pos) : '';
      el.innerHTML = `<div class="bt-text"><span id="bttxt">${shown}</span></div><div class="bt-next">E ▸</div>`;
      el.onclick = () => nextOrFinish();
      return;
    }
    el.onclick = null;
    const coach = B.call ? `<div class="bt-coach"><b>${B.coachName}:</b> «${B.call.nl}»${B.call.hint ? ` <i>${B.call.hint.nl}</i>` : ''}${g ? `<em>${B.call.en}${B.call.hint ? ' · ' + B.call.hint.en : ''}</em>` : ''}</div>` : '';
    let opts = '';
    if (B.phase === 'menu') {
      opts = MENU.map((o, i) => `<button class="${i === B.sel ? 'sel' : ''}" data-i="${i}">${o.nl}${g ? `<em>${o.en}</em>` : ''}</button>`).join('');
    } else if (B.phase === 'moves') {
      opts = MOVE_IDS.map((id, i) => { const m = MOVES[id]; return `<button class="${i === B.sel ? 'sel' : ''}" data-i="${i}" ${B.pk.pp[id] <= 0 ? 'disabled' : ''}>${m.nl}<small>${m.type} · ${B.pk.pp[id]}/${m.pp}</small>${g ? `<em>${m.en}</em>` : ''}</button>`; }).join('');
    } else if (B.phase === 'bag') {
      opts = apples() > 0 ? `<button class="sel" data-i="0">${apples()} × appel<small>+15 HP</small>${g ? '<em>apple</em>' : ''}</button>` : '<button class="sel" data-i="0">Je tas is leeg<small>Esc</small></button>';
    }
    const prompt = B.phase === 'menu' ? 'Wat gaat Pikachu doen?' : B.phase === 'moves' ? 'Kies een aanval.' : 'Kies iets uit je tas.';
    el.innerHTML = `<div class="bt-left"><div class="bt-text">${prompt}</div>${coach}<div class="bt-keys">T · EN &nbsp; Esc · terug &nbsp; <button class="mini bt-pause" data-act="pause">Pauze</button></div></div><div class="bt-opts ${B.phase}">${opts}</div>`;
    const pb = el.querySelector('[data-act=pause]'); if (pb) pb.addEventListener('click', () => EA.pause());
    el.querySelectorAll('button[data-i]').forEach((b) => b.addEventListener('click', () => { B.sel = +b.dataset.i; choose(); }));
  }
})();
