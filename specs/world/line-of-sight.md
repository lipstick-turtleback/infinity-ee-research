# Line of sight

## Metadata

- Specification ID: SPEC-WORLD-LINE-OF-SIGHT
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-LOS, EV-GJS-PROJWALL

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification says what blocks the view between two points, and how that differs from what blocks movement or a projectile.

## Functional rules

All rules are known only from GemRB.

1. A wall blocks the line of sight. [EV-GJS-LOS]
2. A closed door blocks the line of sight unless it is a see-through door. [EV-GJS-LOS]
3. A closed see-through door still blocks movement. [EV-GJS-LOS]
4. Walls do not stop an ordinary projectile in flight. Only a projectile of a bouncing kind reacts to them. [EV-GJS-PROJWALL]

## Special cases

Rules 1 and 4 can meet. If a target steps behind a wall after an ordinary projectile was launched, the wall hides the target but does not stop the projectile. [EV-GJS-LOS, EV-GJS-PROJWALL]

## Decision tables

| Obstacle | Blocks sight | Blocks movement | Blocks an ordinary projectile |
| --- | --- | --- | --- |
| Wall | yes | not stated | no |
| Closed door, solid | yes | not stated | not stated |
| Closed door, see-through | no | yes | not stated |

Sight and movement come from [EV-GJS-LOS]; projectiles from [EV-GJS-PROJWALL].

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-LOS | E2 | A line of sight is blocked by walls and closed doors that are not see-through. A door you can see through blocks movement only. |
| EV-GJS-PROJWALL | E2 | Projectiles pass over walls unless they are of a kind that bounces. |

## Unresolved questions

- Which actions need a line of sight: attacks, spells, script checks, or all of them?
- Is the line tested only when an action starts, or also when it finishes?
- Do closed doors stop projectiles?
- Do creatures or scenery ever block the view?
- Between which points of two creatures is the line drawn?
- Does BG2:EE let ordinary projectiles pass over walls in the same way?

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
- **Known quirks**: the facts collected so far do not cover it.
- **Synthetic examples**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
