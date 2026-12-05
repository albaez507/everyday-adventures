# Everyday Adventures

RPG de inmersión en neerlandés (NL, con ayuda en EN): una aventura cotidiana con mamá, Pikachu y los vecinos del pueblo. Fangame personal, privado, no oficial.

**v0.5 — Narrative Engine.** Juego nuevo (no una copia del prototipo v0.4.3) que implementa la biblia: capítulos 1 y 2 completos, diálogos ramificados NL/EN, ayuda bajo demanda, evidencia de aprendizaje registrada aparte de las elecciones narrativas.

## Jugar

Version publicada (GitHub Pages): https://albaez507.github.io/everyday-adventures/ — en el movil hay cruceta tactil y menu.

Abre `index.html` en el navegador (funciona con doble clic, sin servidor). Para servirlo por localhost:

```powershell
python -m http.server 8123
```

Controles: flechas / WASD mover · **E** interactuar o avanzar · **1–3** elegir respuesta · **T** traducción EN · **V** vocabulario · **L** progreso · **M** música on/off · **Esc** cerrar.

## Estructura

```
index.html, style.css
src/core.js       estado, catálogo de productos, pasos de misión, guardado local
src/sprites.js    sprites y iconos procedurales (respaldo si faltan las imagenes)
src/assets.js     carga de imagenes de assets/essentials (arte gen 3, solo uso privado)
src/world.js      mapas, colisiones, movimiento por casillas, NPC, Pikachu, render
src/dialogue.js   DialogueController + panel de ayuda NL/EN y vocabulario
src/quest.js      QuestController: entradas/salidas, acciones verificadas, eventos
src/learn.js      LearningTracker (evidencia de comprensión vs elecciones)
src/ui.js         panel lateral, selector de productos/comida, tarjetas, progreso
src/main.js       bucle, teclado, pantalla de título
src/data.js       GENERADO desde data/*.json (no editar a mano)
data/             fuente de los diálogos (JSON)
tools/build-data.mjs   fusiona y valida los JSON -> src/data.js
docs/             biblia de diseño v0.5.1 (fuente de verdad)
prototype/v0.4.3  prototipo anterior, solo referencia
```

## Editar diálogos

1. Edita `data/dialogues_chapters_01_02.json` (base) o `data/dialogues_extra.json` (nodos/líneas añadidos).
2. Ejecuta `node tools/build-data.mjs` (valida destinos y textos NL/EN y regenera `src/data.js`).

## Qué cubre

- Mamá, empleado, cajero, guardabosques, vecina y Pikachu con escenas, ramas `curious`/`playful`/`misunderstanding` y líneas ambientales que no cambian el estado.
- Compra en el súper con selector de producto y cantidad; producto o cantidad incorrectos dan pista contextual sin tocar la cesta. Pago único de 5,05 € (tarjeta o efectivo, con o sin recibo), recompensa de 2 € y saldo final 6,95 €.
- Pikachu libre en el patio, dormido tras comer, ausente en el capítulo 2, y siguiéndote de vuelta a casa.
- Guardado automático local (localStorage).

Diseno del pueblo y del catalogo de la tienda (humor incluido): `docs/VILLAGE_DESIGN.md`. Hay una estacion cerrada y carteles direccionales en el mapa.

Combate de practica (extension no canon, con animaciones, efectos y texto que se escribe solo): habla con el guardabosques despues de devolver la bolsa. Revision de la documentacion: `docs/DOC_REVIEW.md`.

## Pendiente

- Revisión del neerlandés por un hablante nativo; ajustar ritmo y longitud de frases jugando.
- Arte: mundo, personas y Pikachu usan Pokemon Essentials (gen 3, solo uso privado, ver `assets/ASSET_SOURCES.md`). Casas y tienda exterior ya usan sprites de edificio. El interior de la tienda usa la hoja Mart. Animaciones: agua (8 fotogramas), flores, hierba y arboles mecidos por el viento, humo de chimeneas, sombras de nubes y de personajes, NPC que pasean o miran alrededor, Pikachu que salta, burbuja "!" sobre lo que se puede usar. Los iconos de comida (CC0) se usan en la vista de estante.
- Capítulos 3–5 (solo tras validar el aprendizaje con las tres sesiones de la biblia).

Revisar licencias antes de añadir assets externos; no publicar el repo.
