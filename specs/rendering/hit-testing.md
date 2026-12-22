# Hit testing

## Metadata

- Specification ID: SPEC-RENDERING-HIT-TESTING
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-CLICKPRIORITY, EV-GJS-DOORPRIORITY, EV-GJS-HITHIDDENDOOR, EV-GJS-HITSHAPE

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers which object is chosen when several lie under the pointer.

## Functional rules

All of these rules are known only from GemRB.

1. A region, door or container is hit when the point lies inside its outlined shape or its box. [EV-GJS-HITSHAPE]
2. A region that is switched off is ignored. [EV-GJS-HITSHAPE]
3. A creature under the pointer is chosen before anything else listed here. [EV-GJS-CLICKPRIORITY, EV-GJS-DOORPRIORITY]
4. A door is chosen before a container, an item pile or an exit. [EV-GJS-CLICKPRIORITY, EV-GJS-DOORPRIORITY]
5. A door that the player cannot see still blocks clicks on containers and exits under it. It does not block creatures, because they are chosen before doors. [EV-GJS-HITHIDDENDOOR]

## Decision tables

| Under the pointer | Result |
| --- | --- |
| Creature and visible door | Creature [EV-GJS-CLICKPRIORITY] |
| Creature and unseen door | Creature [EV-GJS-HITHIDDENDOOR] |
| Visible door and container | Door [EV-GJS-CLICKPRIORITY] |
| Visible door and exit | Door [EV-GJS-CLICKPRIORITY] |
| Visible door and item pile | Door [EV-GJS-DOORPRIORITY] |
| Unseen door and container | Container cannot be clicked [EV-GJS-HITHIDDENDOOR] |
| Unseen door and exit | Exit cannot be clicked [EV-GJS-HITHIDDENDOOR] |
| Container and exit, no door | Not stated |
| Region that is switched off, alone | Nothing [EV-GJS-HITSHAPE] |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-CLICKPRIORITY | E2 | A creature under the pointer is chosen before a door, and a door before a container or an exit. |
| EV-GJS-DOORPRIORITY | E2 | When a door and another object share a place under the pointer, creatures come first and doors come before exits and piles. |
| EV-GJS-HITHIDDENDOOR | E2 | A door the player cannot see still blocks clicks on containers and exits under it. Creatures are chosen before doors, so it does not block them. |
| EV-GJS-HITSHAPE | E2 | Regions, doors and containers are hit when the point lies in their outlined shape or box. Regions that are switched off are ignored. |

## Unresolved questions

- What shape is used to hit a creature: its picture, its ground circle or a box?
- Which creature is chosen when two overlap?
- When is the outlined shape used and when the box?
- Which is chosen when a container and an exit overlap?
- Does an unseen door also block clicks on an item pile? The facts name only containers and exits.
- Does BG2:EE also let an unseen door block clicks?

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
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
