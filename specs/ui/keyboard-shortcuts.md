# Keyboard shortcuts

## Metadata

- Specification ID: SPEC-UI-KEYBOARD-SHORTCUTS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-KEYPAUSE, EV-GJS-KEYSCREENS, EV-GJS-KEYSCROLL, EV-GJS-KEYTAB, EV-GJS-SELECTKEYS

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers the keys known to act during play.

## Functional rules

All rules here are known only from GemRB.

1. A single press of these keys acts at once:

| Key | Result |
| --- | --- |
| Space | turns pause on or off [EV-GJS-KEYPAUSE] |
| = | selects the whole party [EV-GJS-SELECTKEYS] |
| 0 | selects the first half of the party [EV-GJS-SELECTKEYS] |
| - | selects the second half of the party [EV-GJS-SELECTKEYS] |
| 7 | selects the first pair [EV-GJS-SELECTKEYS] |
| 8 | selects the second pair [EV-GJS-SELECTKEYS] |
| 9 | selects the third pair [EV-GJS-SELECTKEYS] |

2. An arrow key scrolls the view while it is held, by a set amount in each frame. Of two opposite keys, the later press counts. [EV-GJS-KEYSCROLL]
3. While Tab is held, hit points stand above party members. In the Enhanced Editions the names of other visible creatures appear too. Letting go hides all of it. [EV-GJS-KEYTAB]
4. Letter keys open screens. The inventory, record, map, journal, mage book and priest scroll are among them. [EV-GJS-KEYSCREENS]
   - Caveat: the letter for each screen was not recorded.

## Synthetic examples

The key presses are made up. The left arrow is held, and then the right arrow is pressed as well. The view now scrolls right. [EV-GJS-KEYSCROLL]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-KEYPAUSE | E2 | Space turns pause on and off. |
| EV-GJS-KEYSCREENS | E2 | Letter keys open screens such as the inventory, record, map, journal, mage book and priest scroll. |
| EV-GJS-KEYSCROLL | E2 | Holding an arrow key scrolls the view by a set amount for each frame. When opposite keys are held, the one pressed last wins. |
| EV-GJS-KEYTAB | E2 | Holding Tab shows hit points above party members. In the Enhanced Editions it also shows the names of other visible creatures. Releasing Tab hides them. |
| EV-GJS-SELECTKEYS | E2 | In GemRB, the keys = , 0 and - select the whole party, its first half and its second half. The keys 7, 8 and 9 select the first, second and third pair. |

## Unresolved questions

- Which letter opens which screen in BG2:EE?
- Are the selection keys the same in BG2:EE?
- How is a party with an odd number of members split into halves?
- What do the pair keys do when the party is too small to have that pair?
- Which keys can the player change?
- Does pressing a screen's letter again close the screen?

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
- **Decision tables**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
