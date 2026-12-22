# Mouse interactions

## Metadata

- Specification ID: SPEC-UI-MOUSE-INTERACTIONS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-DOORPRIORITY

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers which object the pointer selects when several lie at the same place.

## Functional rules

This rule is known only from GemRB.

1. When a door shares its place under the pointer with something else, a creature takes priority over the door. The door takes priority over an exit or a pile. [EV-GJS-DOORPRIORITY]

## Decision tables

| Objects under the pointer | Selected | Evidence |
| --- | --- | --- |
| Creature and door | creature | EV-GJS-DOORPRIORITY |
| Door and exit | door | EV-GJS-DOORPRIORITY |
| Door and pile | door | EV-GJS-DOORPRIORITY |
| Creature, door and pile | creature | EV-GJS-DOORPRIORITY |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-DOORPRIORITY | E2 | When a door and another object share a place under the pointer, creatures come first and doors come before exits and piles. |

## Unresolved questions

- Which comes first when an exit and a pile overlap without a door?
- Where do locked containers, traps and other special places stand in this order?
- Which creature is chosen when several overlap?
- Does the order change while a spell or an attack is being aimed?
- Do dead or hidden creatures still take priority over a door?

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
