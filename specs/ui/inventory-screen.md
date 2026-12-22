# Inventory screen

## Metadata

- Specification ID: SPEC-UI-INVENTORY-SCREEN
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-INVFULL, EV-GJS-PAUSESCREENS

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how the inventory screen affects the running game and what limits placing items in the backpack.

## Functional rules

All rules here are known only from GemRB.

1. The game pauses when the inventory screen opens. On closing, it returns to the state it had before: paused if it was paused, running if it was running. [EV-GJS-PAUSESCREENS]
2. The journal, record and spellbook screens behave in the same way. Shops also pause the game. [EV-GJS-PAUSESCREENS]
3. An item cannot be put into a backpack that is full. [EV-GJS-INVFULL]
4. The weight of an item never prevents it from being picked up. [EV-GJS-INVFULL]

## Decision tables

| Before opening | While open | After closing | Evidence |
| --- | --- | --- | --- |
| Running | paused | running | EV-GJS-PAUSESCREENS |
| Paused | paused | paused | EV-GJS-PAUSESCREENS |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-INVFULL | E2 | When the backpack is full an item cannot be placed there. Weight never prevents picking up an item. |
| EV-GJS-PAUSESCREENS | E2 | Opening the inventory, journal, record or spellbook screens pauses the game, and closing them restores the earlier state. Shops pause too. |

## Unresolved questions

- Can the inventory be opened during combat, and are there limits on what can be changed then?
- How is the player told that the backpack is full?
- What happens to an item still held by the pointer when the screen closes?
- What state applies when the player goes straight from one screen to another?
- How far apart may two characters be when passing items to each other?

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
