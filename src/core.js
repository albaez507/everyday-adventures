// Estado, catalogo de productos, pasos de mision y utilidades. Sin dependencias del DOM.
(function () {
  const EA = (window.EA = window.EA || {});
  const SAVE_KEY = 'ea_save_v05';

  EA.GOODS = {
    milk:    { id: 'milk',    nl: 'pak melk',   pl: 'pakken melk', en: 'carton of milk', price: 135, shelf: 'dairy' },
    yoghurt: { id: 'yoghurt', nl: 'yoghurt',    pl: 'yoghurts',    en: 'yogurt',         price: 110, shelf: 'dairy' },
    cheese:  { id: 'cheese',  nl: 'kaas',       pl: 'kazen',       en: 'cheese',         price: 340, shelf: 'dairy' },
    brown:   { id: 'brown',   nl: 'bruinbrood', pl: 'bruinbroden', en: 'brown bread',    price: 220, shelf: 'bread' },
    white:   { id: 'white',   nl: 'witbrood',   pl: 'witbroden',   en: 'white bread',    price: 195, shelf: 'bread' },
    bun:     { id: 'bun',     nl: 'krentenbol', pl: 'krentenbollen', en: 'raisin bun',   price: 80,  shelf: 'bread' },
    apple:   { id: 'apple',   nl: 'appel',      pl: 'appels',      en: 'apple',          price: 50,  shelf: 'fruit' },
    banana:  { id: 'banana',  nl: 'banaan',     pl: 'bananen',     en: 'banana',         price: 30,  shelf: 'fruit' },
    pear:    { id: 'pear',    nl: 'peer',       pl: 'peren',       en: 'pear',           price: 60,  shelf: 'fruit' },
    egg:     { id: 'egg',     nl: 'ei',         pl: 'eieren',      en: 'egg',            price: 25,  shelf: 'dairy' },
    croissant: { id: 'croissant', nl: 'croissant', pl: 'croissants', en: 'croissant',    price: 95,  shelf: 'bread' },
    lemon:   { id: 'lemon',   nl: 'citroen',    pl: 'citroenen',   en: 'lemon',          price: 40,  shelf: 'fruit' },
    tas:     { id: 'tas',     nl: 'tas',        pl: 'tassen',      en: "ranger's bag",   price: 0,   shelf: null },
  };
  // Frase graciosa de cada producto (se ve al seleccionarlo en el estante). Nivel A1-A2. Los chistes recurrentes: el tren y Pikachu.
  EA.FUN = {
    milk:    { nl: 'Vers van de koe. Of van een heel aardige koe.', en: 'Fresh from the cow. Or from a very nice cow.' },
    yoghurt: { nl: 'Melk met een goede opleiding.', en: 'Milk with a good education.' },
    cheese:  { nl: 'Oude kaas. Ouder dan de trein!', en: 'Old cheese. Older than the train!' },
    egg:     { nl: 'Een ei. Wat was er eerst: de kip of dit ei?', en: 'An egg. What came first: the chicken or this egg?' },
    brown:   { nl: 'Bruinbrood. Gezond én lekker, zegt mama.', en: 'Brown bread. Healthy and tasty, says Mom.' },
    white:   { nl: 'Witbrood. Zacht als een wolk.', en: 'White bread. Soft as a cloud.' },
    bun:     { nl: 'Een krentenbol. Tel de rozijnen maar niet.', en: 'A raisin bun. Do not bother counting the raisins.' },
    croissant: { nl: 'Een croissant. Frans, maar hier ook populair.', en: 'A croissant. French, but popular here too.' },
    apple:   { nl: 'Een appel. Pikachu wordt er blij van.', en: 'An apple. It makes Pikachu happy.' },
    banana:  { nl: 'Een banaan. Pas op voor de schil!', en: 'A banana. Watch out for the peel!' },
    pear:    { nl: 'Een peer. Hij kijkt je een beetje boos aan.', en: 'A pear. He is looking at you a bit angrily.' },
    lemon:   { nl: 'Een citroen. Niet in je mond stoppen!', en: 'A lemon. Do not put it in your mouth!' },
  };
  EA.SHELVES = {
    dairy: { nl: 'Zuivel', en: 'Dairy' },
    bread: { nl: 'Brood', en: 'Bread' },
    fruit: { nl: 'Fruit', en: 'Fruit' },
  };
  // Pasos de mision (numeracion v0.4.3). item/qty/shelf: accion verificable en la tienda.
  EA.STEPS = {
    0:  { nl: 'Praat met mama.', en: 'Talk to Mom.' },
    1:  { nl: 'Haal een pak melk in het koelvak.', en: 'Get a carton of milk from the refrigerated section.', shelf: 'dairy', item: 'milk', qty: 1, scene: 'c1_02' },
    2:  { nl: 'Haal één bruinbrood.', en: 'Get one loaf of brown bread.', shelf: 'bread', item: 'brown', qty: 1, scene: 'c1_03' },
    3:  { nl: 'Haal drie appels, naast de bananen.', en: 'Get three apples, next to the bananas.', shelf: 'fruit', item: 'apple', qty: 3, scene: 'c1_04' },
    4:  { nl: 'Ga naar de kassa en betaal.', en: 'Go to the checkout and pay.' },
    5:  { nl: 'Geef Pikachu iets te eten in de tuin.', en: 'Give Pikachu something to eat in the garden.' },
    6:  { nl: 'Praat met de boswachter bij het meer.', en: 'Talk to the ranger by the lake.' },
    7:  { nl: 'Zoek de tas bij de grote boom.', en: 'Look for the bag by the big tree.' },
    8:  { nl: 'Breng de tas terug naar de boswachter.', en: 'Bring the bag back to the ranger.' },
    9:  { nl: 'Ga terug naar mama.', en: 'Go back to Mom.' },
    10: { nl: 'Praat met mama.', en: 'Talk to Mom.' },
    11: { nl: 'Vraag het aan de buurvrouw.', en: 'Ask the neighbor.' },
    12: { nl: 'Zoek Pikachu bij de bloemen.', en: 'Look for Pikachu by the flowers.' },
    13: { nl: 'Breng Pikachu naar huis.', en: 'Take Pikachu home.' },
    14: { nl: 'Loop rond in het dorp of praat met mama.', en: 'Walk around the village or talk to Mom.' },
    15: { nl: 'Koop twee krentenbollen bij de bakkerij.', en: 'Buy two currant buns at the bakery.' },
    16: { nl: 'Breng de broodjes naar mama.', en: 'Bring the buns to Mom.' },
    17: { nl: 'Hoofdstuk 3 klaar! Probeer het hoge gras of vecht met de bakker.', en: 'Chapter 3 done! Try the tall grass or battle the baker.' },
  };

  EA.newState = () => ({
    v: 1, chapter: 1, step: 0, day: 1,
    money: 1000,            // centimos enteros
    cart: {}, bag: {},
    bond: 3, fed: false,
    pet: 'garden',          // garden | absent | flowers | following
    bagVisible: false,
    seen: {},               // flags de dialogos ya vistos (p.ej. lista del pan)
    map: 'world', px: 6, py: 19, pdir: 'up', petX: 8, petY: 22,
  });
  EA.S = EA.newState();

  EA.hasSave = () => { try { return !!localStorage.getItem(SAVE_KEY); } catch (e) { return false; } };
  EA.save = () => { try { EA.World && EA.World.syncToState(); localStorage.setItem(SAVE_KEY, JSON.stringify(EA.S)); } catch (e) { /* sin almacenamiento */ } };
  EA.load = () => {
    try {
      const t = localStorage.getItem(SAVE_KEY);
      if (!t) return false;
      EA.S = Object.assign(EA.newState(), JSON.parse(t));
      return true;
    } catch (e) { return false; }
  };
  EA.clearSave = () => { try { localStorage.removeItem(SAVE_KEY); } catch (e) { /* noop */ } };

  EA.fmt = (c) => '€ ' + (c / 100).toFixed(2).replace('.', ',');
  EA.itemName = (id, qty) => { const g = EA.GOODS[id]; return qty > 1 ? g.pl : g.nl; };
  EA.cartTotal = () => Object.entries(EA.S.cart).reduce((n, [id, q]) => n + EA.GOODS[id].price * q, 0);
  EA.clock = () => {
    const S = EA.S;
    let m = S.chapter === 1 ? 9 * 60 + Math.min(S.step, 9) * 11 : 8 * 60 + 30 + Math.max(0, Math.min(S.step - 10, 4)) * 9;
    if (S.step >= 14) m = 11 * 60 + (S.step === 15 ? 20 : S.step === 16 ? 40 : S.step >= 17 ? 55 : 0);
    return `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(m % 60).padStart(2, '0')}`;
  };

  // Datos de dialogo (generados por tools/build-data.mjs)
  const data = window.EA_DATA;
  EA.scenes = {};
  data.scenes.forEach((s) => (EA.scenes[s.id] = s));
  EA.ambient = data.ambient;
  // Si hay varias frases para el mismo personaje y momento, rotan en orden (asi no se repite siempre la misma).
  const ambTurn = {};
  EA.ambientLine = (character, when) => {
    const m = EA.ambient.filter((a) => a.character === character && a.when === when);
    if (!m.length) return undefined;
    const k = character + '|' + when; const i = ambTurn[k] || 0; ambTurn[k] = i + 1;
    return m[i % m.length];
  };
})();
