# Collision

## Metadata

- Specification ID: SPEC-SIMULATION-COLLISION
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-MOVEBUMP, EV-GJS-MOVEBUMPNOT, EV-GJS-MOVECORPSE, EV-GJS-MOVESIZE

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes what happens when one creature stands in the way of another. All evidence comes from GemRB.

## Terminology

- **Mover**: the creature that is trying to walk.
- **Obstacle**: the creature in its way.

## Functional rules

Every rule here describes GemRB and is not confirmed for BG2:EE.

1. A dead creature is never an obstacle. [EV-GJS-MOVECORPSE]
2. The gap a mover needs depends on its size. A larger creature needs a wider gap than a small one. [EV-GJS-MOVESIZE]
3. A moving party member can push an obstacle aside if the obstacle is idle and friendly and there is no combat. [EV-GJS-MOVEBUMP]
4. A creature that was pushed later tries to go back to where it stood. [EV-GJS-MOVEBUMP]
5. An obstacle that is moving, or is not friendly, is not pushed. The mover then waits or finds another way. [EV-GJS-MOVEBUMPNOT]

## Decision tables

The mover is a party member.

| Obstacle | In combat | Result in GemRB | Evidence |
| --- | --- | --- | --- |
| Dead | Either | Does not block | [EV-GJS-MOVECORPSE] |
| Friendly and idle | No | Can be pushed; later tries to return | [EV-GJS-MOVEBUMP] |
| Friendly and moving | Either | Not pushed; mover waits or goes round | [EV-GJS-MOVEBUMPNOT] |
| Not friendly | Either | Not pushed; mover waits or goes round | [EV-GJS-MOVEBUMPNOT] |
| Friendly and idle | Yes | Pushing is described only outside combat; result not stated | [EV-GJS-MOVEBUMP] |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-MOVEBUMP | E2 | A moving party member can push an idle friendly creature aside outside combat. The pushed creature later tries to return to its place. |
| EV-GJS-MOVEBUMPNOT | E2 | Creatures that are moving, or are not friendly, are not pushed. The mover waits or finds another way. |
| EV-GJS-MOVECORPSE | E2 | Dead creatures never block movement. |
| EV-GJS-MOVESIZE | E2 | Larger creatures need wider gaps than small ones. |

## Unresolved questions

- What decides whether a blocked mover waits or finds another way, and how long does it wait?
- What happens during combat when the obstacle is friendly and idle?
- Can a creature outside the party push others?
- Which creatures count as friendly, and which activities count as idle?
- How far is a creature pushed, and what if there is no free space or its old place is taken?
- What gap does each creature size need?

## Omitted sections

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
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
