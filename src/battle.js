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
  const ENEMY_MOVES = [
    { nl: 'Bubbel', power: 30 },
    { nl: 'Botsing', power: 25 },
    { nl: 'speelt met zijn staart', power: 0 },
  ];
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
    [['bg', 'field_bg'], ['base0', 'field_base0'], ['base1', 'field_base1'], ['enemy', 'MARILL_front'], ['pika', 'PIKACHU_back']].forEach(([k, f]) => {
      const im = new Image(); im.onload = () => { imgs[k] = im; }; im.src = BASE + f + '.png';
    });
  }

  let B = null, raf = 0;
  const Battle = (EA.Battle = {
    get active() { return !!B; },
    start() {
      loadImages();
      const S = EA.S;
      B = {
        phase: 'msg', queue: [], after: null, sel: 0, gloss: false, glossUsed: false, turn: 0,
        pk: { name: 'Pikachu', lv: 5, hp: 40, max: 40, shown: 40, pp: { thundershock: 30, quick: 30, tail: 20, growl: 20 } },
        en: { name: 'Marill', lv: 5, hp: 60, max: 60, shown: 60 },
        enemyDefDown: false, enemyAtkDown: false, call: null, shake: { pk: 0, en: 0 }, t0: performance.now(),
        wins: S.seen.battleWins || 0,
      };
      EA.World.clearKeys();
      $('battle').hidden = false;
      say(['De boswachter wil een oefengevecht!', 'Marill springt tevoorschijn!', 'Ga, Pikachu!'], () => startTurn());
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
      if (B.phase === 'msg') { if (k === 'Enter' || k === 'e' || k === 'E' || k === ' ') { advance(); return true; } return true; }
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
    render();
  }
  function advance() {
    B.queue.shift();
    if (B.queue.length) { show(); return; }
    const cb = B.after; B.after = null;
    if (cb) cb(); else render();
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
    return { id, nl: MOVES[id].call.nl, en: MOVES[id].call.en, hint: B.turn === 0 ? MOVES[id].hint : null };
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
    if (matched) EA.Learn.log('action_ok', { scene: SCENE, item: 'battle-call', qty: 1, helped: B.glossUsed });
    if (a.kind === 'run') {
      steps.push('Je kunt niet vluchten bij een oefengevecht!', 'De boswachter lacht: "Probeer het maar, hoor!"');
      return run(steps, true);
    }
    if (a.kind === 'pet') {
      steps.push('Pikachu wordt geaaid. Hij is blij!', 'Marill kijkt toe en wacht beleefd.');
      return run(steps, true);
    }
    if (a.kind === 'apple') {
      const heal = 15 + (matched ? 10 : 0);
      steps.push({ t: 'Je geeft Pikachu een appel.', fn: () => { const S = EA.S; S.bag.apple--; if (S.bag.apple <= 0) delete S.bag.apple; EA.UI.refresh(); } });
      steps.push({ t: 'Pikachu krijgt weer energie!', fn: () => { B.pk.hp = Math.min(B.pk.max, B.pk.hp + heal); } });
      if (matched) steps.push('Goed geluisterd! Extra energie!');
      return run(steps, true);
    }
    const m = MOVES[a.id]; B.pk.pp[a.id]--;
    steps.push(`Pikachu gebruikt ${m.nl}!`);
    if (m.power > 0) {
      let mult = a.id === 'thundershock' ? 2 : 1;
      let dmg = Math.round(m.power * 0.45 * mult * rnd() * (B.enemyDefDown ? 1.3 : 1) * (matched ? 1.3 : 1));
      steps.push({ t: '', fn: () => { B.en.hp = Math.max(0, B.en.hp - dmg); B.shake.en = 0.35; } });
      if (mult > 1) steps.push('Het is zeer effectief!');
      if (matched) steps.push('Goed geluisterd! Extra kracht!');
    } else if (m.effect === 'tail') {
      B.enemyDefDown = true; steps.push('De verdediging van Marill daalt!');
      if (matched) steps.push('Goed geluisterd!');
    } else if (m.effect === 'growl') {
      B.enemyAtkDown = true; steps.push('De aanval van Marill daalt!');
      if (matched) steps.push('Goed geluisterd!');
    }
    run(steps, true);
  }

  // Ejecuta los pasos del jugador, luego (si el rival sigue en pie) el turno del rival, y comprueba el final.
  function run(steps, enemyTurn) {
    const afterPlayer = () => {
      if (B.en.hp <= 0) return endBattle(true);
      if (!enemyTurn) return startTurn();
      const mv = ENEMY_MOVES[(Math.random() * ENEMY_MOVES.length) | 0];
      const es = [`Marill gebruikt ${mv.nl === 'speelt met zijn staart' ? '...' : mv.nl}!`];
      if (mv.power === 0) es[0] = 'Marill speelt met zijn staart. Hij doet niets.';
      else {
        const dmg = Math.round(mv.power * 0.45 * rnd() * (B.enemyAtkDown ? 0.75 : 1));
        es.push({ t: '', fn: () => { B.pk.hp = Math.max(0, B.pk.hp - dmg); B.shake.pk = 0.35; } });
      }
      say(es, () => { B.turn++; if (B.pk.hp <= 0) endBattle(false); else startTurn(); });
    };
    say(steps, afterPlayer);
  }

  function endBattle(won) {
    const S = EA.S, lines = [];
    if (won) {
      lines.push('Marill is uitgeput!', 'Pikachu wint het oefengevecht!');
      S.seen.battleWins = (S.seen.battleWins || 0) + 1;
      if (S.seen.battleWins === 1) { S.bond += 1; lines.push('Vriendschap +1. Pikachu is trots!'); }
    } else lines.push('Pikachu is moe...', 'Geen zorgen, het was maar oefenen. Probeer het nog eens!');
    EA.Learn.log('battle_end', { scene: SCENE, won });
    say(lines, () => {
      Battle.close();
      EA.Dialogue.say('Boswachter', won ? 'Goed gedaan! Jullie zijn een sterk team.' : 'Niet erg. Rust maar even uit en probeer het later opnieuw.', won ? 'Well done! You two are a strong team.' : 'No problem. Rest a little and try again later.');
    });
  }

  // ---------- Dibujo ----------
  function loop(ts) {
    if (!B) return;
    const dt = Math.min(0.05, (ts - (B.last || ts)) / 1000); B.last = ts;
    for (const w of [B.pk, B.en]) { const d = w.hp - w.shown; w.shown += Math.sign(d) * Math.min(Math.abs(d), dt * 40); }
    B.shake.pk = Math.max(0, B.shake.pk - dt); B.shake.en = Math.max(0, B.shake.en - dt);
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
  function draw(t) {
    const c = $('bcv').getContext('2d'); c.imageSmoothingEnabled = false;
    c.fillStyle = '#7ec8e3'; c.fillRect(0, 0, 640, 480);
    if (imgs.bg) c.drawImage(imgs.bg, 0, 0, 640, 360);
    if (imgs.base0) c.drawImage(imgs.base0, 0, 0, 512, 64, 300, 148, 384, 48);
    if (imgs.base1) c.drawImage(imgs.base1, -30, 250, 380, 190);
    const sh = (k) => (B.shake[k] > 0 ? Math.sin(t * 60) * 6 : 0);
    // enemigo (mece suave)
    if (imgs.enemy) c.drawImage(imgs.enemy, 400 + sh('en'), 62 + Math.sin(t * 2) * 3, 192, 192);
    // jugador
    if (imgs.pika) c.drawImage(imgs.pika, 14 + sh('pk'), 118 + Math.sin(t * 2.4) * 2, 288, 288);
    // cajas de datos
    box(c, 28, 28, 240, 62);
    c.fillStyle = '#2b3350'; c.font = 'bold 18px sans-serif'; c.fillText(B.en.name.toUpperCase(), 40, 52); c.font = '14px sans-serif'; c.fillText('Lv' + B.en.lv, 214, 52);
    c.fillStyle = '#e8a020'; c.font = 'bold 11px sans-serif'; c.fillText('HP', 40, 76); hpBar(c, 62, 67, 190, B.en.shown / B.en.max);
    box(c, 360, 238, 252, 84);
    c.fillStyle = '#2b3350'; c.font = 'bold 18px sans-serif'; c.fillText(B.pk.name.toUpperCase(), 374, 266); c.font = '14px sans-serif'; c.fillText('Lv' + B.pk.lv, 566, 266);
    c.fillStyle = '#e8a020'; c.font = 'bold 11px sans-serif'; c.fillText('HP', 374, 290); hpBar(c, 396, 281, 190, B.pk.shown / B.pk.max);
    c.fillStyle = '#2b3350'; c.font = 'bold 15px sans-serif'; c.textAlign = 'right'; c.fillText(`${Math.round(B.pk.shown)} / ${B.pk.max}`, 586, 312); c.textAlign = 'start';
  }

  // ---------- Panel (texto y menus) ----------
  function render() {
    const el = $('btpanel');
    if (!B) { el.innerHTML = ''; return; }
    const g = B.gloss;
    if (B.phase === 'msg') {
      const m = B.queue[0];
      el.innerHTML = `<div class="bt-text">${m && m.t ? m.t : '&nbsp;'}</div><div class="bt-next">E ▸</div>`;
      el.onclick = () => advance();
      return;
    }
    el.onclick = null;
    const coach = B.call ? `<div class="bt-coach"><b>Boswachter:</b> «${B.call.nl}»${B.call.hint ? ` <i>${B.call.hint.nl}</i>` : ''}${g ? `<em>${B.call.en}${B.call.hint ? ' · ' + B.call.hint.en : ''}</em>` : ''}</div>` : '';
    let opts = '';
    if (B.phase === 'menu') {
      opts = MENU.map((o, i) => `<button class="${i === B.sel ? 'sel' : ''}" data-i="${i}">${o.nl}${g ? `<em>${o.en}</em>` : ''}</button>`).join('');
    } else if (B.phase === 'moves') {
      opts = MOVE_IDS.map((id, i) => { const m = MOVES[id]; return `<button class="${i === B.sel ? 'sel' : ''}" data-i="${i}" ${B.pk.pp[id] <= 0 ? 'disabled' : ''}>${m.nl}<small>${m.type} · ${B.pk.pp[id]}/${m.pp}</small>${g ? `<em>${m.en}</em>` : ''}</button>`; }).join('');
    } else if (B.phase === 'bag') {
      opts = apples() > 0 ? `<button class="sel" data-i="0">${apples()} × appel<small>+15 HP</small>${g ? '<em>apple</em>' : ''}</button>` : '<button class="sel" data-i="0">Je tas is leeg<small>Esc</small></button>';
    }
    const prompt = B.phase === 'menu' ? 'Wat gaat Pikachu doen?' : B.phase === 'moves' ? 'Kies een aanval.' : 'Kies iets uit je tas.';
    el.innerHTML = `<div class="bt-left"><div class="bt-text">${prompt}</div>${coach}<div class="bt-keys">T · EN &nbsp; Esc · terug</div></div><div class="bt-opts ${B.phase}">${opts}</div>`;
    el.querySelectorAll('button[data-i]').forEach((b) => b.addEventListener('click', () => { B.sel = +b.dataset.i; choose(); }));
  }
})();
