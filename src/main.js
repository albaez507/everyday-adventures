// Bucle principal, entrada de teclado y pantalla de titulo.
(function () {
  const EA = window.EA;
  const $ = (id) => document.getElementById(id);
  const canvas = $('game'), ctx = canvas.getContext('2d');
  ctx.imageSmoothingEnabled = false;
  let started = false, last = 0, time = 0;

  const MOVE = { ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right', w: 'up', s: 'down', a: 'left', d: 'right', W: 'up', S: 'down', A: 'left', D: 'right' };
  const blocked = () => EA.Battle.active || EA.Dialogue.active || EA.UI.pickerOpen || EA.UI.overlayOpen || EA.UI.learnOpen;

  // el navegador solo deja sonar tras un gesto del jugador
  ['pointerdown', 'keydown'].forEach((ev) => window.addEventListener(ev, () => EA.Audio.unlock(), { capture: true }));
  window.addEventListener('keydown', (e) => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    const k = e.key;
    if ((k === 'm' || k === 'M') && !e.repeat) { EA.Audio.toggle(); return; }
    if (EA.UI.overlayOpen) { if (EA.UI.overlayKey && EA.UI.overlayKey(e)) e.preventDefault(); return; }
    if (!started) return;
    if (EA.Battle.active) { if (EA.Battle.key(e)) e.preventDefault(); return; }
    if (EA.UI.learnOpen) { if (k === 'Escape' || k === 'l' || k === 'L') EA.UI.toggleLearn(); e.preventDefault(); return; }
    if (EA.UI.pickerOpen) { if (EA.UI.pickerKey(e)) e.preventDefault(); return; }
    if (EA.Dialogue.active) { if (EA.Dialogue.key(e)) e.preventDefault(); return; }
    if (k === 'l' || k === 'L') { EA.UI.toggleLearn(); return; }
    if (MOVE[k]) { e.preventDefault(); if (!e.repeat) EA.World.keyDown(MOVE[k]); return; }
    if ((k === 'e' || k === 'E' || k === 'Enter' || k === ' ') && !e.repeat) {
      e.preventDefault();
      if (!EA.World.isBusy()) EA.Quest.interact(EA.World.target());
    }
  });
  // tocar el mapa: caminar hasta ahi o interactuar; tocar la caja de dialogo: avanzar
  canvas.addEventListener('pointerdown', (ev) => {
    if (!started || blocked()) return;
    const r = canvas.getBoundingClientRect();
    EA.World.tapAt(((ev.clientX - r.left) / r.width) * canvas.width, ((ev.clientY - r.top) / r.height) * canvas.height);
  });
  $('dialogue').addEventListener('click', (ev) => {
    if (EA.Dialogue.active && !ev.target.closest('button')) window.dispatchEvent(new KeyboardEvent('keydown', { key: 'e' }));
  });
  window.addEventListener('keyup', (e) => { if (MOVE[e.key]) EA.World.keyUp(MOVE[e.key]); });
  window.addEventListener('blur', () => EA.World.clearKeys());

  function hint() {
    const el = $('hint');
    if (blocked() || !started) { el.hidden = true; return; }
    const t = EA.World.target();
    if (!t) { el.hidden = true; return; }
    el.innerHTML = `<b>E</b> ${t.type === 'shelf' || t.type === 'door' ? 'Bekijk' : t.type === 'bag' ? 'Pak' : t.type === 'flowers' ? 'Kijk' : 'Praat met'} · ${t.label}`;
    el.hidden = false;
  }

  function loop(ts) {
    const dt = Math.min(0.05, (ts - last) / 1000 || 0); last = ts; time += dt;
    if (started) {
      EA.World.update(dt, !blocked());
      EA.World.render(ctx, time);
      hint();
    }
    document.body.classList.toggle('talking', !!EA.Dialogue.active);
    EA.UI.drawPortrait(time);
    EA.Audio.set(EA.Battle.active ? (EA.Battle.wild ? 'wild' : 'battle') : !started ? 'title' : EA.World.mapId === 'shop' ? 'shop' : EA.World.zone());
    EA.Audio.tick(dt);
    requestAnimationFrame(loop);
  }

  function begin(fresh) {
    if (fresh) { EA.clearSave(); EA.S = EA.newState(); EA.Learn.reset(); } else EA.load();
    EA.World.init(EA.S);
    EA.Dialogue.showIdle();
    EA.UI.refresh();
    $('overlay').hidden = true; EA.UI.overlayOpen = false;
    started = true;
    if (EA.touch && !localStorage.getItem('ea_tip')) { try { localStorage.setItem('ea_tip', '1'); } catch (e) { /* noop */ } setTimeout(() => EA.UI.toast('Tik op de kaart om te lopen'), 900); }
  }

  EA.showTitle = function () {
    EA.World.clearKeys();
    const has = EA.hasSave();
    EA.UI.card({
      kicker: 'Een aventuur in het Nederlands', title: 'Everyday Adventures',
      body: 'Help mama, zorg voor Pikachu en maak vrienden in het dorp.<br><small>Everyday Adventures — an immersive Dutch RPG. Personal, unofficial fan project. · v0.3</small>',
      button: has ? 'Doorgaan ▸' : 'Nieuw spel ▸',
      onClick: () => begin(!has),
      secondary: has ? { label: 'Nieuw spel', onClick: () => begin(true) } : (started ? { label: 'Terug', onClick: () => {} } : null),
    });
  };

  EA.UI.init();
  EA.showTitle();
  requestAnimationFrame(loop);
})();
