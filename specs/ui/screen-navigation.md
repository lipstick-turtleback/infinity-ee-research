# Screen navigation

## Metadata

- Specification ID: SPEC-UI-SCREEN-NAVIGATION
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-KEYSCREENS, EV-GJS-PAUSESCREENS

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how screens are opened and what they do to the running game.

## Functional rules

All rules here are known only from GemRB.

1. Letter keys open screens, among them the inventory, record, map, journal, mage book and priest scroll. [EV-GJS-KEYSCREENS]
   - Caveat: the letter for each screen was not recorded.
2. The game is paused while the inventory, journal, record or spellbook screen is open. A shop also pauses it. [EV-GJS-PAUSESCREENS]
3. Closing one of these four screens brings back the state from before it was opened. [EV-GJS-PAUSESCREENS]

## Decision tables

For the inventory, journal, record and spellbook screens [EV-GJS-PAUSESCREENS]:

| Before opening | While open | After closing |
| --- | --- | --- |
| Running | paused | running |
| Paused | paused | paused |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-KEYSCREENS | E2 | Letter keys open screens such as the inventory, record, map, journal, mage book and priest scroll. |
| EV-GJS-PAUSESCREENS | E2 | Opening the inventory, journal, record or spellbook screens pauses the game, and closing them restores the earlier state. Shops pause too. |

## Unresolved questions

- Does the map screen pause the game?
- Does closing a shop restore the earlier state in the same way?
- If the player goes straight from one screen to another, which state counts as the earlier one?
- Does BG2:EE pause for the same screens, also in a multiplayer game?
- When can screens not be opened, for example during a conversation?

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
