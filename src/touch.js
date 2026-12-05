// Controles tactiles (cruceta + E / L / M) y vibracion. Solo aparecen en pantallas tactiles.
// Los botones lanzan los mismos eventos de teclado que usa el juego, asi no hay logica duplicada.
(function () {
  const EA = window.EA;
  const touch = window.matchMedia('(pointer: coarse)').matches || 'ontouchstart' in window;

  // Vibracion corta; si el dispositivo no la soporta (p. ej. iPhone) no hace nada.
  EA.vibrate = function (pattern) {
    try { if (touch && navigator.vibrate) navigator.vibrate(pattern); } catch (e) { /* noop */ }
  };

  if (!touch) return;
  document.body.classList.add('touch');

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
})();
