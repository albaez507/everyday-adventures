// LearningTracker: registra por separado elecciones narrativas y evidencia de comprension.
// Evidencia de comprension = acciones verificadas en el mundo, reparaciones de malentendidos y uso de ayuda.
// Una respuesta marcada o una broma NO cuentan como dominio del idioma.
(function () {
  const EA = window.EA;
  const KEY = 'ea_learn_v05';
  let events = [];
  try { events = JSON.parse(localStorage.getItem(KEY) || '[]'); } catch (e) { events = []; }

  const Learn = (EA.Learn = {
    log(type, data) {
      events.push(Object.assign({ t: Date.now(), type }, data));
      if (events.length > 800) events = events.slice(-800);
      try { localStorage.setItem(KEY, JSON.stringify(events)); } catch (e) { /* noop */ }
    },
    reset() { events = []; try { localStorage.removeItem(KEY); } catch (e) { /* noop */ } },
    summary() {
      const s = { help: 0, vocab: 0, opts: 0, ok: 0, okNoHelp: 0, wrong: 0, repairs: 0, kinds: { natural: 0, curious: 0, playful: 0, misunderstanding: 0 }, scenes: {} };
      const sc = (id) => (s.scenes[id] = s.scenes[id] || { help: 0, vocab: 0, repairs: 0, ok: 0, wrong: 0, done: 0 });
      for (const e of events) {
        if (e.type === 'help') { s.help++; if (e.scene) sc(e.scene).help++; }
        else if (e.type === 'vocab') { s.vocab++; if (e.scene) sc(e.scene).vocab++; }
        else if (e.type === 'opts') s.opts++;
        else if (e.type === 'choice') { s.kinds[e.kind] = (s.kinds[e.kind] || 0) + 1; if (e.kind === 'misunderstanding') { s.repairs++; if (e.scene) sc(e.scene).repairs++; } }
        else if (e.type === 'action_ok') { s.ok++; if (!e.helped) s.okNoHelp++; sc(e.scene).ok++; }
        else if (e.type === 'action_wrong') { s.wrong++; sc(e.scene).wrong++; }
        else if (e.type === 'scene_done') sc(e.scene).done++;
      }
      return s;
    },
  });
})();
