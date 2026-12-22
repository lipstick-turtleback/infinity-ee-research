# Exploration

## Metadata

- Specification ID: SPEC-WORLD-EXPLORATION
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-EXPLOREXP, EV-GJS-FOGSTATES

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification says what the game remembers about the parts of an area the party has seen, and whether exploring is rewarded.

## State transitions

These states are known only from GemRB. [EV-GJS-FOGSTATES]

| State | Seen now | Seen before |
| --- | --- | --- |
| Unexplored | no | no |
| Explored, out of sight | no | yes |
| In sight | yes | not relevant |

A part that comes into sight and is then lost from sight becomes "explored, out of sight", not "unexplored". [EV-GJS-FOGSTATES]

## Functional rules

1. In GemRB, each part of an area is always in one of the three states above. [EV-GJS-FOGSTATES]
2. In GemRB, a saved game keeps the record of what has been explored. [EV-GJS-FOGSTATES]
3. In GemRB, exploring an area earns no experience. [EV-GJS-EXPLOREXP]

## Synthetic examples

The party sees a courtyard, walks indoors out of sight of it, saves and reloads. The courtyard is still explored, but not in sight. The party's experience is the same as before the walk, if nothing else granted any. [EV-GJS-FOGSTATES, EV-GJS-EXPLOREXP]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-EXPLOREXP | E2 | Exploring an area gives no experience. |
| EV-GJS-FOGSTATES | E2 | Each part of an area is unexplored, explored but not currently seen, or currently seen. Exploration is remembered in saved games. |

## Unresolved questions

- Can a script or spell mark an area as explored, or make it unexplored again?
- Do allies who are not party members add to exploration?
- Is exploration kept when the party leaves an area and returns without saving?
- Are map notes or exits revealed by exploration, and at what moment?
- Does BG2:EE ever reward exploration, for example through a script?

## Omitted sections

- **Terminology**: the facts collected so far do not cover it.
- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
- **Mathematical formulas**: the facts collected so far do not cover it.
- **Evaluation order**: the facts collected so far do not cover it.
- **Timing behaviour**: the facts collected so far do not cover it.
- **Boundary conditions**: the facts collected so far do not cover it.
- **Special cases**: the facts collected so far do not cover it.
- **Known quirks**: the facts collected so far do not cover it.
- **Decision tables**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
