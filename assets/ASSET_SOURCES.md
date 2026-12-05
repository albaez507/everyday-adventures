# Asset sources

Registro de cada recurso externo: fuente, licencia, autor y modificaciones. El arte del juego usa los sprites de
Pokemon Essentials (ver abajo); los sprites procedurales (`src/sprites.js`, `src/world.js`) quedan como respaldo.

## Candidatos revisados (sin descargar)

| Recurso | Licencia observada | Nota |
|---|---|---|
| nikouu/Pokemon-gen-2-style-tilemap | MIT (LICENSE del repo) | Solo la carpeta `Custom` son tiles propios del autor; `Original` contiene tiles de Nintendo. Usar solo `Custom`. |
| PMDCollab/SpriteCollab | Licencia propia del repo, creditos por sprite | Sprites derivados de Pokemon Mystery Dungeon. Leer LICENSE y los creditos por criatura antes de usar. |
| PokeAPI/sprites | Sprites son propiedad de Nintendo | Uso solo personal y privado. No publicar. |

## Archivos en uso

Descargados el 2026-12-05 con permiso del autor del proyecto. Aun no se usan en el juego (falta mapear los tiles).

| Archivo | Fuente (URL) | Licencia | Autor/creditos | Modificaciones |
|---|---|---|---|---|
| `tilesets/gen2-custom/Custom.png` (128x80, tiles de 8x8) | https://github.com/nikouu/Pokemon-gen-2-style-tilemap (raiz, `Custom.png`) | MIT | Niko (c) 2022 | Ninguna |
| `tilesets/gen2-custom/LICENSE` | mismo repo | MIT | Niko (c) 2022 | Ninguna |

## Descargas del 2026-12-05 (pedidas por el autor del proyecto)

### En `assets/` (versionadas)

| Carpeta | Fuente | Licencia | Notas |
|---|---|---|---|
| `items/lucapixel-food/` | https://lucapixel.itch.io/free-food-pixel-art-45-icons | CC0 1.0 | Iconos de comida 16x16 de LucaPixel (atribucion no obligatoria). **En uso**: manzana, platano, pera, queso, pan, panecillo, huevo, croissant y limon en la vista de estante (`src/sprites.js`). Leche y yogur siguen procedurales. |
| `audio/hydrogene-16bit/` | https://hydrogene.itch.io/high-quality-16-bit-music (pack "28 High Quality 16-bit RPG Music", zip en la carpeta Descargas del autor) | Segun su readme, creditos no obligatorios; sin modificar | Autor: HydroGene. **En uso** (`src/audio.js`): 04 Peaceful Village -> `peaceful-village.ogg` (pueblo), 02 Lively City -> `lively-city.ogg` (tienda), 01 Battle Theme I -> `battle-1-intro.ogg` + `battle-1-loop.ogg` (combate). Las canciones personales de la carpeta `Musica` no se usaron. Tambien en uso (mismo pack): 05 Long Journey -> `long-journey.ogg` (titulo), 07 Spirits Forest intro/loop -> `spirits-forest-*.ogg` (lago y bosque), 08 Wood Forest Town -> `wood-forest-town.ogg` (panaderia y camino sur), 09 Battle Theme II intro/loop -> `battle-2-*.ogg` (combate salvaje), 12 Goofy Monster -> `goofy-monster.ogg` (hierba alta). |
| `tilesets/carbonova-supermarket/` | https://carbonova.itch.io/supermarket-tileset (antes blockydk.itch.io) | CC BY | "Super Market 2D Tileset" de Carbonova. **Requiere atribucion** a Carbonova si se usa. Incluye 4 clientes y 1 empleado. |

### En `vendor/` (referencia local, ignorada por git)

| Carpeta | Fuente | Licencia declarada | Notas |
|---|---|---|---|
| `Pokemon-gen-2-style-tilemap/` | https://github.com/nikouu/Pokemon-gen-2-style-tilemap | MIT | Clon completo. Solo `Custom` es arte propio del autor. |
| `pokesprite/` | https://github.com/msikma/pokesprite | MIT (codigo) | Iconos de objetos Pokemon: arte de Nintendo, solo uso personal privado. |
| `Team-Aquas-Asset-Repo/` | https://github.com/TeamAquasHideout/Team-Aquas-Asset-Repo | ninguna | Sin licencia: solo referencia. |
| `Pokemon-Godot-Essentials/` | https://github.com/Kurokamori/Pokemon-Godot-Essentials | ninguna | Sin licencia: solo referencia de arquitectura. |
| `PokeBuilder/` | https://github.com/Mu-L/PokeBuilder | ninguna | Sin licencia: solo referencia. |
| `PokeAPI-sprites/` | https://github.com/PokeAPI/sprites | sprites de Nintendo | Checkout parcial: solo `25.png` (Pikachu) de generation-iii (emerald, firered-leafgreen, ruby-sapphire) y generation-iv (diamond-pearl, heartgold-soulsilver, platinum), con variantes shiny/back/animated. Uso personal privado, no publicar. |

## En uso en el juego: Pokemon Essentials (estilo gen 3), `assets/essentials/`

Copiados el 2026-12-05 desde `vendor/Pokemon-Godot-Essentials` (https://github.com/Kurokamori/Pokemon-Godot-Essentials).
El repo no declara licencia; su README dice que es un proyecto personal. El arte es de Nintendo/Game Freak y de la
comunidad de Essentials: **solo uso privado, no publicar ni distribuir el juego con estos archivos.** Sin modificaciones
(el juego los recorta y escala en tiempo de ejecucion).

| Archivo | Uso |
|---|---|
| `tilesets/Outside.png` | hierba, arboles y edificios (casas verde/azul y supermercado morado) |
| `tilesets/Mart interior.png` | interior de la tienda: estantes, mostrador, plantas, carteles (el suelo azul no se usa: demasiado llamativo) |
| `autotiles/Dirt.png`, `Sea.png`, `Flowers1.png`, `Light grass.png` | camino, agua, flores (Light grass sin usar) |
| `characters/NPC 09,11,13,16,20,23,25.png` | jugador y personajes (09 sin usar) |
| `characters/PIKACHU_follower.png` | Pikachu en el mapa y en el retrato |
| `battle/field_bg.png`, `field_base0.png`, `field_base1.png` | fondo y plataformas del combate de practica (de `battlebacks/`) |
| `battle/MARILL_front.png`, `PIKACHU_back.png`, `PIKACHU_front.png` | sprites de combate (de `pokemon/front` y `pokemon/back`; front de Pikachu aun sin usar) |

### Pendiente / no descargado

- Shop Pack de CaptainSkolot: es de pago (2,49 USD en oferta), no gratis como indico mi busqueda. No comprado.


### Sprites de Pokemon salvajes (solo uso privado)

`assets/essentials/battle/{RATTATA,PIDGEY,CATERPIE,ODDISH,ZIGZAGOON}_front.png`, copiados sin cambios de `vendor/Pokemon-Godot-Essentials/assets/graphics/pokemon/front/`. Material de Nintendo/Pokemon Essentials: **uso privado, no publicar**. El panadero usa `characters/NPC 09.png` (ya registrado arriba) y la panaderia el edificio de `tilesets/Outside.png` (y=5600).
