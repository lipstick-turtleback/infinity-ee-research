# Item identification

## Metadata

- Specification ID: SPEC-INVENTORY-ITEM-IDENTIFICATION
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-LOREID

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how lore decides whether an item is identified.

## Functional rules

Both rules are known only from GemRB.

1. An item that requires no lore, meaning a requirement of zero, always counts as identified. [EV-GJS-LOREID]
2. For any other item, a character whose lore is sufficient for the requirement identifies it. [EV-GJS-LOREID]

## Decision tables

| Item's lore requirement | Character's lore | Identified | Evidence |
| --- | --- | --- | --- |
| 0 | any | yes | EV-GJS-LOREID |
| above 0 | enough | yes | EV-GJS-LOREID |
| above 0 | not enough | not by lore | EV-GJS-LOREID |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-LOREID | E2 | An item with a lore requirement of zero is always identified. Otherwise a character with enough lore identifies it. |

## Unresolved questions

- Is lore equal to the requirement enough, or must it be higher?
- When is lore compared: on pick-up, on opening the item's description, or at another moment?
- Does one character's identification count for the whole party?
- What other ways of identifying an item exist, and what do they cost?
- What can a character not do with an unidentified item?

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
