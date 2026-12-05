// QuestController: condiciones de entrada y salida, verificacion de acciones reales, cambios de estado aplicados una sola vez.
// Los eventos de salida (end) del JSON son nombres de eventos, no codigo evaluable.
(function () {
  const EA = window.EA;
  const D = () => EA.Dialogue;
  const Q = (EA.Quest = {});

  const advanceTo = (step) => { EA.S.step = step; EA.save(); EA.UI.refresh(); };
  const addBag = (id, n) => { EA.S.bag[id] = (EA.S.bag[id] || 0) + n; };
  const takeBag = (id, n) => { const b = EA.S.bag; b[id] = (b[id] || 0) - n; if (b[id] <= 0) delete b[id]; };

  // ---------- Que escena o linea ambiental corresponde a cada NPC ----------
  function routeNpc(id) {
    const S = EA.S, st = S.step, ch = S.chapter;
    const scene = (sceneId, c) => ({ scene: sceneId, ctx: c || {} });
    const amb = (character, when, speaker) => ({ amb: [character, when, speaker] });
    switch (id) {
      case 'mama':
        if (ch === 1 && st === 0) return scene('c1_01');
        if (ch === 1 && st >= 1 && st <= 4) return amb('mama', 'c1 shopping active', 'Mama');
        if (ch === 1 && st === 5) return amb('mama', 'c1 feed pikachu', 'Mama');
        if (ch === 1 && st >= 6 && st <= 8) return amb('mama', 'c1 helping ranger', 'Mama');
        if (ch === 1 && st === 9) return scene('c1_10');
        if (ch === 2 && st === 10) return scene('c2_01');
        if (ch === 2 && (st === 11 || st === 12)) return amb('mama', 'c2 searching', 'Mama');
        if (ch === 2 && st === 13) return scene('c2_04');
        if (ch === 2 && st === 14) return scene('c3_01');
        if (ch === 3 && st === 15) return amb('mama', 'c3 buns', 'Mama');
        if (ch === 3 && st === 16) return scene('c3_03');
        if (ch === 3) return amb('mama', 'after chapter 3', 'Mama');
        return amb('mama', 'after chapter 2', 'Mama');
      case 'employee':
        if (st === 1 && ch === 1) return scene('c1_02', { shelf: 'dairy' });
        return amb('employee', 'shopping active; any shelf', 'Winkelmedewerker');
      case 'cashier':
        if (ch === 1 && st === 4) return scene('c1_05');
        if (ch === 1 && st < 4) return amb('cashier', 'before basket complete', 'Kassamedewerker');
        return amb('cashier', 'after payment', 'Kassamedewerker');
      case 'ranger':
        if (ch === 1 && st === 6) return scene('c1_07');
        if (ch === 1 && st === 7) return amb('ranger', 'bag search', 'Boswachter');
        if (ch === 1 && st === 8) return scene('c1_09');
        if (ch === 1 && st <= 5) return amb('ranger', 'before c1 bag quest', 'Boswachter');
        return scene('b1_01');
      case 'baker':
        if (ch === 3 && st === 15) return scene('c3_02');
        if (ch === 3 && st === 16) return amb('baker', 'c3 after buying', 'Bakker');
        if (ch === 3) return scene('b3_01');
        return amb('baker', 'before chapter 3', 'Bakker');
      case 'neighbor':
        if (ch === 2 && st === 11) return scene('c2_02');
        if (ch === 2 && (st === 12 || st === 13)) return amb('neighbor', 'c2 after clue', 'Buurvrouw');
        if (ch === 2 && st >= 14 || ch > 2) return amb('neighbor', 'after chapter 2', 'Buurvrouw');
        return amb('neighbor', 'chapter 1', 'Buurvrouw');
      case 'pikachu':
        if (ch === 1 && st === 5) return scene('c1_06');
        if (S.pet === 'flowers' && st === 12) return scene('c2_03');
        if (S.pet === 'following') return amb('pikachu', 'chapter 2; following', 'Pikachu');
        return amb('pikachu', S.fed ? 'garden; after feeding' : 'garden; before feeding', 'Pikachu');
    }
    return null;
  }

  Q.interact = function (target) {
    if (!target) return;
    const S = EA.S;
    if (target.type === 'npc') {
      const npc = target.id === 'pikachu' ? EA.pet : EA.World.npc(target.id);
      if (npc) { EA.World.faceEachOther(npc); npc.wait = 3; }
      const r = routeNpc(target.id);
      if (!r) return;
      if (r.scene) D().start(r.scene, 'start', r.ctx);
      else D().sayAmbient(r.amb[0], r.amb[1], r.amb[2]);
    } else if (target.type === 'shelf') {
      const st = S.step;
      if (S.chapter !== 1 || st === 0) return say('narrator', 'no list yet');
      if (st === 4) return say('narrator', 'basket complete');
      if (st > 4) return say('narrator', 'shop done');
      const step = EA.STEPS[st];
      // La lista (nodo start) solo aparece la primera vez que se visita el estante correcto en los pasos 2 y 3
      if (target.id === step.shelf && st >= 2 && !S.seen['list' + st]) {
        S.seen['list' + st] = true;
        D().start(step.scene, 'start', { shelf: target.id });
      } else EA.UI.openPicker('shop', { shelf: target.id });
    } else if (target.type === 'door') {
      D().sayAmbient('narrator', 'station closed', 'Verteller');
    } else if (target.type === 'bag') {
      D().start('c1_08', 'start', {});
    } else if (target.type === 'flowers') {
      say('narrator', 'flowers before pikachu');
    }
  };
  function say(character, when) { D().sayAmbient(character, when, 'Verteller'); }

  // ---------- Acciones verificadas ----------
  Q.pickConfirm = function (shelf, item, qty) {
    const S = EA.S, st = S.step, step = EA.STEPS[st];
    if (!step || !step.item) return;
    if (EA.GOODS[item].shelf !== step.shelf) {
      EA.Learn.log('action_wrong', { scene: step.scene, why: 'shelf' });
      return say('narrator', 'wrong shelf');
    }
    if (item !== step.item) {
      EA.Learn.log('action_wrong', { scene: step.scene, why: 'product', item });
      const node = st === 2 && item !== 'white' ? 'wrong_other' : 'wrong_product';
      return D().start(step.scene, node, { shelf });
    }
    if (qty !== step.qty) {
      EA.Learn.log('action_wrong', { scene: step.scene, why: 'quantity', qty });
      return D().start(step.scene, 'wrong_quantity', { shelf });
    }
    S.cart[item] = qty;
    EA.Learn.log('action_ok', { scene: step.scene, item, qty, helped: D().helpedRecently() });
    EA.UI.toast(`+ ${qty} × ${EA.itemName(item, qty)} in je mandje`);
    advanceTo(st + 1);
  };
  Q.feedConfirm = function (item) {
    const S = EA.S;
    if (S.step !== 5 || S.chapter !== 1) return;
    if (item !== 'apple') {
      EA.Learn.log('action_wrong', { scene: 'c1_06', why: 'food', item });
      return D().start('c1_06', 'wrong_food', {});
    }
    EA.Learn.log('action_ok', { scene: 'c1_06', item, qty: 1, helped: D().helpedRecently() });
    D().start('c1_06', 'fed', {});
  };

  // ---------- Eventos de salida de los dialogos ----------
  Q.handleEvent = function (ev, ctx) {
    const S = EA.S;
    switch (ev) {
      case 'accept_shopping_list':
        if (S.step === 0) { advanceTo(1); EA.UI.toast('Nieuw: boodschappenlijst'); }
        break;
      case 'open_product_selection':
      case 'retry_product':
        EA.UI.openPicker('shop', { shelf: ctx.shelf || (EA.STEPS[S.step] || {}).shelf || 'dairy' });
        break;
      case 'pay_and_exit_enabled':
        if (S.step === 4 && !S.seen.paid) {
          const total = EA.cartTotal();
          S.money -= total; S.seen.paid = true;
          for (const [id, n] of Object.entries(S.cart)) addBag(id, n);
          S.cart = {};
          EA.Learn.log('action_ok', { scene: 'c1_05', item: 'payment', qty: total, helped: D().helpedRecently() });
          EA.UI.toast(`Betaald: ${EA.fmt(total)} · saldo ${EA.fmt(S.money)}`);
          advanceTo(5);
        }
        break;
      case 'start_battle':
        EA.Battle.start();
        break;
      case 'start_battle_baker':
        EA.Battle.start({ enemy: 'rattata', kind: 'trainer', scene: 'b3_01', trainer: 'Bakker',
          win: { nl: 'Goed gevochten! Je hebt een sterke Pikachu. Neem maar een koekje.', en: 'Well fought! You have a strong Pikachu. Have a cookie.' },
          lose: { nl: 'Niet erg. Rattata is soms ook gewoon heel snel. Probeer het nog eens!', en: 'No problem. Rattata is just very fast sometimes. Try again!' } });
        break;
      case 'start_chapter_3':
        if (S.chapter === 2 && S.step === 14) { S.chapter = 3; advanceTo(15); EA.UI.toast('Nieuw: twee krentenbollen halen'); }
        break;
      case 'buy_buns':
        if (S.step === 15 && !S.seen.boughtBuns) {
          S.seen.boughtBuns = true; S.money = Math.max(0, S.money - 160); addBag('bun', 2);
          EA.Learn.log('action_ok', { scene: 'c3_02', item: 'order', qty: 2, helped: D().helpedRecently() });
          EA.UI.toast(`Betaald: ${EA.fmt(160)} · saldo ${EA.fmt(S.money)}`);
          advanceTo(16);
        }
        break;
      case 'finish_chapter_3':
        if (S.step === 16) {
          takeBag('bun', 2); S.bond += 2; S.step = 17; EA.save(); EA.UI.refresh();
          EA.UI.card({
            kicker: 'Hoofdstuk 3 voltooid', title: 'Vers brood',
            body: 'Je hebt bij de bakker besteld en betaald. Nu kun je in het hoge gras wilde Pokémon tegenkomen, of tegen de bakker oefenen.<br><small>Chapter 3 complete — you ordered and paid at the bakery. Now you can meet wild Pokémon in the tall grass, or practice against the baker.</small>',
            button: 'Verder spelen ▸',
            onClick: () => {},
          });
        }
        break;
      case 'open_feed_selection':
      case 'retry_feed':
        EA.UI.openPicker('feed', {});
        break;
      case 'finish_feed':
        if (S.step === 5 && S.bag.apple) {
          takeBag('apple', 1); S.fed = true; S.bond += 2;
          EA.UI.toast('Pikachu eet een appel · vriendschap +2');
          advanceTo(6);
        }
        break;
      case 'start_bag_search':
        if (S.step === 6) { S.bagVisible = true; advanceTo(7); EA.UI.toast('Zoek de tas bij de grote boom'); }
        break;
      case 'pick_up_bag':
        if (S.step === 7) { S.bagVisible = false; addBag('tas', 1); EA.UI.toast('Je hebt de tas gevonden'); advanceTo(8); }
        break;
      case 'return_bag_reward':
        if (S.step === 8 && S.bag.tas) {
          takeBag('tas', 1); S.money += 200; S.bond += 1;
          EA.UI.toast(`+ ${EA.fmt(200)} · vriendschap +1`);
          advanceTo(9);
        }
        break;
      case 'finish_chapter_1':
        if (S.step === 9) {
          takeBag('milk', 1); takeBag('brown', 1); takeBag('apple', 2);
          S.step = 10; S.fed = true; EA.save();
          EA.UI.refresh();
          EA.UI.card({
            kicker: 'Hoofdstuk 1 voltooid', title: 'Een dag met Pikachu',
            body: 'Boodschappen gedaan, Pikachu gevoed en de boswachter geholpen.<br><small>Chapter 1 complete — groceries bought, Pikachu fed, ranger helped.</small>',
            button: 'Volgende ochtend ▸',
            onClick: startChapter2,
          });
        }
        break;
      case 'ask_neighbor':
        if (S.step === 10) { advanceTo(11); EA.UI.toast('Vraag het aan de buurvrouw'); }
        break;
      case 'search_flowers':
        if (S.step === 11) { S.pet = 'flowers'; EA.World.syncPet(); advanceTo(12); EA.UI.toast('Kijk bij de bloemen, links van het meer'); }
        break;
      case 'start_following':
        if (S.step === 12) { S.pet = 'following'; S.bond += 1; EA.World.syncPet(); advanceTo(13); EA.UI.toast('Pikachu loopt met je mee · vriendschap +1'); }
        break;
      case 'finish_chapter_2':
        if (S.step === 13) {
          S.pet = 'garden'; EA.World.syncPet(); S.chapter = 2; S.step = 14; EA.save(); EA.UI.refresh();
          EA.UI.card({
            kicker: 'Hoofdstuk 2 voltooid', title: 'Waar is Pikachu?',
            body: 'Pikachu is weer veilig thuis.<br><small>Chapter 2 complete — Pikachu is safe at home again. You can keep exploring the village.</small>',
            button: 'Verder spelen ▸',
            onClick: () => {},
          });
        }
        break;
      default:
        console.warn('Evento sin manejar', ev);
    }
  };

  // Hierba alta: encuentros salvajes ocasionales (a partir del final del capitulo 2)
  let wildSteps = 0;
  Q.wildStep = function () {
    const S = EA.S;
    if (S.step < 14 || EA.Battle.active || EA.Dialogue.active) return;
    if (!S.seen.tallGrass) { S.seen.tallGrass = true; EA.UI.toast('Hoog gras! Wilde Pokémon kunnen opduiken.'); }
    if (++wildSteps < 4) return;
    if (Math.random() < 0.15) { wildSteps = 0; EA.Battle.start({ enemy: EA.Battle.pickWild(), kind: 'wild', scene: 'w1_01' }); }
  };

  function startChapter2() {
    const S = EA.S;
    S.chapter = 2; S.step = 10; S.day = 2; S.pet = 'absent';
    EA.World.placePlayer('world', 6, 19, 'up');
    EA.save(); EA.UI.refresh();
    EA.UI.toast('Dag 2 · ochtend');
  }
})();
