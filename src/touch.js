// Controles tactiles (cruceta + E / L / M) y vibracion. Solo aparecen en pantallas tactiles.
// Los botones lanzan los mismos eventos de teclado que usa el juego, asi no hay logica duplicada.
(function () {
  const EA = window.EA;
  const touch = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;

  // Vibracion corta; si el dispositivo no la soporta (p. ej. iPhone) no hace nada.
  EA.vibrate = function (pattern) {
    try { if (touch && navigator.vibrate) navigator.vibrate(pattern); } catch (e) { /* noop */ }
  };

  EA.touch = touch;
  if (touch) document.body.classList.add('touch');
  // modo de control: tocar el mapa (por defecto) o botones en pantalla
  const PADKEY = 'ea_pad';
  const padOn = () => { try { return localStorage.getItem(PADKEY) === '1'; } catch (e) { return false; } };
  const applyPad = () => document.body.classList.toggle('nopad', !padOn());
  applyPad();

  const pad = document.createElement('div');
  pad.id = 'touchpad';
  pad.innerHTML =
    '<div class="dpad">' +
    '<button data-k="ArrowUp" class="up">▲</button><button data-k="ArrowLeft" class="left">◀</button>' +
    '<button data-k="ArrowRight" class="right">▶</button><button data-k="ArrowDown" class="down">▼</button></div>' +
    '<div class="abtns"><button data-k="m" class="sm" data-tap>M</button><button data-k="l" class="sm" data-tap>L</button>' +
    '<button data-k="e" class="big" data-tap>E</button></div>';
  document.body.appendChild(pad);

  const fire = (type, key) => window.dispatchEvent(new KeyboardEvent(type, { key, bubbles: true }));
  pad.querySelectorAll('button').forEach((b) => {
    const key = b.dataset.k, tap = b.hasAttribute('data-tap');
    b.addEventListener('pointerdown', (ev) => {
      ev.preventDefault(); b.setPointerCapture(ev.pointerId); b.classList.add('on');
      fire('keydown', key); if (tap) EA.vibrate(8);
    });
    const up = () => { if (!b.classList.contains('on')) return; b.classList.remove('on'); fire('keyup', key); };
    b.addEventListener('pointerup', up); b.addEventListener('pointercancel', up); b.addEventListener('lostpointercapture', up);
    b.addEventListener('contextmenu', (ev) => ev.preventDefault());
  });
  // evita zoom por doble toque y el menu de pulsacion larga
  document.addEventListener('dblclick', (ev) => ev.preventDefault());

  // Menu (engranaje) con los ajustes; solo se ve en pantallas estrechas (ver style.css)
  const stage = document.getElementById('stage');
  const btn = document.createElement('button'); btn.id = 'menubtn'; btn.textContent = '☰'; btn.setAttribute('aria-label', 'Menu');
  const sheet = document.createElement('div'); sheet.id = 'menusheet'; sheet.hidden = true;
  const ITEMS = [
    ['Pauze · Pause', () => EA.pause()],
    ['Voortgang · Progress', () => EA.UI.toggleLearn()],
    ['Muziek aan/uit · Music', () => EA.Audio.toggle()],
    ['Missie in het Engels', () => document.getElementById('qtoggle').click()],
    ['Knoppen aan/uit · Buttons', () => { try { localStorage.setItem(PADKEY, padOn() ? '0' : '1'); } catch (e) { /* noop */ } applyPad(); }],
    ['Hoofdmenu · Menu', () => EA.showTitle()],
  ];
  ITEMS.forEach(([label, fn]) => {
    const b = document.createElement('button'); b.textContent = label;
    b.addEventListener('click', () => { sheet.hidden = true; fn(); });
    sheet.appendChild(b);
  });
  btn.addEventListener('click', (ev) => { ev.stopPropagation(); sheet.hidden = !sheet.hidden; });
  document.addEventListener('click', (ev) => { if (!sheet.contains(ev.target)) sheet.hidden = true; });
  stage.appendChild(btn); stage.appendChild(sheet);
})();
