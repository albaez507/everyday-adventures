// Mundo: mapas, colisiones, movimiento por casillas, NPC, Pikachu y render. Solo ejecuta; las reglas de mision viven en quest.js.
(function () {
  const EA = window.EA;
  const TS = 32, U = 16, VW = 20, VH = 15; // TS = pixeles por casilla en pantalla; U = unidad de dibujo procedural (se escala x2)
  const SOLID = new Set(['w', 't', 'T', 'h', 'r', 'd', 'E', 'g', '=', 's', 'S', 'W', 'K', 'C']);
  const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
  const STEP_TIME = 0.16; // segundos por casilla
  const GARDEN = { x0: 3, y0: 18, x1: 10, y1: 25 };
  const FLOWERS_SPOT = { x: 12, y: 7 };
  const BAG_POS = { x: 31, y: 8 };

  const hash = (x, y, s = 0) => {
    let h = Math.imul(x + 1, 374761393) ^ Math.imul(y + 1, 668265263) ^ Math.imul(s + 1, 1274126177);
    h = Math.imul(h ^ (h >>> 13), 1274126177);
    return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
  };

  // ---------- Mapas ----------
  function buildWorld() {
    const W = 40, H = 32;
    const g = Array.from({ length: H }, () => new Array(W).fill('.'));
    const rect = (x0, y0, x1, y1, c) => { for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) g[y][x] = c; };
    const house = (x0, y0, x1, y1, doorX) => { rect(x0, y0, x1, y0 + 1, 'r'); rect(x0, y0 + 2, x1, y1, 'h'); g[y1][doorX] = 'd'; };
    rect(0, 0, W - 1, 0, 't'); rect(0, H - 1, W - 1, H - 1, 't'); rect(0, 0, 0, H - 1, 't'); rect(W - 1, 0, W - 1, H - 1, 't');
    rect(16, 4, 28, 10, 'w'); [[16, 4], [28, 4], [16, 10], [28, 10]].forEach(([x, y]) => (g[y][x] = '.'));
    rect(10, 11, 31, 11, 'p'); rect(21, 11, 22, 28, 'p'); rect(12, 28, 36, 28, 'p'); rect(11, 22, 35, 23, 'p'); rect(32, 20, 32, 21, 'p');
    rect(10, 4, 14, 9, 'f');
    rect(24, 24, 36, 27, 'G'); // hierba alta: aqui aparecen Pokemon salvajes (cap. 2 en adelante)
    house(13, 24, 17, 27, 15); // panaderia (cap. 3), puerta al sur
    g[25][20] = 'g';
    // jardin vallado
    rect(2, 13, 11, 13, '='); rect(2, 26, 11, 26, '='); rect(2, 13, 2, 26, '='); rect(11, 13, 11, 26, '=');
    g[22][11] = 'p'; g[23][11] = 'p';
    house(3, 14, 7, 17, 5);
    house(14, 14, 18, 17, 16);
    // supermercado
    rect(30, 16, 34, 17, 'S'); rect(30, 18, 34, 19, 's'); g[19][32] = 'D';
    // bosques y arboles sueltos
    for (let y = 2; y <= 12; y++) for (let x = 33; x <= 37; x++) if (hash(x, y, 5) > 0.3) g[y][x] = 't';
    for (let y = 2; y <= 10; y++) for (let x = 2; x <= 8; x++) if (hash(x, y, 6) > 0.35) g[y][x] = 't';
    for (let y = 1; y <= 3; y++) for (let x = 1; x < W - 1; x++) if (g[y][x] === '.' && hash(x, y, 7) > (y === 3 ? 0.7 : 0.4)) g[y][x] = 't';
    const near = (x, y, ch, r) => { for (let dy = -r; dy <= r; dy++) for (let dx = -r; dx <= r; dx++) if (g[y + dy] && g[y + dy][x + dx] === ch) return true; return false; };
    const inBox = (x, y, a, b, c, d) => x >= a && x <= c && y >= b && y <= d;
    for (let y = 2; y < H - 2; y++) for (let x = 2; x < W - 2; x++) {
      if (g[y][x] !== '.' || hash(x, y, 3) <= 0.92) continue;
      if (near(x, y, 'p', 1) || near(x, y, 'w', 1)) continue;
      if (inBox(x, y, 1, 12, 12, 27) || inBox(x, y, 9, 3, 15, 10) || inBox(x, y, 27, 13, 38, 24) || inBox(x, y, 27, 5, 34, 13) || inBox(x, y, 13, 13, 20, 21)) continue;
      g[y][x] = 't';
    }
    // estacion (cerrada) y carteles direccionales: ver docs/VILLAGE_DESIGN.md
    rect(25, 19, 29, 21, 'h'); g[21][26] = 'E'; g[12][23] = 'g'; g[21][20] = 'g';
    rect(30, 8, 32, 10, '.'); g[7][31] = 'T'; g[12][31] = '.'; g[12][30] = '.';
    return { id: 'world', w: W, h: H, t: g.map((r) => r.join('')), indoor: false };
  }
  function buildShop() {
    const t = [
      'WWWWWWWWWWWWWWWWWWWW',
      'WWWWWWWWWWWWWWWWWWWW',
      'WFFFFFFFFFFFFFFFFFFW',
      'WFKKKFFFKKKFFFKKKFFW',
      'WFKKKFFFKKKFFFKKKFFW',
      'WFFFFFFFFFFFFFFFFFFW',
      'WFFFFFFFFFFFFFFFFFFW',
      'WFFFFFFFFFFFFFFFFFFW',
      'WFFFFFFFFFFFFFFFFFFW',
      'WFFFFFFFFFFFCCCCCFFW',
      'WFFFFFFFFFFFFFFFFFFW',
      'WFFFFFFFFFFFFFFFFFFW',
      'WFFFFFFFmmmmFFFFFFFW',
      'WFFFFFFFmmmmFFFFFFFW',
      'WWWWWWWWWXXXWWWWWWWW',
    ];
    return { id: 'shop', w: 20, h: 15, t, indoor: true };
  }
  const MAPS = { world: buildWorld(), shop: buildShop() };
  const shelfAt = (x) => (x <= 5 ? 'dairy' : x <= 11 ? 'bread' : 'fruit');

  const tileAt = (m, x, y) => (x < 0 || y < 0 || x >= m.w || y >= m.h ? 't' : m.t[y][x]);

  // ---------- Dibujo de tiles ----------
  const R = (c, x, y, w, h, col) => { c.fillStyle = col; c.fillRect(x, y, w, h); };
  // Arte de Pokemon Essentials (gen 3). Todo se dibuja en unidades U (16) con el lienzo escalado x2,
  // asi que un tile de 32 px de la hoja ocupa 16 unidades. Si falta la imagen, se usa el dibujo procedural.
  const img = (n) => (EA.Assets && EA.Assets.get(n)) || null;
  const blit = (c, n, sx, sy, sw, sh, dx, dy) => { const im = img(n); if (!im) return false; c.drawImage(im, sx, sy, sw, sh, dx, dy, sw / 2, sh / 2); return true; };
  const SRC = {
    grass: [64, 0], path: [32, 64], water: [32, 64],
    tree: [128, 1664, 64, 96], treeBig: [128, 1664, 64, 96],
  };
  const SIGNS = [
    { x: 23, y: 12, boards: ['▼ STATION', 'WINKEL ▶'] },
    { x: 20, y: 21, boards: ['◀ THUIS', 'STATION ▶'] },
    { x: 20, y: 25, boards: ['◀ BAKKERIJ', 'HOGE GRAS ▶'] },
  ];
  // Edificios de Outside.png (5x4 casillas = 160x128). x,y = esquina en el mundo (casillas); la puerta es la columna 2 de la fila baja.
  const BUILDINGS = [
    { x: 3, y: 14, src: [0, 5344, 160, 128] },    // casa del jugador (techo verde)
    { x: 14, y: 14, src: [0, 5472, 160, 128] },   // casa de la vecina (techo azul)
    { x: 30, y: 16, src: [96, 5856, 160, 128], sign: 'WINKEL' }, // supermercado (morado)
    { x: 25, y: 19, src: [0, 5760, 160, 96], sign: 'STATION', signY: 0.95, noSmoke: true }, // estacion (cerrada)
    { x: 13, y: 24, src: [0, 5600, 160, 128], sign: 'BAKKERIJ', signY: 1.7, noSmoke: true }, // panaderia (cap. 3)
  ];
  function grass(c, px, py, x, y) {
    if (blit(c, 'outside', SRC.grass[0], SRC.grass[1], 32, 32, px, py)) return;
    R(c, px, py, U, U, '#79c257');
    if (hash(x, y, 1) > 0.45) R(c, px + 1 + ((hash(x, y, 2) * 12) | 0), py + 1 + ((hash(x, y, 3) * 12) | 0), 2, 1, '#69ae47');
    if (hash(x, y, 4) > 0.6) R(c, px + 1 + ((hash(x, y, 8) * 12) | 0), py + 1 + ((hash(x, y, 9) * 12) | 0), 1, 1, '#8bd569');
  }
  function drawTile(c, m, x, y) {
    const ch = m.t[y][x], px = x * U, py = y * U;
    const at = (dx, dy) => tileAt(m, x + dx, y + dy);
    if (m.indoor) {
      R(c, px, py, U, U, (x + y) % 2 ? '#e9e2d0' : '#dfd6bf'); // el suelo azul de la hoja Mart es demasiado llamativo
      if (ch === 'W') {
        R(c, px, py, U, U, y <= 1 ? '#b5c3da' : '#8d9db6');
        if (y === 1) R(c, px, py + 12, U, 4, '#97a7c2');
        if (y === 0) R(c, px, py + 15, U, 1, '#7f8fab');
      } else if (ch === 'K' && img('mart')) {
        // el estante se dibuja en grupo (ver prerender)
      } else if (ch === 'K') {
        const id = shelfAt(x), top = at(0, -1) !== 'K';
        R(c, px, py, U, U, '#9a6a3a'); R(c, px, py + (top ? 0 : 0), U, 2, '#7b5128');
        R(c, px + 1, py + 2, 14, 12, '#c79a63');
        const items = id === 'dairy' ? ['#fff', '#4aa3df', '#f5c542'] : id === 'bread' ? ['#7a4a21', '#d9b97b', '#b9783a'] : ['#d93b3b', '#f6d23a', '#a8c93a'];
        for (let i = 0; i < 3; i++) { R(c, px + 2 + i * 4, py + 4, 3, 4, items[(i + x + y) % 3]); R(c, px + 2 + i * 4, py + 9, 3, 4, items[(i + x + y + 1) % 3]); }
        R(c, px, py + 14, U, 2, '#7b5128');
      } else if (ch === 'C' && img('mart')) {
        const sx = x === 12 ? 0 : x === 16 ? 96 : 64;
        blit(c, 'mart', sx, 440, 32, 40, px, py - 4);
        if (x === 13) { R(c, px + 3, py - 4, 10, 8, '#3b3f55'); R(c, px + 5, py - 2, 6, 3, '#9fe0b0'); }
      } else if (ch === 'C') {
        R(c, px, py, U, U, '#7d5a3b'); R(c, px, py, U, 6, '#b88a5a');
        if (x === 13) { R(c, px + 3, py - 4, 10, 8, '#3b3f55'); R(c, px + 5, py - 2, 6, 3, '#9fe0b0'); }
      } else if (ch === 'X') {
        R(c, px, py, U, U, '#b53b32'); R(c, px + 2, py + 2, 12, 12, '#c9473d'); R(c, px + 7, py + 4, 2, 8, '#f2e3c6'); R(c, px + 5, py + 8, 6, 2, '#f2e3c6');
      } else if (ch === 'm') {
        R(c, px, py, U, U, '#e07a5f'); R(c, px + 1, py + 1, 14, 14, '#eb9276'); if ((x + y) % 2) R(c, px + 6, py + 6, 4, 4, '#e07a5f');
      }
      return;
    }
    // Exterior
    if ('rhdSsDEg'.includes(ch) && img('outside')) { grass(c, px, py, x, y); return; } // el sprite del edificio se dibuja encima
    if (ch === 'p' && blit(c, 'dirt', SRC.path[0], SRC.path[1], 32, 32, px, py)) return;
    if (ch === 'p') {
      R(c, px, py, U, U, '#dcbf85');
      R(c, px + ((hash(x, y, 11) * 12) | 0), py + ((hash(x, y, 12) * 12) | 0), 2, 1, '#c9a666');
      R(c, px + ((hash(x, y, 13) * 12) | 0), py + ((hash(x, y, 14) * 12) | 0), 1, 1, '#cfb27a');
      if (at(0, -1) !== 'p' && at(0, -1) !== 'D') R(c, px, py, U, 1, '#c9a666');
      return;
    }
    if (ch === 'w' && blit(c, 'sea', SRC.water[0], SRC.water[1], 32, 32, px, py)) {
      if (at(0, 1) !== 'w') R(c, px, py + 14, U, 2, '#e9d8a0');
      if (at(0, -1) !== 'w') R(c, px, py, U, 2, '#e9d8a0');
      if (at(-1, 0) !== 'w') R(c, px, py, 2, U, '#e9d8a0');
      if (at(1, 0) !== 'w') R(c, px + 14, py, 2, U, '#e9d8a0');
      return;
    }
    if (ch === 'w') {
      R(c, px, py, U, U, '#3f86d0');
      if (hash(x, y, 20) > 0.5) R(c, px + 3, py + 4, 5, 1, '#5aa0e6');
      if (at(0, 1) !== 'w') R(c, px, py + 14, U, 2, '#e9d8a0');
      if (at(0, -1) !== 'w') R(c, px, py, U, 2, '#e9d8a0');
      if (at(-1, 0) !== 'w') R(c, px, py, 2, U, '#e9d8a0');
      if (at(1, 0) !== 'w') R(c, px + 14, py, 2, U, '#e9d8a0');
      return;
    }
    grass(c, px, py, x, y);
    if (ch === 't' && img('outside')) {
      // los arboles se dibujan despues, en orden de fila (ver prerender)
    } else if (ch === 'f' && img('flowers')) {
      // las flores animadas se dibujan en cada fotograma (ver render)
    } else if (ch === 't') {
      R(c, px + 7, py + 10, 3, 5, '#6f4420');
      R(c, px + 3, py + 1, 10, 11, '#2c7a3a'); R(c, px + 2, py + 3, 12, 7, '#2c7a3a');
      R(c, px + 4, py + 2, 4, 3, '#46a257'); R(c, px + 9, py + 8, 4, 3, '#236331');
    } else if (ch === 'f') {
      const cols = ['#ff7eb6', '#ffffff', '#ffd23f', '#b48cff'];
      for (let i = 0; i < 4; i++) {
        const fx = px + 1 + ((hash(x, y, 30 + i) * 12) | 0), fy = py + 1 + ((hash(x, y, 40 + i) * 12) | 0);
        R(c, fx, fy + 1, 1, 2, '#3f8f3a'); R(c, fx - 1, fy, 3, 1, cols[(i + x + y) % 4]); R(c, fx, fy - 1, 1, 3, cols[(i + x + y) % 4]); R(c, fx, fy, 1, 1, '#ffeb99');
      }
    } else if (ch === 'G') {
      R(c, px, py, U, U, 'rgba(36,105,48,.38)');
      for (let i = 0; i < 5; i++) {
        const bx = px + 2 + ((hash(x, y, 50 + i) * 11) | 0), by = py + 2 + ((hash(x, y, 60 + i) * 9) | 0);
        R(c, bx, by + 1, 1, 4, '#2c7a3a'); R(c, bx - 1, by + 2, 1, 3, '#2c7a3a'); R(c, bx + 1, by + 2, 1, 3, '#2c7a3a'); R(c, bx, by, 1, 2, '#62bd6a');
      }
    } else if (ch === 'r' || ch === 'S') {
      const col = ch === 'r' ? '#c0392b' : '#2e86c1', dk = ch === 'r' ? '#a02d22' : '#256e9f';
      R(c, px, py, U, U, col); R(c, px, py + 7, U, 1, dk); R(c, px, py + 15, U, 1, dk);
      for (let i = 0; i < 4; i++) R(c, px + i * 4 + (y % 2 ? 2 : 0), py + 3, 1, 4, dk);
    } else if (ch === 'h' || ch === 's') {
      const wall = ch === 'h' ? '#f1e3c3' : '#d3e6f3';
      R(c, px, py, U, U, wall); R(c, px, py + 15, U, 1, 'rgba(0,0,0,.15)');
      if (at(0, 1) === (ch === 'h' ? 'h' : 's') && x % 2 === 1 && at(0, -1) !== 'd') { R(c, px + 3, py + 3, 10, 9, '#6b4a2a'); R(c, px + 4, py + 4, 8, 7, '#8fd0f0'); R(c, px + 7, py + 4, 2, 7, '#6b4a2a'); }
      if (ch === 's' && y === 17) R(c, px, py, U, 3, '#e8b84a');
    } else if (ch === 'd' || ch === 'E') {
      R(c, px, py, U, U, '#f1e3c3'); R(c, px + 3, py + 1, 10, 15, '#8b5a2b'); R(c, px + 4, py + 2, 8, 6, '#a56d36'); R(c, px + 10, py + 9, 2, 2, '#f2c94c');
    } else if (ch === 'D') {
      R(c, px, py, U, U, '#d3e6f3'); R(c, px + 1, py, 14, U, '#3b4a63'); R(c, px + 2, py + 1, 12, 15, '#9fd8f0'); R(c, px + 7, py + 1, 2, 15, '#3b4a63'); R(c, px + 3, py + 3, 3, 4, '#d6f0fb');
    } else if (ch === '=') {
      // valla conectada: carriles hacia los vecinos y un poste en cada casilla
      const n = at(0, -1) === '=', so = at(0, 1) === '=', w = at(-1, 0) === '=', e = at(1, 0) === '=';
      const rail = (rx, ry, rw, rh) => { R(c, rx, ry, rw, rh, '#e6c68f'); R(c, rx, ry + rh - 1, rw, 1, '#a8794a'); };
      if (e) { rail(px + 8, py + 5, 8, 2); rail(px + 8, py + 9, 8, 2); }
      if (w) { rail(px, py + 5, 8, 2); rail(px, py + 9, 8, 2); }
      if (n) { R(c, px + 6, py, 4, 8, '#e6c68f'); R(c, px + 9, py, 1, 8, '#a8794a'); }
      if (so) { R(c, px + 6, py + 8, 4, 8, '#e6c68f'); R(c, px + 9, py + 8, 1, 8, '#a8794a'); }
      R(c, px + 11, py + 12, 2, 2, 'rgba(0,0,0,.18)'); // sombra del poste
      R(c, px + 6, py + 3, 4, 10, '#c79a63'); R(c, px + 9, py + 3, 1, 10, '#8b5a2b'); R(c, px + 6, py + 2, 4, 2, '#f0d9a8');
    }
  }
  function drawBigTree(c, x, y) {
    const px = x * U, py = y * U;
    R(c, px + 5, py + 4, 6, 12, '#6f4420'); R(c, px + 4, py + 13, 8, 3, '#6f4420');
    R(c, px - 6, py - 14, 28, 20, '#2c7a3a'); R(c, px - 9, py - 9, 34, 11, '#2c7a3a'); R(c, px - 3, py - 17, 22, 4, '#2c7a3a');
    R(c, px - 4, py - 13, 9, 6, '#46a257'); R(c, px + 9, py - 6, 10, 6, '#236331'); R(c, px - 7, py - 4, 8, 4, '#236331');
  }
  const cache = {};
  function prerender(m) {
    if (cache[m.id]) return cache[m.id];
    const cv = document.createElement('canvas'); cv.width = m.w * TS; cv.height = m.h * TS;
    const c = cv.getContext('2d');
    c.imageSmoothingEnabled = false; c.scale(TS / U, TS / U);
    for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) drawTile(c, m, x, y);
    if (m.indoor && img('mart')) {
      // decoracion de pared: plantas y carteles
      blit(c, 'mart', 160, 0, 32, 64, 1 * U, 0); blit(c, 'mart', 192, 0, 32, 64, 17 * U, 0);
      blit(c, 'mart', 128, 16, 32, 32, 6 * U, 0); blit(c, 'mart', 128, 16, 32, 32, 13 * U, 0);
      // estantes: cada grupo de 3x2 casillas son dos unidades de 48x52
      const labels = { dairy: ['ZUIVEL', '#4aa3df'], bread: ['BROOD', '#b9783a'], fruit: ['FRUIT', '#5fae45'] };
      for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) {
        if (m.t[y][x] !== 'K' || tileAt(m, x - 1, y) === 'K' || tileAt(m, x, y - 1) === 'K') continue;
        const bottom = (y + 2) * U;
        blit(c, 'mart', 160, 412, 48, 52, x * U, bottom - 26); blit(c, 'mart', 208, 412, 48, 52, x * U + 24, bottom - 26);
        const [txt, col] = labels[shelfAt(x)];
        R(c, x * U + 8, y * U - 1, 32, 8, col); c.fillStyle = '#fff'; c.font = 'bold 6px sans-serif'; c.textAlign = 'center'; c.fillText(txt, x * U + 24, y * U + 5.5); c.textAlign = 'start';
      }
    }
    if (!m.indoor) for (const b of BUILDINGS) {
      if (!blit(c, 'outside', b.src[0], b.src[1], b.src[2], b.src[3], b.x * U, b.y * U)) continue;
      if (b.sign) {
        c.fillStyle = '#fff'; c.font = 'bold 8px sans-serif'; c.textAlign = 'center';
        c.fillText(b.sign, (b.x + 2.5) * U, (b.y + (b.signY || 1.55)) * U); c.textAlign = 'start';
      }
    }
    if (!m.indoor) for (const sg of SIGNS) {
      const px0 = sg.x * U, py0 = sg.y * U;
      R(c, px0 + 7, py0 - 10, 2, 24, '#8b5a2b'); R(c, px0 + 4, py0 + 12, 8, 3, 'rgba(0,0,0,.18)');
      sg.boards.forEach((txt, i) => {
        const bw = 34, bx = px0 + 8 - bw / 2, by = py0 - 12 + i * 10;
        R(c, bx, by, bw, 9, '#8b5a2b'); R(c, bx + 1, by + 1, bw - 2, 7, '#f0d9a8');
        c.fillStyle = '#4a2f12'; c.font = 'bold 5.5px sans-serif'; c.textAlign = 'center'; c.fillText(txt, px0 + 8, by + 6.6); c.textAlign = 'start';
      });
    }
    // con imagen, los arboles se dibujan en cada fotograma (balanceo y orden de profundidad); sin ella, el respaldo procedural
    if (!img('outside')) for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (m.t[y][x] === 'T') drawBigTree(c, x, y);
    cache[m.id] = cv; return cv;
  }

  // El arbol se recorta una vez a su propio lienzo: asi no se cuelan pixeles de las casillas vecinas al escalar.
  let treeCv = null;
  function treeSprite() {
    if (treeCv) return treeCv;
    treeCv = document.createElement('canvas'); treeCv.width = 64; treeCv.height = 96;
    treeCv.getContext('2d').drawImage(img('outside'), SRC.tree[0], SRC.tree[1], 64, 96, 0, 0, 64, 96);
    return treeCv;
  }
  function shadow(c, cx, cy, rx, ry) {
    c.fillStyle = 'rgba(15,30,20,.25)'; c.beginPath(); c.ellipse(cx, cy, rx, ry, 0, 0, Math.PI * 2); c.fill();
  }
  // ---------- Dibujo de personas y Pikachu (hojas de Essentials; si faltan, sprites procedurales) ----------
  const ROW = { down: 0, left: 1, right: 2, up: 3 };
  const WALK = [0, 1, 2, 3];
  function person(c, sheet, x, y, dir, frame, mv, pal) {
    const im = img(sheet);
    if (!im) { c.save(); c.scale(2, 2); EA.drawPerson(c, x / 2, y / 2, dir, frame, pal); c.restore(); return; }
    const col = mv ? WALK[Math.floor(mv.t * 4) % 4] : 0;
    shadow(c, Math.round(x) + 16, Math.round(y) + 29, 10, 4);
    c.drawImage(im, col * 32, ROW[dir] * 48, 32, 48, Math.round(x), Math.round(y) - 16, 32, 48);
  }
  function pikachu(c, x, y, dir, mv, sleeping) {
    const im = img('pikachu');
    if (!im) { c.save(); c.scale(2, 2); EA.drawPikachu(c, x / 2, y / 2, dir, 0, sleeping ? 'sleep' : ''); c.restore(); return; }
    const col = mv ? Math.floor(mv.t * 4) % 4 : 0;
    // saltito de vez en cuando cuando esta quieto
    const tt = performance.now() / 1000, hp = tt % 5;
    const hop = !mv && !sleeping && hp < 0.5 ? Math.abs(Math.sin(hp * Math.PI * 2)) * 5 : 0;
    shadow(c, Math.round(x) + 16, Math.round(y) + 28, 10 - hop * 0.4, 3.5);
    c.drawImage(im, col * 64, ROW[dir] * 64, 64, 64, Math.round(x) - 16, Math.round(y) - 32 - Math.round(hop), 64, 64);
    if (sleeping) { c.fillStyle = '#fff'; c.font = 'bold 14px sans-serif'; c.fillText('z', x + 22, y - 6); c.fillText('Z', x + 28, y - 16); }
  }

  // ---------- Entidades ----------
  const NPCS = [
    { id: 'mama', name: 'Mama', map: 'world', x: 5, y: 18, dir: 'down', wander: { x0: 3, y0: 18, x1: 5, y1: 19 }, look: true, pal: { hair: '#6b3b1d', shirt: '#e76f8a', pants: '#5b6aa8', bun: true } },
    { id: 'neighbor', name: 'Buurvrouw', map: 'world', x: 16, y: 18, dir: 'down', wander: { x0: 15, y0: 18, x1: 18, y1: 19 }, look: true, pal: { hair: '#c9c9d4', shirt: '#6fcf97', pants: '#4a4a6a', bun: true } },
    { id: 'ranger', name: 'Boswachter', map: 'world', x: 31, y: 12, dir: 'left', look: true, pal: { hair: '#5b3a1e', shirt: '#3f7d4e', pants: '#5a4630', hat: '#2f6a3d' } },
    { id: 'employee', name: 'Winkelmedewerker', map: 'shop', x: 6, y: 7, dir: 'down', pal: { hair: '#2b2b3a', shirt: '#3b7dd8', pants: '#33415c', apron: '#ffffff' }, wander: { x0: 4, y0: 5, x1: 10, y1: 8 } },
    { id: 'baker', name: 'Bakker', map: 'world', x: 14, y: 28, dir: 'right', look: true, pal: { hair: '#8a6a3b', shirt: '#ffffff', pants: '#33415c', apron: '#ffffff' } },
    { id: 'cashier', name: 'Kassamedewerker', map: 'shop', x: 14, y: 8, dir: 'down', look: true, pal: { hair: '#8a3b1e', shirt: '#e0a526', pants: '#33415c' } },
  ];
  const P = (EA.P = { x: 6, y: 19, dir: 'up', mv: null, frame: 0, anim: 0 });
  const pet = (EA.pet = { x: 8, y: 22, dir: 'down', mv: null, frame: 0, anim: 0, wait: 1, trail: [] });
  const cam = { x: 0, y: 0 };
  let mapId = 'world';
  let fade = null; // {t, dur, dir, cb}
  const keys = [];

  const curMap = () => MAPS[mapId];
  const solid = (x, y) => SOLID.has(tileAt(curMap(), x, y));
  const petVisible = () => EA.S.pet !== 'absent' && (EA.S.pet === 'following' || mapId === 'world');
  function npcsHere() { return NPCS.filter((n) => n.map === mapId); }
  function occupied(x, y, self) {
    if (self !== P && P.x === x && P.y === y) return true;
    for (const n of npcsHere()) if (n !== self && n.x === x && n.y === y) return true;
    if (self !== pet && petVisible() && EA.S.pet !== 'following' && pet.x === x && pet.y === y) return true;
    return false;
  }
  function startMove(e, dir) {
    const [dx, dy] = DIRS[dir]; e.dir = dir;
    const nx = e.x + dx, ny = e.y + dy;
    if (solid(nx, ny) || occupied(nx, ny, e)) return false;
    e.mv = { fx: e.x, fy: e.y, t: 0 }; e.x = nx; e.y = ny; return true;
  }
  function advance(e, dt) {
    if (!e.mv) return false;
    e.mv.t += dt / STEP_TIME; e.anim += dt;
    e.frame = e.mv.t < 0.5 ? 1 : 2;
    if (e.mv.t >= 1) { e.mv = null; e.frame = 0; return true; }
    return false;
  }
  const px = (e) => (e.mv ? (e.mv.fx + (e.x - e.mv.fx) * Math.min(1, e.mv.t)) * TS : e.x * TS);
  const py = (e) => (e.mv ? (e.mv.fy + (e.y - e.mv.fy) * Math.min(1, e.mv.t)) * TS : e.y * TS);

  // ---------- Tocar para moverse: busqueda de camino por casillas ----------
  let tap = null;      // { path: [dir...], goals: Set, face: {x,y}, marker: {x,y}, retries }
  let tapFail = null;  // { x, y, t } aro rojo breve si no hay camino
  const walkable = (x, y) => !solid(x, y) && !occupied(x, y, P);
  function bfs(goals) {
    const m = curMap(), key = (x, y) => y * m.w + x;
    if (goals.has(key(P.x, P.y))) return [];
    const prev = new Map([[key(P.x, P.y), null]]), q = [[P.x, P.y]];
    while (q.length) {
      const [x, y] = q.shift();
      for (const d of ['up', 'down', 'left', 'right']) {
        const nx = x + DIRS[d][0], ny = y + DIRS[d][1];
        if (nx < 0 || ny < 0 || nx >= m.w || ny >= m.h) continue;
        const k = key(nx, ny);
        if (prev.has(k) || !walkable(nx, ny)) continue;
        prev.set(k, { x, y, d });
        if (goals.has(k)) { const path = []; let cur = k; while (prev.get(cur)) { const p = prev.get(cur); path.push(p.d); cur = key(p.x, p.y); } return path.reverse(); }
        q.push([nx, ny]);
      }
    }
    return null;
  }

  // ---------- API ----------
  const World = (EA.World = {
    TS, VW, VH, DIRS, MAPS, BAG_POS, FLOWERS_SPOT,
    get mapId() { return mapId; },
    shelfAt,
    // zona de musica segun donde esta el jugador
    zone() { if (tileAt(MAPS.world, P.x, P.y) === 'G') return 'grass'; if (P.y <= 10) return 'forest'; if (P.y >= 24) return 'south'; return 'village'; },
    isBusy: () => !!fade,
    cancelTap() { tap = null; },
    // cx, cy: pixeles del lienzo (0..640, 0..480). Camina hasta alli; si hay algo con lo que interactuar, lo hace al llegar.
    tapAt(cx, cy) {
      if (fade) return;
      const m = curMap(), key = (x, y) => y * m.w + x;
      let tx = Math.floor((cx + cam.x) / TS), ty = Math.floor((cy + cam.y) / TS);
      if (tx < 0 || ty < 0 || tx >= m.w || ty >= m.h) return;
      // tolerancia: si se toca cerca de una persona o de Pikachu, se elige a esa
      const ents = npcsHere().map((n) => ({ x: n.x, y: n.y, e: n }));
      if (petVisible()) ents.push({ x: pet.x, y: pet.y, e: pet });
      let best = null, bd = 28;
      for (const o of ents) { const d = Math.hypot(px(o.e) + 16 - cam.x - cx, py(o.e) + 6 - cam.y - cy); if (d < bd) { bd = d; best = o; } }
      if (best) { tx = best.x; ty = best.y; }
      const goals = new Set();
      if (!best && walkable(tx, ty)) goals.add(key(tx, ty));
      else {
        for (const [dx, dy] of [[0, -1], [0, 1], [-1, 0], [1, 0]]) {
          if (walkable(tx + dx, ty + dy)) goals.add(key(tx + dx, ty + dy));
          // al otro lado de un mostrador (caja)
          if (best && tileAt(m, tx + dx, ty + dy) === 'C' && walkable(tx + 2 * dx, ty + 2 * dy)) goals.add(key(tx + 2 * dx, ty + 2 * dy));
        }
      }
      const path = goals.size ? bfs(goals) : null;
      if (!path) { tap = null; tapFail = { x: tx, y: ty, t: 0 }; return; }
      tapFail = null;
      tap = { path, goals, face: { x: tx, y: ty }, marker: { x: tx, y: ty }, retries: 0 };
    },
    invalidate() { for (const k of Object.keys(cache)) delete cache[k]; },

    init(S) {
      mapId = S.map; P.x = S.px; P.y = S.py; P.dir = S.pdir; P.mv = null; P.frame = 0;
      pet.x = S.petX; pet.y = S.petY; pet.mv = null; pet.trail = []; pet.wait = 1;
      NPCS.forEach((n) => { if (n.id === 'mama') { n.x = 5; n.y = 18; } });
      World.syncPet();
    },
    syncToState() {
      const S = EA.S; S.map = mapId; S.px = P.x; S.py = P.y; S.pdir = P.dir; S.petX = pet.x; S.petY = pet.y;
    },
    placePlayer(map, x, y, dir) { tap = null; mapId = map; P.x = x; P.y = y; P.dir = dir; P.mv = null; pet.trail = []; World.syncPet(); },
    // Coloca a Pikachu segun el estado narrativo (la posicion narrativa prevalece sobre la animacion ambiental)
    syncPet() {
      const st = EA.S.pet;
      pet.mv = null; pet.trail = [];
      if (st === 'flowers') { pet.x = FLOWERS_SPOT.x; pet.y = FLOWERS_SPOT.y; pet.dir = 'down'; }
      else if (st === 'garden') {
        if (pet.x < GARDEN.x0 || pet.x > GARDEN.x1 || pet.y < GARDEN.y0 || pet.y > GARDEN.y1) { pet.x = 8; pet.y = 22; }
        pet.dir = 'down';
      } else if (st === 'following') {
        if (mapId === 'shop') { pet.x = P.x; pet.y = P.y + 1; } else if (Math.abs(pet.x - P.x) + Math.abs(pet.y - P.y) > 3) { pet.x = P.x; pet.y = P.y + 1; if (solid(pet.x, pet.y)) pet.y = P.y - 1; }
      }
    },
    npc: (id) => NPCS.find((n) => n.id === id),

    keyDown(k) { const i = keys.indexOf(k); if (i >= 0) keys.splice(i, 1); keys.push(k); },
    keyUp(k) { const i = keys.indexOf(k); if (i >= 0) keys.splice(i, 1); },
    clearKeys() { keys.length = 0; },

    transition(map, x, y, dir) {
      fade = { t: 0, dur: 0.2, dir: 1, cb: () => { World.placePlayer(map, x, y, dir); EA.save(); EA.UI && EA.UI.refresh(); } };
    },
    freeze(npcOrPet) { if (npcOrPet) npcOrPet.wait = 2; },
    faceEachOther(other) {
      const dx = P.x - other.x, dy = P.y - other.y;
      other.dir = Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
    },

    update(dt, canMove) {
      if (fade) {
        fade.t += dt;
        if (fade.dir === 1 && fade.t >= fade.dur) { fade.cb(); fade.dir = -1; fade.t = 0; }
        else if (fade.dir === -1 && fade.t >= fade.dur) fade = null;
        return;
      }
      // jugador
      const done = advance(P, dt);
      if (done) {
        const ch = tileAt(curMap(), P.x, P.y);
        if (ch === 'D') { World.transition('shop', 10, 13, 'up'); return; }
        if (ch === 'X') { World.transition('world', 32, 20, 'down'); return; }
        if (ch === 'G' && EA.Quest && EA.Quest.wildStep) EA.Quest.wildStep();
      }
      if (!canMove) tap = null;
      if (tapFail) { tapFail.t += dt; if (tapFail.t > 0.45) tapFail = null; }
      const stepP = (k) => {
        const from = { x: P.x, y: P.y };
        const ok = startMove(P, k);
        if (ok && EA.S.pet === 'following') { pet.trail.push(from); if (pet.trail.length > 4) pet.trail.shift(); }
        return ok;
      };
      if (!P.mv && canMove && keys.length) {
        tap = null; stepP(keys[keys.length - 1]);
      } else if (!P.mv && canMove && tap) {
        if (tap.path.length) {
          if (!stepP(tap.path[0])) {
            // algo se interpuso (p. ej. alguien paseando): se vuelve a calcular unas veces
            const np = ++tap.retries <= 6 ? bfs(tap.goals) : null;
            if (np) tap.path = np; else tap = null;
          } else tap.path.shift();
        } else {
          const f = tap.face; tap = null;
          const dx = f.x - P.x, dy = f.y - P.y;
          if ((dx || dy) && (dx === 0 || dy === 0)) P.dir = dy < 0 ? 'up' : dy > 0 ? 'down' : dx < 0 ? 'left' : 'right';
          const tg = World.target();
          if (tg && tg.x === f.x && tg.y === f.y && EA.Quest) EA.Quest.interact(tg);
        }
      } else if (!P.mv) P.frame = 0;
      // Pikachu
      if (petVisible()) {
        if (EA.S.pet === 'following') {
          const finished = advance(pet, dt);
          if (!pet.mv && pet.trail.length) {
            const t = pet.trail[0];
            const dx = t.x - pet.x, dy = t.y - pet.y;
            if (dx === 0 && dy === 0) pet.trail.shift();
            else {
              const dir = Math.abs(dx) >= Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : (dy > 0 ? 'down' : 'up');
              pet.dir = dir; const [mx, my] = DIRS[dir];
              pet.mv = { fx: pet.x, fy: pet.y, t: 0 }; pet.x += mx; pet.y += my;
            }
          }
          void finished;
        } else if (EA.S.pet === 'garden') {
          advance(pet, dt);
          if (!pet.mv) {
            pet.anim += dt; pet.wait -= dt;
            if (pet.wait <= 0 && canMove) {
              pet.wait = 0.8 + Math.random() * 1.8;
              const dir = ['up', 'down', 'left', 'right'][(Math.random() * 4) | 0];
              const [dx, dy] = DIRS[dir], nx = pet.x + dx, ny = pet.y + dy;
              pet.dir = dir;
              if (nx >= GARDEN.x0 && nx <= GARDEN.x1 && ny >= GARDEN.y0 && ny <= GARDEN.y1 && !solid(nx, ny) && !occupied(nx, ny, pet)) {
                pet.mv = { fx: pet.x, fy: pet.y, t: 0 }; pet.x = nx; pet.y = ny;
              }
            }
          }
        }
      }
      // NPC con paseo corto (empleado)
      for (const n of npcsHere()) {
        if (!n.wander && !n.look) continue;
        if (n.mv) { advance(n, dt); continue; }
        n.wait = (n.wait ?? 2) - dt;
        if (n.wait <= 0 && canMove) {
          n.wait = 1.5 + Math.random() * 2.5;
          const dir = ['up', 'down', 'left', 'right'][(Math.random() * 4) | 0];
          const [dx, dy] = DIRS[dir], nx = n.x + dx, ny = n.y + dy, w = n.wander;
          n.dir = dir;
          // los que solo miran alrededor no se mueven; los demas pasean (y a veces solo miran)
          if (w && Math.random() < 0.65 && nx >= w.x0 && nx <= w.x1 && ny >= w.y0 && ny <= w.y1 && !solid(nx, ny) && !occupied(nx, ny, n)) { n.mv = { fx: n.x, fy: n.y, t: 0 }; n.x = nx; n.y = ny; }
        }
      }
    },

    // Objeto con el que se puede interactuar (cara a cara primero, luego adyacente)
    target() {
      const S = EA.S, m = curMap();
      if (P.mv || fade) return null;
      const list = [];
      for (const n of npcsHere()) list.push({ type: 'npc', id: n.id, x: n.x, y: n.y, label: n.name });
      if (petVisible()) list.push({ type: 'npc', id: 'pikachu', x: pet.x, y: pet.y, label: 'Pikachu' });
      if (S.bagVisible && mapId === 'world') list.push({ type: 'bag', x: BAG_POS.x, y: BAG_POS.y, label: 'Tas' });
      const [fdx, fdy] = DIRS[P.dir];
      for (const [dx, dy] of [[0, 0], [fdx, fdy], [0, -1], [0, 1], [-1, 0], [1, 0]]) {
        const x = P.x + dx, y = P.y + dy, ch = tileAt(m, x, y);
        if (ch === 'E') list.push({ type: 'door', x, y, label: 'Station' });
        if (ch === 'K') list.push({ type: 'shelf', id: shelfAt(x), x, y, label: EA.SHELVES[shelfAt(x)].nl });
        if (ch === 'f' && S.chapter === 2 && S.step >= 10 && S.step <= 11) list.push({ type: 'flowers', x, y, label: 'Bloemen' });
      }
      const dist = (e) => Math.abs(e.x - P.x) + Math.abs(e.y - P.y);
      const facing = list.find((e) => e.x === P.x + fdx && e.y === P.y + fdy);
      if (facing) return facing;
      // Por encima de un mostrador (caja): la persona de detras se puede atender a dos casillas
      if (tileAt(m, P.x + fdx, P.y + fdy) === 'C') {
        const across = list.find((e) => e.type === 'npc' && e.x === P.x + 2 * fdx && e.y === P.y + 2 * fdy);
        if (across) return across;
      }
      const adj = list.filter((e) => dist(e) <= 1).sort((a, b) => dist(a) - dist(b));
      return adj[0] || null;
    },

    render(ctx, t) {
      const m = curMap(), S = EA.S;
      ctx.imageSmoothingEnabled = false;
      const ppx = px(P), ppy = py(P);
      cam.x = Math.round(Math.max(0, Math.min(m.w * TS - VW * TS, ppx + TS / 2 - (VW * TS) / 2)));
      cam.y = Math.round(Math.max(0, Math.min(m.h * TS - VH * TS, ppy + TS / 2 - (VH * TS) / 2)));
      ctx.fillStyle = '#1b1b2f'; ctx.fillRect(0, 0, VW * TS, VH * TS);
      ctx.drawImage(prerender(m), cam.x, cam.y, VW * TS, VH * TS, 0, 0, VW * TS, VH * TS);
      const x0 = Math.floor(cam.x / TS), y0 = Math.floor(cam.y / TS);
      if (!m.indoor) {
        // agua (8 fotogramas del autotile Sea), flores (5 fotogramas) y matas de hierba mecidas por el viento
        const sea = img('sea'), fl = img('flowers'), out = img('outside');
        const wf = Math.floor(t * 5) % 8, ff = Math.floor(t * 3) % 5;
        for (let y = y0; y <= y0 + VH; y++) for (let x = x0; x <= x0 + VW; x++) {
          const ch = tileAt(m, x, y), dx = x * TS - cam.x, dy = y * TS - cam.y;
          if (ch === 'w' && sea) {
            ctx.drawImage(sea, wf * 96 + 32, 64, 32, 32, dx, dy, 32, 32);
            ctx.fillStyle = '#e9d8a0';
            if (tileAt(m, x, y + 1) !== 'w') ctx.fillRect(dx, dy + 28, 32, 4);
            if (tileAt(m, x, y - 1) !== 'w') ctx.fillRect(dx, dy, 32, 4);
            if (tileAt(m, x - 1, y) !== 'w') ctx.fillRect(dx, dy, 4, 32);
            if (tileAt(m, x + 1, y) !== 'w') ctx.fillRect(dx + 28, dy, 4, 32);
          } else if (ch === 'f' && fl && hash(x, y, 55) > 0.3) {
            ctx.drawImage(fl, ((ff + x + y) % 5) * 32, 0, 32, 32, dx, dy, 32, 32);
          } else if (ch === '.' && hash(x, y, 77) > 0.9) {
            const bx = dx + 8 + hash(x, y, 78) * 16, by = dy + 26, sw = Math.sin(t * 2.2 + x * 0.8 + y * 0.6) * 2.5;
            ctx.lineWidth = 2; ctx.lineCap = 'round';
            [[-4, 8, '#4f9a45'], [0, 11, '#7fd06a'], [4, 8, '#4f9a45']].forEach(([o, h, col]) => {
              ctx.strokeStyle = col; ctx.beginPath(); ctx.moveTo(bx + o, by); ctx.lineTo(bx + o + sw * (h / 10) + o * 0.4, by - h); ctx.stroke();
            });
          }
        }
      }
      if (!m.indoor && !img('sea')) {
        ctx.fillStyle = 'rgba(190,225,255,.55)';
        for (let y = y0; y <= y0 + VH; y++) for (let x = x0; x <= x0 + VW; x++) {
          if (tileAt(m, x, y) !== 'w') continue;
          const o = Math.floor((Math.sin(t * 1.6 + x * 0.9 + y * 0.5) + 1) * 3);
          ctx.fillRect(x * TS - cam.x + 6 + o * 2, y * TS - cam.y + 14, 8, 2);
          ctx.fillRect(x * TS - cam.x + 16 - o * 2, y * TS - cam.y + 24, 6, 2);
        }
      }
      // entidades ordenadas por y
      const draws = [];
      draws.push({ y: ppy, f: () => person(ctx, 'p_player', ppx - cam.x, ppy - cam.y, P.dir, P.frame, P.mv, { hair: '#2f2a4a', shirt: '#f5a623', pants: '#3b5ba5', hat: '#e53935' }) });
      for (const n of npcsHere()) { const nx = px(n), ny = py(n); draws.push({ y: ny, f: () => person(ctx, 'p_' + n.id, nx - cam.x, ny - cam.y, n.dir, n.frame || 0, n.mv, n.pal) }); }
      if (petVisible()) {
        const ex = px(pet), ey = py(pet);
        const sleeping = S.pet === 'garden' && S.fed && S.chapter === 1 && S.step >= 6 && S.step <= 9;
        draws.push({ y: ey, f: () => pikachu(ctx, ex - cam.x, ey - cam.y, pet.dir, pet.mv, sleeping) });
      }
      if (S.bagVisible && mapId === 'world') {
        const bx = BAG_POS.x * TS - cam.x, by = BAG_POS.y * TS - cam.y;
        draws.push({ y: BAG_POS.y * TS, f: () => { ctx.scale(2, 2); EA.drawIcon(ctx, 'tas', 1); }, pos: [bx, by] });
      }
      if (!m.indoor && img('outside')) {
        for (let y = y0 - 1; y <= y0 + VH + 3; y++) for (let x = x0 - 2; x <= x0 + VW + 2; x++) {
          const ch = tileAt(m, x, y);
          if (ch !== 't' && ch !== 'T') continue;
          if (x < 0 || y < 0 || x >= m.w || y >= m.h) continue;
          const big = ch === 'T', sc = big ? 1.5 : 1, bx = x * TS + TS / 2 - cam.x, by = (y + 1) * TS - cam.y;
          draws.push({ y: y * TS, f: () => {
            ctx.save(); ctx.translate(Math.round(bx), Math.round(by));
            shadow(ctx, 0, -3, 14 * sc, 5 * sc);
            ctx.drawImage(treeSprite(), -32 * sc, -96 * sc, 64 * sc, 96 * sc);
            ctx.restore();
          } });
        }
      }
      draws.sort((a, b) => a.y - b.y);
      for (const d of draws) {
        if (d.pos) { ctx.save(); ctx.translate(d.pos[0], d.pos[1]); d.f(); ctx.restore(); } else d.f();
      }
      // burbuja "!" sobre lo que se puede interactuar
      const tg = !fade && World.target();
      if (tg) {
        const e = tg.type === 'npc' ? (tg.id === 'pikachu' ? pet : NPCS.find((n) => n.id === tg.id)) : null;
        const ex = (e ? px(e) : tg.x * TS) - cam.x + TS / 2, ey = (e ? py(e) : tg.y * TS) - cam.y - (tg.type === 'npc' ? 22 : 6) + Math.sin(t * 6) * 2;
        ctx.fillStyle = '#fff'; ctx.strokeStyle = '#2a3560'; ctx.lineWidth = 2;
        ctx.beginPath(); ctx.arc(ex, ey, 8, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.beginPath(); ctx.moveTo(ex - 3, ey + 7); ctx.lineTo(ex, ey + 12); ctx.lineTo(ex + 3, ey + 7); ctx.fillStyle = '#fff'; ctx.fill();
        ctx.fillStyle = '#2a3560'; ctx.font = 'bold 12px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('!', ex, ey + 4.5); ctx.textAlign = 'start';
      }
      // marcador del toque (anillo que late) o aro rojo si no hay camino
      const mk = tap ? tap.marker : tapFail;
      if (mk) {
        const mx = mk.x * TS + TS / 2 - cam.x, my = mk.y * TS + TS / 2 - cam.y, r = 9 + Math.sin(t * 8) * 2;
        ctx.save(); ctx.lineWidth = 3; ctx.strokeStyle = tap ? 'rgba(255,255,255,.9)' : 'rgba(230,70,70,.9)';
        ctx.beginPath(); ctx.ellipse(mx, my + 6, r, r * 0.55, 0, 0, Math.PI * 2); ctx.stroke(); ctx.restore();
      }
      // humo de las chimeneas y sombras de nubes (solo exterior)
      if (!m.indoor) {
        BUILDINGS.forEach((b, i) => {
          if (b.sign || b.noSmoke) return;
          for (let j = 0; j < 3; j++) {
            const ph = (t * 0.3 + j / 3 + i * 0.17) % 1;
            const sx = b.x * TS + 136 + Math.sin(ph * 6 + i) * 4 + ph * 12 - cam.x, sy = b.y * TS + 16 - ph * 40 - cam.y;
            ctx.fillStyle = `rgba(245,245,250,${0.85 * (1 - ph)})`; ctx.beginPath(); ctx.arc(sx, sy, 4 + ph * 6, 0, Math.PI * 2); ctx.fill();
          }
        });
        const span = m.w * TS + 600;
        for (let i = 0; i < 3; i++) {
          const cx = ((t * 8 + i * 520) % span) - 300 - cam.x, cy = 180 + i * 330 - cam.y;
          ctx.fillStyle = 'rgba(10,25,60,.07)'; ctx.beginPath(); ctx.ellipse(cx, cy, 170, 80, 0, 0, Math.PI * 2); ctx.fill();
        }
      }
      // mariposa
      if (mapId === 'world' && S.chapter === 2 && S.step >= 10 && S.step <= 12) {
        const bx = (12.5 + Math.sin(t * 0.9) * 1.6) * TS - cam.x, by = (6.5 + Math.sin(t * 1.7) * 1.1) * TS - cam.y;
        ctx.save(); ctx.scale(2, 2); EA.drawButterfly(ctx, bx / 2, by / 2, t); ctx.restore();
      }
      if (fade) {
        const a = fade.dir === 1 ? Math.min(1, fade.t / fade.dur) : 1 - Math.min(1, fade.t / fade.dur);
        ctx.fillStyle = `rgba(10,10,25,${a})`; ctx.fillRect(0, 0, VW * TS, VH * TS);
      }
    },
  });
})();
