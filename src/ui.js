// Interfaz: panel lateral, selector de productos / comida, tarjetas de capitulo, avisos y panel de progreso.
(function () {
  const EA = window.EA;
  const $ = (id) => document.getElementById(id);
  const UI = (EA.UI = { pickerOpen: false, overlayOpen: false, learnOpen: false });
  let pk = null; // estado del selector
  let questEN = false;

  UI.toast = function (msg) {
    if (EA.vibrate) EA.vibrate(15);
    const t = $('toast'); t.textContent = msg; t.hidden = false;
    t.classList.remove('pop'); void t.offsetWidth; t.classList.add('pop');
    clearTimeout(UI._tt); UI._tt = setTimeout(() => (t.hidden = true), 2800);
  };

  // ---------- Panel lateral ----------
  UI.refresh = function () {
    const S = EA.S, step = EA.STEPS[S.step] || EA.STEPS[14];
    $('money').textContent = EA.fmt(S.money);
    $('clock').textContent = (S.day > 1 ? 'Dag 2 · ' : '') + EA.clock();
    $('bond').innerHTML = Array.from({ length: 10 }, (_, i) => `<span class="${i < Math.min(10, S.bond) ? 'on' : ''}"></span>`).join('') + `<em>${S.bond}</em>`;
    $('qnl').textContent = step.nl; $('qen').textContent = step.en; $('qen').hidden = !questEN;
    $('qtoggle').classList.toggle('on', questEN);
    // lista de la compra
    const need = [['milk', 1], ['brown', 1], ['apple', 3]];
    const showList = S.chapter === 1 && S.step >= 1 && S.step <= 4;
    $('listbox').hidden = !showList;
    $('list').innerHTML = need.map(([id, n]) => `<li class="${S.cart[id] ? 'done' : ''}">${S.cart[id] ? '✔' : '○'} ${n} ${EA.itemName(id, n)}</li>`).join('');
    // mochila y cesta
    const rows = (obj) => Object.entries(obj).map(([id, n]) => `<li data-id="${id}"><span class="ic"></span>${EA.itemName(id, n)} <b>×${n}</b></li>`).join('') || '<li class="empty">—</li>';
    const fill = (el, obj) => { el.innerHTML = rows(obj); el.querySelectorAll('li[data-id]').forEach((li) => li.querySelector('.ic').appendChild(EA.iconCanvas(li.dataset.id, 20))); };
    fill($('bag'), S.bag);
    $('cartbox').hidden = !Object.keys(S.cart).length;
    fill($('cart'), S.cart);
  };

  // ---------- Retrato de Pikachu (animado) ----------
  UI.drawPortrait = function (t) {
    const c = $('portrait').getContext('2d');
    c.imageSmoothingEnabled = false; c.clearRect(0, 0, 64, 64);
    c.fillStyle = '#2a3560'; c.fillRect(0, 0, 64, 64);
    c.fillStyle = '#34417a'; c.fillRect(0, 44, 64, 20);
    const away = EA.S.pet === 'absent';
    const art = EA.Assets && EA.Assets.get('pikachu');
    c.save(); c.scale(4, 4);
    if (art && !away) {
      c.restore(); c.save(); c.drawImage(art, 10, 21, 43, 43, 0, Math.floor(t * 2) % 2 ? 1 : 0, 64, 64); // recorte ajustado: el sprite llena el recuadro
    } else if (away) {
      c.globalAlpha = 0.25; EA.drawPikachu(c, 0, 0, 'down', 0, '');
      c.globalAlpha = 1; c.fillStyle = '#fff'; c.font = 'bold 9px monospace'; c.fillText('?', 6, 11);
    } else {
      const f = Math.floor(t * 2) % 2 ? 1 : 0;
      EA.drawPikachu(c, 0, f ? -0.25 : 0, 'down', 0, '');
    }
    c.restore();
    $('pstate').textContent = away ? 'Waar is Pikachu?' : EA.S.pet === 'following' ? 'Loopt met je mee' : EA.S.pet === 'flowers' ? 'Bij de bloemen' : 'In de tuin';
  };

  // ---------- Selector ----------
  UI.openPicker = function (mode, opts) {
    const S = EA.S;
    let items;
    if (mode === 'shop') items = Object.values(EA.GOODS).filter((g) => g.shelf === opts.shelf).map((g) => g.id);
    else items = Object.keys(S.bag).filter((id) => id !== 'tas' || true);
    pk = { mode, shelf: opts.shelf, items, sel: null, qty: 1, gloss: false };
    UI.pickerOpen = true; EA.World.clearKeys();
    renderPicker();
  };
  UI.closePicker = function () { UI.pickerOpen = false; pk = null; $('picker').hidden = true; };
  function renderPicker() {
    const S = EA.S, el = $('picker');
    const shop = pk.mode === 'shop';
    const title = shop ? `${EA.SHELVES[pk.shelf].nl} <small>${EA.SHELVES[pk.shelf].en}</small>` : 'Geef Pikachu iets te eten';
    const listLine = shop && S.step >= 1 && S.step <= 3
      ? `<div class="pk-list">Je lijstje: ${[['milk', 1], ['brown', 1], ['apple', 3]].map(([id, n]) => `<span class="${S.cart[id] ? 'done' : ''}">${S.cart[id] ? '✔ ' : ''}${n} ${EA.itemName(id, n)}</span>`).join(' · ')}</div>`
      : '';
    el.innerHTML =
      `<div class="pk-box"><div class="pk-head"><h2>${title}</h2><button class="mini ${pk.gloss ? 'on' : ''}" data-act="gloss">T · EN</button></div>${listLine}` +
      `<div class="pk-cards ${shop ? 'shelfview' : ''}">` + pk.items.map((id) => {
        const g = EA.GOODS[id];
        return `<button class="pk-card ${pk.sel === id ? 'sel' : ''}" data-id="${id}"><span class="pic"></span><b>${g.nl}</b>${pk.gloss ? `<em>${g.en}</em>` : ''}${shop ? `<span class="price">${EA.fmt(g.price)}</span>` : ''}</button>`;
      }).join('') + (pk.items.length ? '' : '<p class="empty">Je tas is leeg.</p>') + `</div>` +
      (shop ? `<div class="pk-fun">${pk.sel && EA.FUN[pk.sel] ? `${EA.FUN[pk.sel].nl}${pk.gloss ? `<em>${EA.FUN[pk.sel].en}</em>` : ''}` : 'Kies een product.'}</div>` : '') +
      `<div class="pk-foot">` +
      (shop ? `<div class="qty ${pk.sel ? '' : 'off'}"><button data-act="minus" aria-label="Less">−</button><b id="pkqty">${pk.qty}</b><button data-act="plus" aria-label="More">+</button></div>` : '<div></div>') +
      `<div class="pk-btns"><button class="ghost" data-act="close"><span class="kc">Esc · </span>Sluiten</button><button class="go" data-act="ok" ${pk.sel ? '' : 'disabled'}><span class="kc">E · </span>${shop ? 'In mandje' : 'Geven'}</button></div></div></div>`;
    el.hidden = false;
    el.onclick = (ev) => { if (ev.target === el) UI.closePicker(); }; // tocar fuera de la caja cierra
    el.querySelectorAll('.pk-card').forEach((b) => { for (let i = 0; i < (shop ? (pk.items.length > 3 ? 2 : 3) : 1); i++) b.querySelector('.pic').appendChild(EA.iconCanvas(b.dataset.id, 48)); b.addEventListener('click', () => { pk.sel = b.dataset.id; pk.qty = 1; renderPicker(); }); });
    el.querySelectorAll('[data-act]').forEach((b) => b.addEventListener('click', () => pickerAct(b.dataset.act)));
  }
  function pickerAct(a) {
    if (!pk) return;
    if (a === 'gloss') { pk.gloss = !pk.gloss; renderPicker(); }
    else if (a === 'minus') { pk.qty = Math.max(1, pk.qty - 1); renderPicker(); }
    else if (a === 'plus') { pk.qty = Math.min(9, pk.qty + 1); renderPicker(); }
    else if (a === 'close') UI.closePicker();
    else if (a === 'ok' && pk.sel) {
      const { mode, shelf, sel, qty } = pk;
      UI.closePicker();
      if (mode === 'shop') EA.Quest.pickConfirm(shelf, sel, qty); else EA.Quest.feedConfirm(sel);
    }
  }
  UI.pickerKey = function (e) {
    if (!pk) return false;
    const k = e.key;
    if (k === 'Escape') { pickerAct('close'); return true; }
    if (k === 't' || k === 'T') { pickerAct('gloss'); return true; }
    if (k === 'ArrowRight' || k === 'ArrowLeft' || k === 'd' || k === 'a' || k === 'D' || k === 'A') {
      const dir = k === 'ArrowRight' || k === 'd' || k === 'D' ? 1 : -1;
      const i = pk.items.indexOf(pk.sel);
      pk.sel = pk.items[(i + dir + pk.items.length) % pk.items.length] || null; pk.qty = 1; renderPicker(); return true;
    }
    if (k === 'ArrowUp' || k === '+' || k === 'w' || k === 'W') { pickerAct('plus'); return true; }
    if (k === 'ArrowDown' || k === '-' || k === 's' || k === 'S') { pickerAct('minus'); return true; }
    if (k === 'e' || k === 'E' || k === 'Enter') { pickerAct('ok'); return true; }
    if (k >= '1' && k <= '9') { const id = pk.items[+k - 1]; if (id) { pk.sel = id; pk.qty = 1; renderPicker(); } return true; }
    return false;
  };

  // ---------- Tarjetas y titulo ----------
  UI.card = function ({ kicker, title, body, button, onClick, secondary }) {
    const el = $('overlay');
    el.innerHTML = `<div class="card"><div class="kicker">${kicker || ''}</div><h1>${title}</h1><p>${body || ''}</p><div class="card-btns">${secondary ? `<button class="ghost" data-act="second">${secondary.label}</button>` : ''}<button class="go" data-act="main">${button}</button></div></div>`;
    el.hidden = false; UI.overlayOpen = true; EA.World.clearKeys();
    const close = () => { el.hidden = true; UI.overlayOpen = false; };
    el.querySelector('[data-act=main]').addEventListener('click', () => { close(); onClick && onClick(); });
    if (secondary) el.querySelector('[data-act=second]').addEventListener('click', () => { close(); secondary.onClick(); });
    UI.overlayKey = (e) => { if (e.key === 'Enter' || e.key === 'e' || e.key === 'E' || e.key === ' ') { close(); onClick && onClick(); return true; } return false; };
  };

  // ---------- Panel de progreso de aprendizaje ----------
  UI.toggleLearn = function () {
    const el = $('learn');
    if (UI.learnOpen) { el.hidden = true; UI.learnOpen = false; return; }
    const s = EA.Learn.summary();
    const names = { c1_01: 'Mama · list', c1_02: 'Milk', c1_03: 'Bread', c1_04: 'Fruit', c1_05: 'Checkout', c1_06: 'Pikachu eats', c1_07: 'Ranger asks', c1_08: 'Find the bag', c1_09: 'Return the bag', c1_10: 'Back home', c2_01: 'Pikachu is gone', c2_02: 'Neighbor', c2_03: 'Reunion', c2_04: 'Back with Mom', b1_01: 'Practice battle', c3_01: 'Mama · buns', c3_02: 'At the bakery', c3_03: 'Buns for Mom', b3_01: 'Baker battle', w1_01: 'Wild battle', ambient: 'Ambient lines' };
    const rows = Object.entries(s.scenes).map(([id, r]) => `<tr><td>${names[id] || id}</td><td>${r.done}</td><td>${r.ok}</td><td>${r.wrong}</td><td>${r.repairs}</td><td>${r.help}/${r.vocab}</td></tr>`).join('') || '<tr><td colspan="6">Nothing recorded yet. Play a little!</td></tr>';
    el.innerHTML = `<div class="learn-box"><div class="pk-head"><h2>Progress</h2><button class="mini" data-act="x">Esc · Close</button></div>
      <div class="learn-grid">
        <div><h3>Comprehension evidence</h3><ul><li><b>${s.ok}</b> actions done correctly (${s.okNoHelp} without opening help)</li><li><b>${s.wrong}</b> wrong attempts (each got a contextual hint)</li><li><b>${s.repairs}</b> misunderstandings repaired</li><li><b>${s.help}</b> translations · <b>${s.vocab}</b> vocabulary lookups</li></ul></div>
        <div><h3>Story choices (not graded)</h3><ul><li><b>${s.kinds.natural}</b> natural replies</li><li><b>${s.kinds.curious}</b> questions / curiosity</li><li><b>${s.kinds.playful}</b> jokes or evasions</li></ul><p class="note">A joke about the train does not mean you do not understand Dutch, and a correct button is not mastery.</p></div>
      </div>
      <table><thead><tr><th>Scene</th><th>Played</th><th>Done</th><th>Wrong</th><th>Repairs</th><th>EN/Words</th></tr></thead><tbody>${rows}</tbody></table></div>`;
    el.hidden = false; UI.learnOpen = true;
    el.querySelector('[data-act=x]').addEventListener('click', UI.toggleLearn);
  };

  UI.init = function () {
    $('qtoggle').addEventListener('click', () => { questEN = !questEN; UI.refresh(); });
    $('btn-learn').addEventListener('click', UI.toggleLearn);
    $('btn-title').addEventListener('click', () => EA.showTitle());
  };
})();
