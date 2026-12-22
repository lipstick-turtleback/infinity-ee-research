# Roadmap

Current coverage is in [PROGRESS.md](PROGRESS.md).

| Phase | State |
| --- | --- |
| 0. Foundation | Done |
| 1. Public knowledge baseline | Started: core combat, time, effects and GemRB's written notes |
| 2. Experiment infrastructure | Usable by hand; no game automation |
| 3. Core mechanics research | 20 experiments designed, none executed |
| 4. User interface research | Not started |
| 5. Advanced mechanics | Not started |
| 6. Handoff package | Not started |

## Next

1. Record the exact BG2:EE version available for testing.
2. Build one original test mod with the synthetic creatures and items used by the first
   five experiments.
3. Run COMBAT-THAC0-001 and COMBAT-DAMAGE-001. They are quick and affect every attack.
4. Continue the baseline: effect stacking, spell protection order, ranged combat,
   spellcasting.
5. Observe character selection, command dispatch and targeting.

## Not built yet

- Automated observation of BG2:EE, such as reading the combat log from a screen capture.
- A GemRB adapter for differential runs.
- Optional integration with a local language model. It would only draft text and would
  never count as evidence.
- Packaging of approved specifications for the implementation project.

## Open decisions for the project owner

1. **Licence** for the published specifications and tools.
2. **GemRB separation**: whether the future engine must stay clear of GemRB's GPL code.
   See [LEGAL.md](LEGAL.md).
3. **Target version** of BG2:EE.
4. Whether any restricted method should ever be considered.
