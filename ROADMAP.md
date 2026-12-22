# Roadmap

Current coverage is in [PROGRESS.md](PROGRESS.md).

| Phase | State |
| --- | --- |
| 0. Foundation | Done |
| 1. Public knowledge baseline | Well advanced: 130 of 215 specifications hold documented facts, mostly from GemRB alone |
| 2. Experiment infrastructure | Usable by hand; no game automation |
| 3. Core mechanics research | 20 experiments designed, none executed |
| 4. User interface research | Not started |
| 5. Advanced mechanics | Not started |
| 6. Handoff package | Not started |

## Next

1. Record the exact BG2:EE version available for testing, as shown in the main menu.
2. Build one original test mod with the synthetic creatures and items used by the first
   five experiments.
3. Run COMBAT-THAC0-001 and COMBAT-DAMAGE-001. They are quick and affect every attack.
4. Design experiments for CON-013, CON-014 and CON-015, and find sources independent of
   GemRB for magic, characters and world rules.
5. Observe character selection, command dispatch and targeting.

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
| 2026-12-22 | Stay clear of GemRB's GPL code, probably for good. Specifications follow the [clean-room process](CLEAN_ROOM.md). |

## Open decisions for the project owner

1. **Exact version** of BG2:EE to test.
2. Whether any restricted method should ever be considered.
