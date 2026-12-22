# Spellbook

## Metadata

- Specification ID: SPEC-UI-SPELLBOOK
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-CONTLISTWIN, EV-GJS-SEQCANCEL, EV-GJS-SEQWINDOW

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers the window for sequencers and contingencies, and the list of active contingencies. The facts do not cover how spells are memorized on this screen.

## Functional rules

All rules here are known only from GemRB.

### Setting up a sequencer or contingency

1. The window lists the spells that the caster has memorized, arranged by level. Spells that cannot be used in this way do not appear. [EV-GJS-SEQWINDOW]
2. Choosing a copy of a spell takes one off the number shown as available. [EV-GJS-SEQWINDOW]
3. If the player cancels, no memorized spell is lost. [EV-GJS-SEQCANCEL]

### Active contingencies

4. A button in the mage book lists the character's active contingencies. The player can remove them there. [EV-GJS-CONTLISTWIN]
5. In the Enhanced Editions the button is hidden while the character has no active contingency. [EV-GJS-CONTLISTWIN]

## Synthetic examples

The numbers are made up. A caster has two copies of an allowed spell memorized and chooses one. The window shows one copy left. The player cancels, and both copies are still memorized. [EV-GJS-SEQWINDOW, EV-GJS-SEQCANCEL]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-CONTLISTWIN | E2 | The mage book has a button that lists the character's active contingencies and lets the player remove them. In the Enhanced Editions it is hidden when there are none. |
| EV-GJS-SEQCANCEL | E2 | Cancelling that window keeps all spells memorized. |
| EV-GJS-SEQWINDOW | E2 | Setting up a sequencer or contingency opens a window that lists the caster's memorized spells by level. Spells not allowed for this use are left out. Each copy chosen lowers the number available. |

## Unresolved questions

- Which spells are allowed in a sequencer or a contingency?
- When the player confirms, are the chosen copies used up at once?
- Is the spell that opened the window kept as well when the player cancels?
- Does removing an active contingency give back the spells in it?
- How does the player memorize a spell or remove one on this screen?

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
