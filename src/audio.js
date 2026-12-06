// Musica de fondo: una pista segun donde estas (pueblo, tienda, combate), con fundido entre pistas.
// Los navegadores bloquean el sonido hasta el primer gesto del jugador, por eso se "desbloquea" con la primera tecla o clic.
// Tecla M: silenciar / activar (se recuerda). Pistas: ver assets/ASSET_SOURCES.md (HydroGene, 16-bit RPG Music).
(function () {
  const EA = window.EA;
  const DIR = 'assets/audio/hydrogene-16bit/';
  const TRACKS = {
    village: { src: DIR + 'peaceful-village.ogg', vol: 0.35 },
    shop: { src: DIR + 'lively-city.ogg', vol: 0.3 },
    battle: { intro: DIR + 'battle-1-intro.ogg', src: DIR + 'battle-1-loop.ogg', vol: 0.35 }, // combate contra entrenador
    wild: { intro: DIR + 'battle-2-intro.ogg', src: DIR + 'battle-2-loop.ogg', vol: 0.35 }, // combate salvaje
    title: { src: DIR + 'long-journey.ogg', vol: 0.3 },        // pantalla de titulo y tarjetas
    forest: { intro: DIR + 'spirits-forest-intro.ogg', src: DIR + 'spirits-forest-loop.ogg', vol: 0.3 }, // lago y bosque (norte)
    south: { src: DIR + 'wood-forest-town.ogg', vol: 0.3 },   // panaderia y camino sur
    grass: { src: DIR + 'goofy-monster.ogg', vol: 0.3 },      // hierba alta
  };
  const KEY = 'ea_music_muted';
  let muted = false, unlocked = false, current = null, want = null, cur = null; // cur: {name, els:[...], vol}
  try { muted = localStorage.getItem(KEY) === '1'; } catch (e) { /* noop */ }

  const mk = (src, loop) => { const a = new Audio(src); a.loop = loop; a.preload = 'auto'; a.volume = 0; return a; };
  function begin(name) {
    const t = TRACKS[name]; if (!t) return;
    const loop = mk(t.src, true);
    const track = { name, vol: t.vol, level: 0, loop, intro: null, fading: false };
    if (t.intro) {
      const intro = mk(t.intro, false); track.intro = intro;
      intro.addEventListener('ended', () => { if (cur === track) loop.play().catch(() => {}); });
      intro.play().catch(() => {});
    } else loop.play().catch(() => {});
    cur = track;
    if (pausedFlag) for (const x of els(track)) { x.pause(); stopped.push(x); } // si empieza durante la pausa, queda detenida
  }
  const els = (tr) => [tr.intro, tr.loop].filter(Boolean);

  const olds = [];
  let pausedFlag = false, stopped = [];
  const Audio_ = (EA.Audio = {
    get muted() { return muted; },
    // Pausa del juego: las pistas se detienen de verdad (conservan su posicion) y se reanudan al volver. No cambia el ajuste de silencio.
    get paused() { return pausedFlag; },
    set paused(v) {
      v = !!v; if (v === pausedFlag) return; pausedFlag = v;
      if (v) {
        stopped = [];
        for (const tr of [cur, ...olds]) if (tr) for (const a of els(tr)) if (!a.paused) { a.pause(); stopped.push(a); }
      } else {
        for (const a of stopped) a.play().catch(() => {});
        stopped = [];
      }
    },
    unlock() { unlocked = true; },
    toggle() {
      muted = !muted;
      try { localStorage.setItem(KEY, muted ? '1' : '0'); } catch (e) { /* noop */ }
      EA.UI && EA.UI.toast && EA.UI.toast(muted ? 'Muziek uit' : 'Muziek aan');
    },
    // Pista deseada segun el estado del juego; se llama en cada fotograma, solo actua al cambiar.
    set(name) {
      want = name;
      if (!unlocked) return;
      if (!cur || cur.name !== name) { if (cur) olds.push(cur); begin(name); }
    },
    debug() { return cur ? { track: cur.name, level: +cur.level.toFixed(2), playing: els(cur).map((a) => !a.paused), vol: els(cur).map((a) => +a.volume.toFixed(2)), olds: olds.length, muted } : { track: null, unlocked, muted }; },
    tick(dt) {
      const target = muted || pausedFlag ? 0 : 1;
      if (cur) { cur.level += Math.sign(target - cur.level) * Math.min(Math.abs(target - cur.level), dt / 0.8); for (const a of els(cur)) a.volume = Math.max(0, Math.min(1, cur.vol * cur.level)); }
      for (let i = olds.length - 1; i >= 0; i--) {
        const o = olds[i]; o.level = Math.max(0, o.level - dt / 0.6);
        for (const a of els(o)) a.volume = Math.max(0, Math.min(1, o.vol * o.level));
        if (o.level <= 0) { for (const a of els(o)) { a.pause(); a.src = ''; } olds.splice(i, 1); }
      }
    },
  });
  void current; void want; void Audio_;
})();
