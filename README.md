# Everyday Adventures

RPG de inmersión en neerlandés (NL, con ayuda en EN): una aventura cotidiana con mamá, Pikachu y los vecinos del pueblo. Fangame personal, privado, no oficial.

## Estructura

- `docs/GAME_NARRATIVE_BIBLE_v0.5.1.md` — biblia de diseño y narrativa (fuente de verdad)
- `docs/GAME_NARRATIVE_BIBLE_pack.md` — versión incluida en el Developer Pack (referencia)
- `data/dialogues_chapters_01_02.json` — 14 escenas NL/EN, eventos, vocabulario, diálogo ambiental
- `prototype/v0.4.3/index.html` — prototipo validado (referencia de flow, UI y estado)
- `assets/` — (pendiente) tilesets, personajes, pokemon, items, audio + `ASSET_SOURCES.md`

## Siguiente paso (roadmap v0.5)

Implementar el Narrative Engine sobre una copia de v0.4.3 (`src/`), con DialogueController, QuestController, WorldController, LearningTracker y GameState. Ver sección 8 de la biblia y sus criterios de aceptación.

## Notas

- Servir por localhost (no `file://`) para que `fetch` del JSON funcione.
- Revisar licencias antes de añadir assets externos; no publicar el repo.
