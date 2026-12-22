# Personal space

## Metadata

- Specification ID: SPEC-SIMULATION-PERSONAL-SPACE
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-MOVEBUMP, EV-GJS-SPACE

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes the circle of ground a creature occupies, how it affects distance, and when a creature gives up its place to another. All evidence comes from GemRB.

## Terminology

- **Personal circle**: the round area a creature occupies on the ground.
- **Edge distance**: the space left between two personal circles.

## Functional rules

These rules describe GemRB and are not confirmed for BG2:EE.

1. Attacks and scripts use the edge distance between two creatures, not the distance between their centres. [EV-GJS-SPACE]
2. Edge distance is never below zero. Creatures whose circles touch or overlap are at distance zero. [EV-GJS-SPACE]
3. Outside combat, a party member on the move can push aside a friendly creature that is idle. [EV-GJS-MOVEBUMP]
4. The pushed creature later tries to return to its place. [EV-GJS-MOVEBUMP]

## Mathematical formulas

Edge distance = max(0, centre distance − first radius − second radius). All values must be in the same unit. [EV-GJS-SPACE]

## Synthetic examples

The numbers are invented and share one unit. [EV-GJS-SPACE]

| Centre distance | First radius | Second radius | Edge distance |
| --- | --- | --- | --- |
| 10 | 2 | 3 | 5 |
| 10 | 2 | 6 | 2 |
| 5 | 2 | 3 | 0 |
| 4 | 2 | 3 | 0 |

The first two rows show that a larger creature can be reached from further away, measured from its centre.

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-MOVEBUMP | E2 | A moving party member can push an idle friendly creature aside outside combat. The pushed creature later tries to return to its place. |
| EV-GJS-SPACE | E2 | Distance between two creatures for attacks and scripts is measured between the edges of their circles, not their centres, and is never below zero. |

## Unresolved questions

- How large is the circle for each creature size?
- Is it a circle on the ground, on the screen, or both?
- Are spell range and area effects measured to the edge or to the centre?
- How is distance measured to a door, a container or a point on the ground?
- When does a pushed creature go back, and what if its place is taken?

## Omitted sections

- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
- **State transitions**: the facts collected so far do not cover it.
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
