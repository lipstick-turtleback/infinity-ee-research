# Actor update order

## Metadata

- Specification ID: SPEC-SIMULATION-ACTOR-UPDATE-ORDER
- Status: HYPOTHESIS
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-TICKORDER

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes which stage of a game tick handles a creature's effects and which stage handles its scripts and actions. The only evidence is the tick order of one engine, GemRB. The order between one creature and another is not known.

## Functional rules

The rules below are known only from GemRB. They are not confirmed for BG2:EE.

1. In GemRB, effects are brought up to date before any script or action runs in the same tick. [EV-GJS-TICKORDER]
2. In GemRB, projectiles are updated and the clock advances between those two stages. A script therefore runs after the clock has moved on for that tick. [EV-GJS-TICKORDER]

## Synthetic examples

These follow from the stage order alone. [EV-GJS-TICKORDER]

- An effect ends during the effect stage of tick 40. A script that runs in tick 40 runs after that change.
- An action in tick 40 adds an effect directly. The effect stage of tick 40 is already over, so the next effect stage is the one in tick 41.

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-TICKORDER | E2 | In each tick of GemRB, effects are updated first, then projectiles, then the clock advances, and then scripts and actions run. |

## Unresolved questions

- Within a stage, which creature is handled first, and does the order stay the same from tick to tick?
- Does one creature finish both its script and its action before the next creature starts, or do all scripts run before all actions?
- Do party members come before other creatures?
- Does every creature run its script in every tick?
- At what point in the tick are deaths, arrivals and removals applied?
- Does BG2:EE use the same stage order as GemRB?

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
- **Decision tables**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
