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
    if ((k === 'p' || k === 'P') && !e.repeat) { EA.pause(); return; }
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

  // Telefono: el cuadro de conversacion tiene SIEMPRE el mismo alto, el justo para la conversacion mas larga del juego
  // (texto + todas las opciones, en el ancho actual). Asi nada se corta ni cambia de tamano entre conversaciones.
  const PHONE = window.matchMedia('(max-width: 700px), (pointer: coarse) and (max-width: 900px)');
  function fitDialogue() {
    const box = $('dialogue'), root = document.documentElement;
    if (!PHONE.matches) { root.style.removeProperty('--dlg-h'); return; }
    const probe = box.cloneNode(false);
    probe.removeAttribute('id'); probe.className = 'probe';
    probe.style.cssText = 'position:absolute;left:0;right:0;visibility:hidden;height:auto;overflow:visible;margin:0;grid-template-rows:auto auto auto;';
    box.parentNode.appendChild(probe);
    // mismo CSS que #dialogue: se aplica por selector de id, asi que se copia el id temporalmente a un contenedor
    const real = box.id; box.id = ''; probe.id = real;
    let max = 0;
    const measure = (speaker, text, choices) => {
      probe.innerHTML = `<div class="dlg-head"><span class="speaker">${speaker}</span><span class="dlg-tools"><button>T · EN</button><button>V · Words</button><button>✕</button></span></div>` +
        `<div class="dlg-text" style="overflow:visible">${text}</div><div class="dlg-choices" style="visibility:visible">${choices.map((c, i) => `<button class="choice"><i>${i + 1}</i><span>${c}</span></button>`).join('')}</div>`;
      max = Math.max(max, probe.getBoundingClientRect().height);
    };
    // se mide tambien la version en ingles (T la pone en la caja) y se toma la mas alta
    for (const s of Object.values(EA.scenes)) for (const n of s.nodes) { measure(n.speaker || 'Mama', n.nl, (n.choices || []).map((c) => c.nl)); measure(n.speaker || 'Mama', n.en, (n.choices || []).map((c) => c.en)); }
    for (const a of EA.ambient) { measure('Winkelmedewerker', a.nl, []); measure('Winkelmedewerker', a.en, []); }
    probe.remove(); box.id = real;
    root.style.setProperty('--dlg-h', Math.ceil(max) + 2 + 'px');
  }
  let fitT = 0;
  const refit = () => { clearTimeout(fitT); fitT = setTimeout(fitDialogue, 60); };
  window.addEventListener('resize', refit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitDialogue);

  // Pausa: congela el mundo y la animacion, baja la musica y muestra una tarjeta con "Verder"
  EA.paused = false;
  EA.pause = function () {
    if (EA.paused || !started || EA.UI.overlayOpen || (EA.Battle.active && !EA.Battle.canPause)) return;
    EA.paused = true; EA.World.clearKeys(); EA.World.cancelTap(); EA.Audio.paused = true;
    EA.UI.card({
      kicker: 'Pauze', title: 'Gepauzeerd',
      body: 'Het spel staat stil. Neem je tijd.<br><small>Game paused. Take your time.</small>',
      button: 'Verder ▸',
      onClick: () => { EA.paused = false; EA.Audio.paused = false; },
    });
  };

  function loop(ts) {
    const dt = EA.paused ? 0 : Math.min(0.05, (ts - last) / 1000 || 0); last = ts; time += dt;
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
  fitDialogue();
  requestAnimationFrame(loop);
})();
