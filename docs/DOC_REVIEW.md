# Revisión de la documentación frente al juego (2026-12-05)

Fuentes revisadas: `GAME_NARRATIVE_BIBLE_v0.5.1.md` (idéntica a la del Developer Pack) y el JSON de diálogos del pack.

## Batallas
- **La documentación no especifica batallas.** La sección 1 dice textualmente que *batallas completas, evoluciones y captura de Pokémon no son prioritarias*. Lo único relacionado es la mención a "animaciones de combate" de PokéAPI (solo sprites).
- Por petición del autor se implementó igualmente un **Oefengevecht** (combate de práctica) mínimo: `src/battle.js`. Es una **extensión no canon**, opcional y sin castigo. Su gancho de aprendizaje: el guardabosques grita una orden en neerlandés y obedecerla da bonus y cuenta como evidencia (`action_ok`); elegir otra cosa no es un error.
- Se activa al hablar con el guardabosques después de devolver la bolsa (paso >= 9).

## Criterios de aceptación (sección 8)
| Prueba | Estado |
|---|---|
| Mamá: aceptar / tren / dormir | Implementado (ramas del JSON) |
| Yogur o inspeccionar bolsa = exploración válida | Implementado |
| Producto o cantidad equivocados: pista, cesta intacta, reintento | Verificado |
| Pago tarjeta/efectivo, con/sin recibo, cargo de 5,05 € una sola vez | Verificado (saldo 4,95 €) |
| Alimentar y devolver bolsa; saldo 6,95 € | Verificado |
| Buscar a Pikachu antes de hablar con la vecina | Implementado (pista del narrador, sin avanzar) |
| Diálogo ambiental sin cambiar estado ni duplicar recompensas | Implementado |
| Ayuda NL/EN y vocabulario sin saltos de layout | Implementado |
| Final del cap. 2: Pikachu vuelve al patio | Verificado |
| Regresión de movimiento ambos capítulos | Recorrido por script (con teletransportes de prueba); falta jugarlo a mano |

## Lo que falta o está pendiente
1. **Revisión lingüística nativa** de todos los textos (guion original, líneas extra, humor de la tienda, frases del combate y del pueblo). Ninguno ha sido revisado.
2. **Validación con aprendices**: tres sesiones (ayuda libre, pistas variadas, situación parecida fuera del juego). No es código; es investigación.
3. **Capítulos 3-5** (temas no canon: entregar un paquete, preparar una celebración, tomar un tren por primera vez). No escritos. La estación ya existe cerrada en el mapa.
4. **Nombre del pueblo** y nombres propios de personajes: la biblia exige validación del autor.
5. **Arte según la sección 9**: se usa Pokémon Essentials (gen 3, solo uso privado) en lugar del plan Gen 2 / PMD SpriteCollab. Los repos Gen 2 Style Tilemap, PokéAPI Pikachu y los demás están en `vendor/` pero no se usan en el juego. Decisión tomada por el autor ("opción A").
6. **Audio**: la carpeta `assets/audio/` de la propuesta no existe; no hay sonido ni música.
7. **Evaluar Godot** (sección 8): explícitamente pospuesto hasta validar los capítulos ampliados. `rpg-language-gb` no se toca.
8. **Archivos de la biblia duplicados**: `GAME_NARRATIVE_BIBLE_pack.md` y `..._v0.5.1.md` son idénticos; conviene conservar solo uno.
9. **Licencias**: el arte de Essentials y los sprites de batalla son de Nintendo/comunidad; no publicar. Carbonova (CC BY) está descargado pero sin usar: si se usa, hay que atribuir.
