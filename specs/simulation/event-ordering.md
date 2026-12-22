# Event ordering

## Metadata

- Specification ID: SPEC-SIMULATION-EVENT-ORDERING
- Status: HYPOTHESIS
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-TICKORDER

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes the order in which different kinds of work happen inside one game tick. The evidence covers GemRB only.

## Terminology

- **Tick**: one step of the simulation.
- **Stage**: a part of the tick that handles one kind of work.

## Functional rules

1. In GemRB, every tick has the four stages in the table below, always in that order. This is not confirmed for BG2:EE. [EV-GJS-TICKORDER]

## Evaluation order

| Stage | Work in GemRB | Evidence |
| --- | --- | --- |
| 1 | Effects are updated | [EV-GJS-TICKORDER] |
| 2 | Projectiles are updated | [EV-GJS-TICKORDER] |
| 3 | The clock advances | [EV-GJS-TICKORDER] |
| 4 | Scripts and actions run | [EV-GJS-TICKORDER] |

## Synthetic examples

These follow from the table. [EV-GJS-TICKORDER]

- An action launches a projectile in stage 4 of tick 100. Stage 2 of tick 100 has passed, so the projectile is first updated in tick 101.
- A projectile delivers something in stage 2 of tick 101. Scripts in stage 4 of tick 101 run after that delivery.
- Effects and projectiles in a tick are handled before the clock advances, while scripts in the same tick are handled after it.

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-TICKORDER | E2 | In each tick of GemRB, effects are updated first, then projectiles, then the clock advances, and then scripts and actions run. |

## Unresolved questions

- Does BG2:EE use this order? A test would need two events in one tick whose result depends on which comes first.
- When a projectile delivers an effect, does that effect act at once or wait for the next effect stage?
- Where do movement, area triggers, dialogue and player orders fit?
- In what order are several items in the same stage handled?
- Do all scripts run before all actions, or are they mixed?

## Omitted sections

- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
- **State transitions**: the facts collected so far do not cover it.
- **Mathematical formulas**: the facts collected so far do not cover it.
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
