# Combat log

## Metadata

- Specification ID: SPEC-UI-COMBAT-LOG
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-JRNMSG

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers messages shown to the player. The only fact available concerns journal messages. Nothing is known here about messages for attacks, damage or spells.

## Functional rules

Both rules are known only from GemRB.

1. A message tells the player that a new journal entry was added. [EV-GJS-JRNMSG]
2. There is no message when an existing entry only moves within the journal. [EV-GJS-JRNMSG]

The fact does not say that this message appears in the combat log itself.

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-JRNMSG | E2 | The player sees a message when a new entry is added, but not when an entry only moves. |

## Unresolved questions

- Does the journal message appear in the combat log, elsewhere on the screen, or both?
- Which combat events produce a message, and what does each one show?
- Can the player choose which messages appear?
- How many earlier messages are kept, and are they stored in saved games?
- Are rolls and their modifiers shown?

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
