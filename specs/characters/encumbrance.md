# Encumbrance

## Metadata

- Specification ID: SPEC-CHARACTERS-ENCUMBRANCE
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-MOVESPEED

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers the effect of carried weight on walking speed.

## Functional rules

Both rules are known only from GemRB. Neither is confirmed for BG2:EE.

1. A creature's walking speed starts from its movement rate or from its animation type. [EV-GJS-MOVESPEED]
2. Carried weight reduces that speed. [EV-GJS-MOVESPEED]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-MOVESPEED | E2 | Walking speed depends on the creature's movement rate or its animation type, and is lowered by carried weight. |

## Unresolved questions

- How much weight can a character carry, and how does strength change that amount?
- At what weight does slowing begin, and is the loss gradual or in steps?
- Is there a weight at which the character cannot move at all?
- When is speed taken from the movement rate, and when from the animation type?
- Do containers, gold and equipped items count toward carried weight?
- Does carried weight affect anything besides walking speed?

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
- **Synthetic examples**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
