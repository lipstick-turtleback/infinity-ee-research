# Movement

## Metadata

- Specification ID: SPEC-SIMULATION-MOVEMENT
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRBDOC-PATHFIND, EV-GJS-HASTEMOVE, EV-GJS-MOVEISO, EV-GJS-MOVEREORDER, EV-GJS-MOVERUN, EV-GJS-MOVESPEED, EV-GJS-PANICMOVE

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes how fast a creature walks, how distance is measured, and how move orders start, change and end. All evidence comes from GemRB.

## Functional rules

These rules describe GemRB and are not confirmed for BG2:EE.

### Speed

1. Walking speed is based on the creature's movement rate or on its animation type. Carried weight lowers it. [EV-GJS-MOVESPEED]
2. Every kind of haste doubles the movement rate. [EV-GJS-HASTEMOVE]
3. Slow halves the movement rate. It also halves attacks per round, which is outside this specification. [EV-GJS-HASTEMOVE]
4. In the BG2 games, running changes how the creature is animated. It does not make the creature faster. [EV-GJS-MOVERUN]

### Distance

5. Distance is measured along the ground, not as it appears on the screen. One foot covers 16 pixels sideways, but only 12 pixels up or down. [EV-GJS-MOVEISO]

### Orders

6. A new move order takes the place of the current one at once. [EV-GJS-MOVEREORDER]
7. If a creature is ordered to the spot where it already stands, its movement ends. [EV-GJS-MOVEREORDER]
8. A route is worked out separately from the rest of the game, so walking can begin one tick or more after the order. This is a design choice of GemRB, not evidence of original behaviour. [EV-GEMRBDOC-PATHFIND]

### Panic

9. A panicked creature abandons its actions. It then either runs from what scared it or wanders at random. [EV-GJS-PANICMOVE]
10. The choice between running away and wandering is made again every round. [EV-GJS-PANICMOVE]

## Mathematical formulas

- Hasted movement rate = 2 × normal movement rate. [EV-GJS-HASTEMOVE]
- Slowed movement rate = normal movement rate ÷ 2. [EV-GJS-HASTEMOVE]
- Feet along a purely sideways path = pixels ÷ 16. [EV-GJS-MOVEISO]
- Feet along a purely vertical path on the screen = pixels ÷ 12. [EV-GJS-MOVEISO]

## Synthetic examples

| Case | Result | Evidence |
| --- | --- | --- |
| Movement rate 8, hasted | 16 | [EV-GJS-HASTEMOVE] |
| Movement rate 8, slowed | 4 | [EV-GJS-HASTEMOVE] |
| 96 pixels sideways | 6 feet | [EV-GJS-MOVEISO] |
| 96 pixels straight up | 8 feet | [EV-GJS-MOVEISO] |

The rate of 8 is an invented value.

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRBDOC-PATHFIND | E2 | GemRB computes paths asynchronously, so movement can start a tick or more after the request. |
| EV-GJS-HASTEMOVE | E2 | All kinds of haste double movement rate. Slow halves movement rate and attacks per round. |
| EV-GJS-MOVEISO | E2 | Distances are measured on the ground, not the screen. One foot is 16 pixels across but 12 pixels up or down. |
| EV-GJS-MOVEREORDER | E2 | A new move order replaces the current one at once. Ordering a creature to where it already stands ends the movement. |
| EV-GJS-MOVERUN | E2 | Running in the BG2 games changes only the animation, not the speed. |
| EV-GJS-MOVESPEED | E2 | Walking speed depends on the creature's movement rate or its animation type, and is lowered by carried weight. |
| EV-GJS-PANICMOVE | E2 | A panicked creature drops its actions and either runs from the source or wanders at random. The choice is renewed every round. |

## Unresolved questions

- When does the movement rate set the speed, and when does the animation type?
- How much does each level of carried weight slow a creature, and is this applied before or after haste and slow?
- What happens when haste and slow are both active, and how is an odd rate halved?
- How far does a creature with a given movement rate travel in one tick?
- After a new order, does the creature stand still or keep walking while its new route is worked out?
- What are the odds of running away rather than wandering, and does a panicked creature move faster?

## Omitted sections

- **Terminology**: the facts collected so far do not cover it.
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
