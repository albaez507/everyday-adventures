// Carga opcional de assets externos. Si un archivo no existe, el juego sigue usando los sprites procedurales.
// Registrar cada archivo nuevo (fuente, licencia, autor, cambios) en assets/ASSET_SOURCES.md.
(function () {
  const EA = window.EA;
  const MANIFEST = {
    pikachu_portrait: 'assets/pokemon/pikachu_portrait.png', // retrato de 64x64 o similar (opcional)
    // Hoja MIT de nikouu (tiles de 8x8). Ver assets/ASSET_SOURCES.md y TILE_MAP en world.js
    gen2: 'assets/tilesets/gen2-custom/Custom.png',
  };
  EA.TILE_ART = false; // experimento con la hoja gen2 (ver comentario en world.js)
  const imgs = {};
  EA.Assets = {
    get: (name) => imgs[name] || null,
    load() {
      Object.entries(MANIFEST).forEach(([name, src]) => {
        const im = new Image();
        im.onload = () => { imgs[name] = im; if (EA.World && EA.World.invalidate) EA.World.invalidate(); };
        im.onerror = () => { /* sin asset: se usa el fallback procedural */ };
        im.src = src;
      });
    },
  };
  EA.Assets.load();
})();
