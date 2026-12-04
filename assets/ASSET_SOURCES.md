# Asset sources

Registro de cada recurso externo: fuente, licencia, autor y modificaciones. Aun no hay assets externos en el repo;
todo el arte actual es procedural (`src/sprites.js`, `src/world.js`).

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
| `items/lucapixel-food/` | https://lucapixel.itch.io/free-food-pixel-art-45-icons | CC0 1.0 | Iconos de comida 16x16 de LucaPixel (atribucion no obligatoria). |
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

### Pendiente / no descargado

- Shop Pack de CaptainSkolot: es de pago (2,49 USD en oferta), no gratis como indico mi busqueda. No comprado.
