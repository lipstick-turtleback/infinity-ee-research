# Inventory state

## Metadata

- Specification ID: SPEC-INVENTORY-INVENTORY-STATE
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-INVFULL, EV-GJS-STACKSWAP

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers when an item can enter the backpack and what happens when it is dropped on a full stack.

## Functional rules

All rules here are known only from GemRB.

1. A full backpack accepts no further item. [EV-GJS-INVFULL]
2. Weight is never a reason to refuse picking up an item. [EV-GJS-INVFULL]
3. An item dropped on a stack that is already full changes places with it. No merging takes place. [EV-GJS-STACKSWAP]

## Decision tables

| Situation | Result | Evidence |
| --- | --- | --- |
| Backpack has room, carrier is overloaded | item can be picked up | EV-GJS-INVFULL |
| Backpack is full, carrier has weight to spare | item cannot be placed in it | EV-GJS-INVFULL |
| Held item is dropped on a full stack | the two swap | EV-GJS-STACKSWAP |

## Synthetic examples

Suppose a stack holds at most 20 pieces. The player holds 5 more and drops them on a stack of 20. The 5 now lie in the slot and the player holds the 20. The limit of 20 is made up for this example. [EV-GJS-STACKSWAP]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-INVFULL | E2 | When the backpack is full an item cannot be placed there. Weight never prevents picking up an item. |
| EV-GJS-STACKSWAP | E2 | Dropping an item on a full stack swaps the two instead of merging. |

## Unresolved questions

- How many places does the backpack have?
- Can part of a stack merge into a full backpack when a matching stack still has room?
- What happens when the target stack has room for only part of the dropped amount?
- What does carrying too much weight do, if it does not prevent picking up?
- Where does an item go when a script or a conversation gives it to a character with a full backpack?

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
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
