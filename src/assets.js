// Carga opcional de assets externos. Si un archivo no existe, el juego sigue usando los sprites procedurales.
// Registrar cada archivo nuevo (fuente, licencia, autor, cambios) en assets/ASSET_SOURCES.md.
(function () {
  const EA = window.EA;
  const MANIFEST = {
    pikachu_portrait: 'assets/pokemon/pikachu_portrait.png', // retrato de 64x64 o similar (opcional)
    // tileset_outdoor: 'assets/tilesets/outdoor.png',        // pendiente de decidir pack y tamano de tile
  };
  const imgs = {};
  EA.Assets = {
    get: (name) => imgs[name] || null,
    load() {
      Object.entries(MANIFEST).forEach(([name, src]) => {
        const im = new Image();
        im.onload = () => { imgs[name] = im; };
        im.onerror = () => { /* sin asset: se usa el fallback procedural */ };
        im.src = src;
      });
    },
  };
  EA.Assets.load();
})();
