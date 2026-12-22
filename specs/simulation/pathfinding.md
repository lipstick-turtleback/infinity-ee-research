# Pathfinding

## Metadata

- Specification ID: SPEC-SIMULATION-PATHFINDING
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRBDOC-PATHFIND, EV-GJS-MOVEBLOCKEDGOAL, EV-GJS-MOVEDOOR, EV-GJS-MOVENOROUTE, EV-GJS-MOVESIZE

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes the results a route search must give: where a creature ends up, what blocks it, and what happens when there is no way through. It does not prescribe a search method. All evidence comes from GemRB.

## Functional rules

These rules describe GemRB and are not confirmed for BG2:EE.

1. If the creature could not stand on the chosen point, its goal becomes the nearest suitable point. [EV-GJS-MOVEBLOCKEDGOAL]
2. A route must suit the size of the creature. A gap that is wide enough for a small creature can be too narrow for a larger one. [EV-GJS-MOVESIZE]
3. A closed door blocks a route. The route becomes available when the door opens. [EV-GJS-MOVEDOOR]
4. If there is no route, the creature stays where it is and its order ends. [EV-GJS-MOVENOROUTE]

## Timing behaviour

Route searches in GemRB run apart from the main simulation. The creature may therefore start to walk a tick or more after the request. This is a design choice of GemRB, not evidence of original behaviour. [EV-GEMRBDOC-PATHFIND]

## Decision tables

| Chosen point | Route | Result in GemRB | Evidence |
| --- | --- | --- | --- |
| Can be stood on | Exists | The creature walks there | [EV-GJS-MOVEBLOCKEDGOAL, EV-GJS-MOVENOROUTE] |
| Cannot be stood on | Exists to the nearest suitable point | The creature walks to that point | [EV-GJS-MOVEBLOCKEDGOAL] |
| Either | None | No movement; the order ends | [EV-GJS-MOVENOROUTE] |

## Synthetic examples

- A room has one entrance, and its door is closed. A creature outside is ordered into the room. There is no route, so it does not move and the order ends. [EV-GJS-MOVEDOOR, EV-GJS-MOVENOROUTE]
- The door is opened and the order is given again. The door no longer blocks the route. [EV-GJS-MOVEDOOR]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRBDOC-PATHFIND | E2 | GemRB computes paths asynchronously, so movement can start a tick or more after the request. |
| EV-GJS-MOVEBLOCKEDGOAL | E2 | If the chosen point cannot be stood on, the creature goes to the nearest suitable point. |
| EV-GJS-MOVEDOOR | E2 | A closed door blocks a route until it opens. |
| EV-GJS-MOVENOROUTE | E2 | If no route exists, the creature does not move and the order ends. |
| EV-GJS-MOVESIZE | E2 | Larger creatures need wider gaps than small ones. |

## Unresolved questions

- What makes a point suitable, and is "nearest" measured in a straight line or along a route?
- If the nearest suitable point cannot be reached, is the next nearest tried?
- Does a creature that can open doors plan a route through a closed one?
- What happens if a door closes across a route that is already being walked?
- How wide a gap does each creature size need?
- Is the shortest route always chosen, and how are equal routes separated?

## Omitted sections

- **Terminology**: the facts collected so far do not cover it.
- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
- **State transitions**: the facts collected so far do not cover it.
- **Mathematical formulas**: the facts collected so far do not cover it.
- **Evaluation order**: the facts collected so far do not cover it.
- **Boundary conditions**: the facts collected so far do not cover it.
- **Special cases**: the facts collected so far do not cover it.
- **Known quirks**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
