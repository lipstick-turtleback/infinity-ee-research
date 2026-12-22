# Inventory quirks

## Metadata

- Specification ID: SPEC-QUIRKS-INVENTORY-QUIRKS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-DRAGESC, EV-GJS-EQUIPTWICE, EV-GJS-INVFULL, EV-GJS-STACKSWAP, EV-GJS-USEFAIL, EV-IESDP-OP135BUG

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Collects inventory behaviour that is easy to get wrong by guessing. None of it has been tested in BG2:EE.

## Functional rules

Rules 1 to 6 are known only from GemRB.

1. Weight never prevents a character from picking up an item. Only a full backpack prevents an item from being placed there. [EV-GJS-INVFULL]
2. Dropping an item on a full stack does not fail and does not merge. The two change places. [EV-GJS-STACKSWAP]
3. Two worn copies of the same item both apply their effects. [EV-GJS-EQUIPTWICE]
4. Escape does not cancel a drag: it does nothing. Closing the inventory does end the drag. The item goes to the backpack, or to the ground if there is no room. [EV-GJS-DRAGESC]
5. A failed use can still cost a charge. This happens when the user turns out to be unable to use the item. [EV-GJS-USEFAIL]
6. No charge is spent when the user is held or must still wait after a recent spell. [EV-GJS-USEFAIL]
7. According to IESDP, a direct change from one unnatural form to another in the Enhanced Editions makes the game treat worn equipment as taken off. Its bonuses are lost. [EV-IESDP-OP135BUG]

## Decision tables

Is the charge spent when an item is not used successfully, in GemRB?

| Reason | Charge spent |
| --- | --- |
| User is unable to use the item | yes |
| User is held | no |
| User must wait after a recent spell | no |

[EV-GJS-USEFAIL]

## Synthetic examples

- A made-up character is far over any weight limit but has one free backpack slot. The item can still be picked up. [EV-GJS-INVFULL]
- A player drags a sword, presses Escape, and still has the sword on the pointer. The player then closes the inventory with a full backpack. The sword lands on the ground. [EV-GJS-DRAGESC]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-DRAGESC | E2 | Pressing Escape while dragging an item has no effect. If the player closes the inventory instead, the game puts the item into the backpack, or on the ground if there is no room. |
| EV-GJS-EQUIPTWICE | E2 | Two worn copies of the same item both apply their effects. |
| EV-GJS-INVFULL | E2 | When the backpack is full an item cannot be placed there. Weight never prevents picking up an item. |
| EV-GJS-STACKSWAP | E2 | Dropping an item on a full stack swaps the two instead of merging. |
| EV-GJS-USEFAIL | E2 | If the user turns out to be unable to use the item, the charge is still spent. If the user is held, or must wait after a recent spell, no charge is spent. |
| EV-IESDP-OP135BUG | E1 | In the Enhanced Editions, changing directly from one unnatural form to another makes the game treat worn equipment as taken off, so its bonuses are lost. |

## Unresolved questions

- Do rules 1 to 6 hold in BG2:EE?
- Which reasons count as being unable to use an item?
- After the form change in rule 7, when do the equipment bonuses return?
- Is the loss in rule 7 limited to certain releases of the Enhanced Editions?
- Does the full-stack swap also happen between two stacks of different kinds?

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
