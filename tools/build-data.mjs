// Fusiona los JSON de dialogos en src/data.js (para que el juego funcione abriendo index.html sin servidor).
// Uso: node tools/build-data.mjs
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const base = JSON.parse(readFileSync(join(root, 'data', 'dialogues_chapters_01_02.json'), 'utf8'));
const extra = JSON.parse(readFileSync(join(root, 'data', 'dialogues_extra.json'), 'utf8'));

const byId = Object.fromEntries(base.scenes.map((s) => [s.id, s]));
for (const [sceneId, nodes] of Object.entries(extra.nodes)) {
  if (!byId[sceneId]) throw new Error(`Escena desconocida en extra: ${sceneId}`);
  for (const n of nodes) {
    if (byId[sceneId].nodes.some((x) => x.id === n.id)) throw new Error(`Nodo duplicado ${sceneId}/${n.id}`);
    byId[sceneId].nodes.push(n);
  }
}
for (const sc of extra.scenes || []) {
  if (byId[sc.id]) throw new Error(`Escena duplicada: ${sc.id}`);
  base.scenes.push(sc); byId[sc.id] = sc;
}
const ambient = [...base.ambient, ...extra.ambient];

// Validacion: destinos validos y textos NL/EN presentes
let problems = 0;
for (const s of base.scenes) {
  const ids = new Set(s.nodes.map((n) => n.id));
  for (const n of s.nodes) {
    if (!n.nl || !n.en) { console.error(`Falta texto: ${s.id}/${n.id}`); problems++; }
    for (const c of n.choices || []) {
      if (!ids.has(c.next)) { console.error(`Destino invalido: ${s.id}/${n.id} -> ${c.next}`); problems++; }
    }
  }
}
if (problems) process.exit(1);

const out = { version: base.version, scenes: base.scenes, ambient };
writeFileSync(join(root, 'src', 'data.js'), `// GENERADO por tools/build-data.mjs. No editar a mano.\nwindow.EA_DATA = ${JSON.stringify(out)};\n`, 'utf8');
console.log(`OK: ${base.scenes.length} escenas, ${ambient.length} lineas ambientales -> src/data.js`);
