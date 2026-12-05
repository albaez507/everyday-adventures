// Carga de assets externos (Pokemon Essentials, estilo gen 3, solo uso privado: ver assets/ASSET_SOURCES.md).
// Si un archivo falta, el juego usa sprites procedurales de respaldo.
(function () {
  const EA = window.EA;
  const E = 'assets/essentials/';
  const MANIFEST = {
    outside: E + 'tilesets/Outside.png',
    mart: E + 'tilesets/Mart interior.png',
    dirt: E + 'autotiles/Dirt.png',
    sea: E + 'autotiles/Sea.png',
    flowers: E + 'autotiles/Flowers1.png',
    pikachu: E + 'characters/PIKACHU_follower.png',
    food: 'assets/items/lucapixel-food/Food Pixel Art/Food Pixel Art.png', // CC0
    // personas (hojas de 4x4 celdas de 32x48: abajo, izquierda, derecha, arriba)
    p_player: E + 'characters/NPC 25.png',
    p_mama: E + 'characters/NPC 23.png',
    p_neighbor: E + 'characters/NPC 11.png',
    p_ranger: E + 'characters/NPC 20.png',
    p_employee: E + 'characters/NPC 13.png',
    p_cashier: E + 'characters/NPC 16.png',
    p_baker: E + 'characters/NPC 09.png',
  };
  const imgs = {};
  let pending = Object.keys(MANIFEST).length;
  EA.Assets = {
    get: (name) => imgs[name] || null,
    ready: () => pending === 0,
    load() {
      Object.entries(MANIFEST).forEach(([name, src]) => {
        const im = new Image();
        const done = () => { if (--pending === 0 && EA.World && EA.World.invalidate) EA.World.invalidate(); };
        im.onload = () => { imgs[name] = im; done(); };
        im.onerror = () => { done(); };
        im.src = src;
      });
    },
  };
  EA.Assets.load();
})();
