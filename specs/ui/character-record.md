# Character record

## Metadata

- Specification ID: SPEC-UI-CHARACTER-RECORD
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-BIOPAGE, EV-GJS-NAMESHORT

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers which form of a name each screen uses, and the biography page of the record screen. The facts say nothing about the other contents of the record.

## Functional rules

All rules here are known only from GemRB.

1. A character has a short name and a long name. Which one appears depends on the place, as listed below. [EV-GJS-NAMESHORT]
2. The record screen has a page for the biography. There the player can edit the text, clear it, or bring back the original. [EV-GJS-BIOPAGE]

| Place | Name shown |
| --- | --- |
| Record, inventory, spellbook and shop screens | short |
| Information page | long |
| Portrait hint | long |

All rows rest on [EV-GJS-NAMESHORT].

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-BIOPAGE | E2 | The record screen has a biography page. The player can edit the text, clear it or return to the original. |
| EV-GJS-NAMESHORT | E2 | The record, inventory, spellbook and shop screens show a character's short name. The information page and the portrait hint show the long name. |

## Unresolved questions

- Which values does the record screen show, and how is each worked out?
- Can the player edit the biography of every party member, or only of characters the player created?
- Is there a limit on the length of a biography?
- Does clearing the text still allow the original to be brought back later?
- Where do the short and long names of a player-made character come from?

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
- **Synthetic examples**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
