// Sprites procedurales en pixel art (16x16). No requieren assets externos; se pueden sustituir luego por sprites reales.
(function () {
  const EA = (window.EA = window.EA || {});
  const R = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };

  EA.drawPerson = function (c, x, y, dir, frame, pal) {
    x = Math.round(x); y = Math.round(y);
    const o = Object.assign({ skin: '#f1c9a5', hair: '#4b2e1a', shirt: '#e76f8a', pants: '#4b5a9a', shoe: '#2b2b3a' }, pal);
    R(c, x + 3, y + 14, 10, 2, 'rgba(0,0,0,.22)');
    const l = frame === 1 ? 1 : 0, r = frame === 2 ? 1 : 0;
    R(c, x + 5, y + 10, 2, 4 - l, o.pants); R(c, x + 9, y + 10, 2, 4 - r, o.pants);
    R(c, x + 5, y + 13 - l, 2, 1, o.shoe); R(c, x + 9, y + 13 - r, 2, 1, o.shoe);
    R(c, x + 4, y + 6, 8, 5, o.shirt);
    if (o.apron) R(c, x + 5, y + 8, 6, 5, o.apron);
    if (dir === 'left' || dir === 'right') {
      R(c, x + 7, y + 7, 2, 4, o.shirt); R(c, x + 7, y + 10, 2, 1, o.skin);
    } else {
      R(c, x + 3, y + 7, 1, 3, o.shirt); R(c, x + 12, y + 7, 1, 3, o.shirt);
      R(c, x + 3, y + 10, 1, 1, o.skin); R(c, x + 12, y + 10, 1, 1, o.skin);
    }
    R(c, x + 5, y + 1, 6, 6, o.skin);
    if (dir === 'up') {
      R(c, x + 5, y + 1, 6, 5, o.hair);
    } else if (dir === 'down') {
      R(c, x + 5, y + 1, 6, 2, o.hair); R(c, x + 5, y + 3, 1, 1, o.hair); R(c, x + 10, y + 3, 1, 1, o.hair);
      R(c, x + 6, y + 4, 1, 1, '#222'); R(c, x + 9, y + 4, 1, 1, '#222');
    } else if (dir === 'left') {
      R(c, x + 5, y + 1, 6, 2, o.hair); R(c, x + 8, y + 3, 3, 3, o.hair); R(c, x + 6, y + 4, 1, 1, '#222');
    } else {
      R(c, x + 5, y + 1, 6, 2, o.hair); R(c, x + 5, y + 3, 3, 3, o.hair); R(c, x + 9, y + 4, 1, 1, '#222');
    }
    if (o.bun) R(c, x + 7, y + 0, 2, 1, o.hair);
    if (o.hat) { R(c, x + 4, y + 0, 8, 2, o.hat); R(c, x + 3, y + 2, 10, 1, o.hat); }
  };

  EA.drawPikachu = function (c, x, y, dir, frame, mode) {
    x = Math.round(x); y = Math.round(y);
    const Y = '#f7d02c', Yd = '#dba90f', B = '#262626', Rd = '#e5483c', Br = '#8a5a2b';
    if (mode === 'sleep') {
      R(c, x + 2, y + 14, 12, 2, 'rgba(0,0,0,.22)');
      R(c, x + 4, y + 9, 10, 5, Y); R(c, x + 2, y + 8, 6, 6, Y);
      R(c, x + 2, y + 6, 2, 3, Y); R(c, x + 2, y + 6, 2, 1, B);
      R(c, x + 3, y + 10, 3, 1, B); R(c, x + 5, y + 12, 2, 1, Rd);
      R(c, x + 13, y + 8, 2, 3, Br); R(c, x + 14, y + 6, 2, 3, Y);
      c.fillStyle = '#fff'; c.font = 'bold 6px monospace'; c.fillText('z', x + 9, y + 6 - (frame % 2));
      return;
    }
    const hop = frame === 1 || frame === 3 ? -1 : 0;
    const side = dir === 'left' ? 1 : dir === 'right' ? -1 : 1;
    const rx = (px, w) => (side > 0 ? px : 16 - px - w);
    R(c, x + 3, y + 14, 10, 2, 'rgba(0,0,0,.22)');
    R(c, x + rx(12, 2), y + 9 + hop, 2, 1, Br);
    R(c, x + rx(13, 2), y + 7 + hop, 2, 2, Y);
    R(c, x + rx(12, 3), y + 6 + hop, 3, 1, Y);
    R(c, x + 5, y + 8 + hop, 6, 5, Y);
    R(c, x + 4, y + 3 + hop, 8, 6, Y);
    R(c, x + 4, y + 0 + hop, 2, 4, Y); R(c, x + 10, y + 0 + hop, 2, 4, Y);
    R(c, x + 4, y + 0 + hop, 2, 1, B); R(c, x + 10, y + 0 + hop, 2, 1, B);
    if (dir === 'down') {
      R(c, x + 6, y + 5 + hop, 1, 2, B); R(c, x + 9, y + 5 + hop, 1, 2, B);
      R(c, x + 5, y + 7 + hop, 2, 2, Rd); R(c, x + 9, y + 7 + hop, 2, 2, Rd);
      R(c, x + 7, y + 8 + hop, 2, 1, Br);
    } else if (dir === 'up') {
      R(c, x + 5, y + 9 + hop, 6, 1, Br); R(c, x + 5, y + 11 + hop, 6, 1, Br);
    } else if (dir === 'left') {
      R(c, x + 5, y + 5 + hop, 1, 2, B); R(c, x + 5, y + 7 + hop, 2, 2, Rd);
    } else {
      R(c, x + 10, y + 5 + hop, 1, 2, B); R(c, x + 9, y + 7 + hop, 2, 2, Rd);
    }
    R(c, x + 5, y + 13, 2, 1, Yd); R(c, x + 9, y + 13, 2, 1, Yd);
  };

  EA.drawButterfly = function (c, x, y, t) {
    x = Math.round(x); y = Math.round(y);
    const open = Math.floor(t * 8) % 2 === 0;
    c.fillStyle = '#ff9ad5';
    if (open) { c.fillRect(x, y, 2, 2); c.fillRect(x + 3, y, 2, 2); } else { c.fillRect(x + 1, y + 1, 1, 2); c.fillRect(x + 3, y + 1, 1, 2); }
    c.fillStyle = '#3a2a4a'; c.fillRect(x + 2, y, 1, 3);
  };

  // Iconos de producto en rejilla 16x16
  const ICONS = {
    milk(c) { R(c, 3, 2, 10, 13, '#2d3656'); R(c, 4, 3, 8, 11, '#fff'); R(c, 4, 3, 8, 3, '#4aa3df'); R(c, 5, 1, 6, 2, '#fff'); R(c, 6, 8, 4, 3, '#4aa3df'); },
    yoghurt(c) { R(c, 4, 5, 8, 9, '#fff'); R(c, 4, 5, 8, 2, '#e86a92'); R(c, 3, 4, 10, 1, '#c7cbd6'); R(c, 7, 9, 2, 2, '#e86a92'); },
    cheese(c) { R(c, 2, 7, 12, 6, '#f5c542'); R(c, 4, 5, 8, 2, '#f5c542'); R(c, 6, 3, 4, 2, '#f5c542'); R(c, 5, 9, 2, 2, '#d99a1f'); R(c, 10, 10, 2, 2, '#d99a1f'); },
    brown(c) { R(c, 2, 7, 12, 6, '#7a4a21'); R(c, 3, 5, 10, 2, '#8a5a2b'); R(c, 5, 7, 1, 3, '#5c3417'); R(c, 8, 7, 1, 3, '#5c3417'); R(c, 11, 7, 1, 3, '#5c3417'); },
    white(c) { R(c, 2, 7, 12, 6, '#d9b97b'); R(c, 3, 5, 10, 2, '#f2dcae'); R(c, 5, 7, 1, 3, '#c29f5f'); R(c, 8, 7, 1, 3, '#c29f5f'); R(c, 11, 7, 1, 3, '#c29f5f'); },
    bun(c) { R(c, 3, 6, 10, 7, '#b9783a'); R(c, 4, 5, 8, 1, '#b9783a'); R(c, 5, 8, 1, 1, '#4b2a14'); R(c, 9, 7, 1, 1, '#4b2a14'); R(c, 8, 10, 1, 1, '#4b2a14'); R(c, 11, 9, 1, 1, '#4b2a14'); },
    apple(c) { R(c, 4, 5, 8, 8, '#d93b3b'); R(c, 3, 6, 10, 5, '#d93b3b'); R(c, 5, 6, 2, 2, '#f58a8a'); R(c, 8, 2, 1, 3, '#6b4220'); R(c, 9, 2, 3, 2, '#4caf50'); },
    banana(c) { R(c, 4, 10, 9, 3, '#f6d23a'); R(c, 3, 7, 2, 4, '#f6d23a'); R(c, 12, 5, 2, 6, '#f6d23a'); R(c, 12, 4, 2, 1, '#6b4220'); },
    pear(c) { R(c, 6, 4, 4, 3, '#a8c93a'); R(c, 5, 7, 6, 3, '#a8c93a'); R(c, 4, 9, 8, 4, '#a8c93a'); R(c, 8, 2, 1, 2, '#6b4220'); R(c, 6, 10, 2, 2, '#c8e15a'); },
    tas(c) { R(c, 5, 3, 6, 1, '#1d4d39'); R(c, 5, 3, 1, 3, '#1d4d39'); R(c, 10, 3, 1, 3, '#1d4d39'); R(c, 3, 6, 10, 8, '#2e7d5b'); R(c, 3, 6, 10, 3, '#256b4c'); R(c, 7, 9, 2, 2, '#f2c94c'); },
  };
  EA.drawIcon = function (c, id, s) { c.save(); c.scale(s || 1, s || 1); (ICONS[id] || ICONS.apple)(c); c.restore(); };
  // Iconos de comida de LucaPixel (CC0): recuadro [x, y, ancho, alto] dentro de la hoja. Sin icono (leche, tas): dibujo procedural.
  const FOOD = { apple: [1, 0, 14, 15], banana: [23, 6, 16, 8], cheese: [136, 1, 14, 14], brown: [93, 4, 13, 10], white: [1, 64, 14, 12], bun: [66, 19, 14, 14], pear: [92, 38, 10, 16], egg: [108, 18, 11, 14], croissant: [88, 18, 12, 15], lemon: [134, 86, 16, 11] };
  EA.iconCanvas = function (id, px) {
    const cv = document.createElement('canvas'); cv.width = px; cv.height = px;
    const c = cv.getContext('2d'); c.imageSmoothingEnabled = false;
    const sheet = EA.Assets && EA.Assets.get('food'), r = FOOD[id];
    if (sheet && r) {
      const k = Math.max(1, Math.floor(px / 16)), w = r[2] * k, h = r[3] * k; // escala entera para que no se difumine
      c.drawImage(sheet, r[0], r[1], r[2], r[3], Math.round((px - w) / 2), Math.round((px - h) / 2), w, h);
    } else EA.drawIcon(c, id, px / 16);
    cv.className = 'icon'; return cv;
  };
})();
