# Open-source projects

| Project | Use here |
| --- | --- |
| [GemRB](https://github.com/gemrb/gemrb) | Comparison implementation (E2) |
| [Near Infinity](https://github.com/Argent77/NearInfinity) | Building synthetic test resources |
| [WeiDU](https://github.com/WeiDUorg/weidu) | Packaging test resources |

## What GemRB's written documentation covers

GemRB has no complete behavioural specification to import. Its `docs/en` folder holds
short technical notes, mostly on data tables. All of the notes were reviewed; those that
describe behaviour became evidence records and were restated in these specifications:

| GemRB note | Specification here |
| --- | --- |
| Effects | [Effect lifecycle](../specs/effects/effect-lifecycle.md) |
| Doors | [Doors](../specs/world/doors.md) |
| Containers | [Containers](../specs/world/containers.md) |
| Projectile, area projectiles | [Projectile lifecycle](../specs/simulation/projectile-lifecycle.md) |
| Triggers | [Trigger evaluation](../specs/ai/trigger-evaluation.md) |
| Spell protection conditions | [Conditional effects](../specs/effects/conditional-effects.md) |
| Special spells, rest movies | [Resting](../specs/world/resting.md) |
| Wild magic | [Wild magic](../specs/magic/wild-magic.md) |
| Slot types | [Equipment slots](../specs/inventory/equipment-slots.md) |
| Multithreaded pathfinding | [Pathfinding](../specs/simulation/pathfinding.md) |

Notes on GemRB configuration, console keys, colours, fonts and file layouts describe
GemRB itself, so they were not carried over. Most of GemRB's knowledge of the rules is in
its code, which is why most E2 evidence cites source files.
