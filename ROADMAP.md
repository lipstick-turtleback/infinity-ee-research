# Roadmap

Current coverage is in [PROGRESS.md](PROGRESS.md).

| Phase | State |
| --- | --- |
| 0. Foundation | Done |
| 1. Public knowledge baseline | Nearly complete: 205 of 215 specifications hold documented facts, mostly from GemRB alone |
| 2. Experiment infrastructure | Usable by hand; no game automation |
| 3. Core mechanics research | 26 experiments designed, none executed |
| 4. User interface research | Public sources only; nothing observed in play |
| 5. Advanced mechanics | Not started |
| 6. Handoff package | Not started |

## Next

1. Run COMBAT-THAC0-001 by hand, following the [operator guide](scenarios/OPERATOR_GUIDE.md).
   It affects every attack.
2. Run COMBAT-DAMAGE-001 with the test mod (`npm run test-mod`), which has not been tried in
   the game yet.
3. Extend the test mod to the next three experiments once it is known to work.
4. Find sources independent of GemRB for magic, characters, world rules and the interface.
5. Observe character selection, command dispatch and targeting.

## Known limits

- The IESDP effect pages used here name game versions only up to 2.6, and tests use 2.7.3.0. A
  difference between a page and the game may be a change between versions, not an error.

## Not built yet

- Automated observation of BG2:EE, such as reading the combat log from a screen capture.
- A GemRB adapter for differential runs.
- Optional integration with a local language model. It would only draft text and would
  never count as evidence.
- Packaging of approved specifications for the implementation project.

## Decided

| Date | Decision |
| --- | --- |
| 2026-12-22 | The project is under the [MIT licence](LICENSE). |
| 2026-12-22 | BG2:EE is the first target. |
| 2026-12-22 | Tests use BG2:EE 2.7.3.0, the macOS build from Steam, with no mod except this project's own test mod. |
| 2026-12-22 | Stay clear of GemRB's GPL code, probably for good. Specifications follow the [clean-room process](CLEAN_ROOM.md). |

## Open decisions for the project owner

1. Whether any restricted method should ever be considered.
2. Where to install the test mod: a separate copy of the game is safer than the main one.
