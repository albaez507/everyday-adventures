// DialogueController: resuelve escena/nodo, muestra respuestas y ayuda NL/EN, y envia el evento de salida al QuestController.
(function () {
  const EA = window.EA;
  const $ = (id) => document.getElementById(id);
  const SPEAKER = { Narrador: 'Verteller' };
  const D = (EA.Dialogue = { active: false });
  let scene = null, node = null, ctx = {}, full = '', pos = 0, timer = null, typed = false, sel = 0;
  let stats = null, helped = false;
  const help = { open: false, tab: 'en', opts: false, all: false };

  const IDLE = '<div class="idle"><b>Arrow keys / WASD</b> move · <b>E</b> talk or interact · <b>T</b> translate · <b>V</b> words · <b>L</b> progress</div>';
  D.showIdle = () => { $('dialogue').innerHTML = IDLE; $('dialogue').classList.remove('on'); };
  D.helpedRecently = () => helped;

  // Mensaje de un solo nodo (narrador o ambiente) sin pasar por el JSON de escenas
  D.say = function (speaker, nl, en, onEnd) {
    D.start({ id: 'ambient', vocabulary: '', nodes: [{ id: 'start', speaker, nl, en, choices: [], end: null }] }, 'start', { onEnd });
  };
  D.sayAmbient = function (character, when, speakerName, onEnd) {
    const a = EA.ambientLine(character, when);
    if (!a) return false;
    D.say(speakerName, a.nl, a.en, onEnd); return true;
  };

  D.start = function (sceneOrId, nodeId, context) {
    scene = typeof sceneOrId === 'string' ? EA.scenes[sceneOrId] : sceneOrId;
    ctx = context || {};
    stats = { help: 0, vocab: 0, opts: 0, repairs: 0 };
    help.tab = 'en'; help.opts = false; help.all = false; helped = false;
    D.active = true;
    $('dialogue').classList.add('on');
    goto(nodeId || 'start');
  };

  let enInline = false; // T: el texto de la caja se reemplaza por la version en ingles (por linea)
  function goto(id) {
    enInline = false;
    node = scene.nodes.find((n) => n.id === id);
    if (!node) { console.warn('Nodo inexistente', scene.id, id); finish(null); return; }
    sel = 0; full = node.nl; pos = 0; typed = false;
    renderBox();
    clearInterval(timer);
    timer = setInterval(() => {
      pos = Math.min(full.length, pos + 2);
      const el = $('dlgText'); if (el) el.textContent = full.slice(0, pos);
      if (pos >= full.length) completeTyping();
    }, 22);
    if (help.open) renderHelp();
  }
  function completeTyping() {
    clearInterval(timer); typed = true;
    const el = $('dlgText'); if (el) el.textContent = full;
    const box = $('dialogue'); box.classList.add('typed');
    highlight();
  }
  function renderBox() {
    const box = $('dialogue');
    box.classList.remove('typed');
    const speaker = SPEAKER[node.speaker] || node.speaker;
    const hasChoices = node.choices && node.choices.length;
    box.innerHTML =
      `<div class="dlg-head"><span class="speaker">${speaker}</span>` +
      `<span class="dlg-tools"><button data-act="t" title="Translate (T)">T · EN</button><button data-act="v" title="Words (V)">V · Words</button><button data-act="x" title="Close (Esc)" aria-label="Close">✕</button></span></div>` +
      `<div class="dlg-text" id="dlgText"></div>` +
      `<div class="dlg-choices">` +
      (hasChoices ? node.choices.map((c, i) => `<button class="choice" data-i="${i}"><i>${i + 1}</i><span>${c.nl}</span></button>`).join('') : '') +
      `</div>` +
      `<div class="dlg-cont">${hasChoices ? '' : '<b>E</b> ▸'}</div>`;
    box.querySelectorAll('.choice').forEach((b) => b.addEventListener('click', () => D.choose(+b.dataset.i)));
    box.querySelector('[data-act=t]').addEventListener('click', () => D.toggleHelp('en'));
    box.querySelector('[data-act=v]').addEventListener('click', () => D.toggleHelp('vocab'));
    box.querySelector('[data-act=x]').addEventListener('click', () => D.cancel());
  }
  function highlight() {
    document.querySelectorAll('#dialogue .choice').forEach((b, i) => b.classList.toggle('sel', i === sel));
  }

  D.choose = function (i) {
    if (!D.active || !node || !node.choices[i]) return;
    if (!typed) { completeTyping(); return; }
    const c = node.choices[i];
    EA.Learn.log('choice', { scene: scene.id, node: node.id, kind: c.kind });
    if (c.kind === 'misunderstanding') stats.repairs++;
    goto(c.next);
  };
  D.advance = function () {
    if (!D.active) return;
    if (!typed) { completeTyping(); return; }
    if (node.choices && node.choices.length) { D.choose(sel); return; }
    finish(node.end);
  };
  D.key = function (e) {
    const k = e.key;
    if (k >= '1' && k <= '9') { D.choose(+k - 1); return true; }
    if ((k === 'ArrowDown' || k === 's' || k === 'S') && node.choices.length) { sel = (sel + 1) % node.choices.length; highlight(); return true; }
    if ((k === 'ArrowUp' || k === 'w' || k === 'W') && node.choices.length) { sel = (sel - 1 + node.choices.length) % node.choices.length; highlight(); return true; }
    if (k === 'e' || k === 'E' || k === 'Enter' || k === ' ') { D.advance(); return true; }
    if (k === 't' || k === 'T') { D.toggleHelp('en'); return true; }
    if (k === 'v' || k === 'V') { D.toggleHelp('vocab'); return true; }
    if (k === 'Escape') { if ($('help') && !$('help').hidden) closeHelp(); else D.cancel(); return true; }
    return false;
  };

  // Cerrar la conversacion sin terminarla: no se dispara ningun evento de mision, se puede volver a hablar
  D.cancel = function () {
    if (!D.active) return;
    clearInterval(timer);
    D.active = false; closeHelp(); D.showIdle();
  };

  function finish(endEvent) {
    clearInterval(timer);
    const done = { scene, ctx, endEvent };
    D.active = false; closeHelp(); D.showIdle();
    EA.Learn.log('scene_done', { scene: done.scene.id, help: stats.help, vocab: stats.vocab, repairs: stats.repairs });
    if (ctx.onEnd) ctx.onEnd();
    if (endEvent) EA.Quest.handleEvent(endEvent, done.ctx, done.scene);
  }

  // ---------- Ayuda ----------
  function vocab() {
    const items = (scene.vocabulary || '').split(';').map((s) => s.trim()).filter(Boolean).map((s) => { const i = s.indexOf('='); return { nl: s.slice(0, i).trim(), en: s.slice(i + 1).trim() }; });
    const hay = (node.nl + ' ' + node.choices.map((c) => c.nl).join(' ')).toLowerCase();
    const rel = items.filter((it) => it.nl.toLowerCase().replace(/^(de|het|een) /, '').split(/\s+/).some((w) => w.length > 3 && hay.includes(w.slice(0, Math.max(4, w.length - 2)))));
    return { rel, all: items };
  }
  function renderHelp() {
    const el = $('help');
    if (!help.open || !D.active) { el.hidden = true; return; }
    let body = '';
    if (help.tab === 'en') {
      body = `<p class="en">${node.en}</p>`;
      if (node.choices.length) {
        body += `<button class="mini" data-act="opts">${help.opts ? 'Hide answers in English' : 'Show answers in English'}</button>`;
        if (help.opts) body += '<ol class="opts">' + node.choices.map((c) => `<li>${c.en}</li>`).join('') + '</ol>';
      }
    } else {
      const v = vocab();
      const list = help.all || !v.rel.length ? v.all : v.rel;
      body = list.length ? '<ul class="vocab">' + list.map((it) => `<li><b>${it.nl}</b> — ${it.en}</li>`).join('') + '</ul>' : '<p class="en">No vocabulary for this line.</p>';
      if (v.all.length > v.rel.length && v.rel.length) body += `<button class="mini" data-act="all">${help.all ? 'Only this line' : 'All words in this scene'}</button>`;
    }
    el.innerHTML = `<div class="tabs"><button data-act="vocab" class="${help.tab === 'vocab' ? 'on' : ''}">Words</button><button data-act="close" aria-label="Close help">✕</button></div><div class="body">${body}</div>`;
    el.hidden = false;
    el.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => {
      const a = b.dataset.act;
      if (a === 'close') closeHelp();
      else if (a === 'opts') { help.opts = !help.opts; if (help.opts) { stats.opts++; EA.Learn.log('opts', { scene: scene.id }); } renderHelp(); }
      else if (a === 'all') { help.all = !help.all; renderHelp(); }
      else openTab(a);
    }));
  }
  function openTab(tab) {
    help.open = true; help.tab = tab; helped = true;
    if (tab === 'en') { stats.help++; EA.Learn.log('help', { scene: scene.id, node: node.id }); }
    else { stats.vocab++; EA.Learn.log('vocab', { scene: scene.id, node: node.id }); }
    renderHelp();
  }
  function closeHelp() { help.open = false; $('help').hidden = true; }
  function applyInline() {
    const box = $('dialogue'); if (!box) return;
    box.classList.toggle('en', enInline);
    const t = $('dlgText'); if (t) t.textContent = enInline ? node.en : full;
    box.querySelectorAll('.choice span').forEach((s, i) => { if (node.choices[i]) s.textContent = enInline ? node.choices[i].en : node.choices[i].nl; });
    const b = box.querySelector('[data-act=t]'); if (b) b.classList.toggle('on', enInline);
  }
  D.toggleHelp = function (tab) {
    if (!D.active) return;
    if (tab === 'en') {
      if (!typed) completeTyping();
      enInline = !enInline;
      if (enInline) {
        helped = true; stats.help++; EA.Learn.log('help', { scene: scene.id, node: node.id });
        if (node.choices.length) { stats.opts++; EA.Learn.log('opts', { scene: scene.id }); }
      }
      applyInline(); closeHelp(); return;
    }
    if (help.open && help.tab === tab) closeHelp(); else openTab(tab);
  };
})();
