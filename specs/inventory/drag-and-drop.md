# Drag and drop

## Metadata

- Specification ID: SPEC-INVENTORY-DRAG-AND-DROP
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-DRAGCURSED, EV-GJS-DRAGESC, EV-GJS-DRAGFULL, EV-GJS-DRAGTARGETS, EV-GJS-DRAGUNKNOWN, EV-GJS-INVFULL

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers moving an item with the pointer: where it can be dropped, and what happens when it cannot.

## Functional rules

All rules here are known only from GemRB. They are not confirmed BG2:EE behaviour.

### Where an item may go

1. A dragged item can be dropped on a slot that fits it, on the ground, or into the first free backpack slot. [EV-GJS-DRAGTARGETS]
2. A full backpack accepts no further item. Weight never prevents picking an item up. [EV-GJS-INVFULL]
3. Moving an item within the backpack involves no check for weight or curse. [EV-GJS-DRAGCURSED]
4. A cursed weapon in hand cannot be taken off. [EV-GJS-DRAGCURSED]
5. An unidentified item cannot go into a quick item slot. [EV-GJS-DRAGUNKNOWN]

### When a drag does not finish

6. If there is no room, a message appears and the item stays on the pointer. [EV-GJS-DRAGFULL]
7. Escape does nothing during a drag. [EV-GJS-DRAGESC]
8. If the player closes the inventory during a drag, the item goes to the backpack. If there is no room, it goes to the ground. [EV-GJS-DRAGESC]

## Decision tables

What happens to an item on the pointer:

| Player does | Backpack has room | Result | Evidence |
| --- | --- | --- | --- |
| Drops it on the backpack | yes | placed | EV-GJS-DRAGTARGETS |
| Drops it on the backpack | no | message, stays on the pointer | EV-GJS-DRAGFULL, EV-GJS-INVFULL |
| Presses Escape | either | no change | EV-GJS-DRAGESC |
| Closes the inventory | yes | placed in the backpack | EV-GJS-DRAGESC |
| Closes the inventory | no | falls to the ground | EV-GJS-DRAGESC |

This leaves aside a drop on another item, which these facts do not cover.

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-DRAGCURSED | E2 | Items can be moved within the backpack without checks for weight or curse. A cursed weapon in hand cannot be taken off. |
| EV-GJS-DRAGESC | E2 | Pressing Escape while dragging an item has no effect. If the player closes the inventory instead, the game puts the item into the backpack, or on the ground if there is no room. |
| EV-GJS-DRAGFULL | E2 | If there is no room, a message is shown and the item stays on the pointer. |
| EV-GJS-DRAGTARGETS | E2 | A dragged item can be dropped on a fitting slot, on the ground or into the first free backpack slot. |
| EV-GJS-DRAGUNKNOWN | E2 | An unidentified item cannot be put into a quick item slot. |
| EV-GJS-INVFULL | E2 | When the backpack is full an item cannot be placed there. Weight never prevents picking up an item. |

## Unresolved questions

- What happens when an item is dropped on a slot that does not fit it?
- Does a curse hold worn items other than a weapon in hand?
- Can an item be dropped on another party member, and does that member's weight or room matter?
- What happens to a drag when the game leaves the inventory for another reason, such as an attack or a conversation?
- Does BG2:EE keep an unidentified item out of the quick item slots?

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
