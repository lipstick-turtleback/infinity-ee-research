# Animation timing

## Metadata

- Specification ID: SPEC-RENDERING-ANIMATION-TIMING
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-PAUSEGREY

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Intended to describe when animations play and how fast. The evidence so far covers only how the picture looks while the game is paused.

## Functional rules

1. In the Enhanced Editions, according to GemRB, the scenery turns grey while the game is paused. This has not been checked in a running copy of BG2:EE. [EV-GJS-PAUSEGREY]
2. Creatures keep their colours while the scenery is grey. [EV-GJS-PAUSEGREY]

## Decision tables

| Game | Scenery | Creatures | Evidence |
| --- | --- | --- | --- |
| Running | Not grey from pausing | In colour | [EV-GJS-PAUSEGREY] |
| Paused | Grey | In colour | [EV-GJS-PAUSEGREY] |

## Version differences

The evidence names the Enhanced Editions for this behaviour. It does not say what other editions do. [EV-GJS-PAUSEGREY]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-PAUSEGREY | E2 | In the Enhanced Editions the scenery turns grey while paused, but creatures keep their colours. |

## Unresolved questions

- How many animation frames are shown per second, and is this tied to the simulation tick?
- Do creature and scenery animations freeze during a pause?
- Do doors, containers, items on the ground and spell visuals turn grey or keep their colours?
- Is the change to grey instant or gradual, and can the player turn it off?
- Do haste and slow change the speed of an animation?

## Omitted sections

- **Terminology**: the facts collected so far do not cover it.
- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
- **State transitions**: the facts collected so far do not cover it.
- **Mathematical formulas**: the facts collected so far do not cover it.
- **Evaluation order**: the facts collected so far do not cover it.
- **Timing behaviour**: the facts collected so far do not cover it.
- **Boundary conditions**: the facts collected so far do not cover it.
- **Special cases**: the facts collected so far do not cover it.
- **Known quirks**: the facts collected so far do not cover it.
- **Synthetic examples**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
