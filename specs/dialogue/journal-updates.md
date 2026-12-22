# Journal updates

## Metadata

- Specification ID: SPEC-DIALOGUE-JOURNAL-UPDATES
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-DLGJOURNAL, EV-GJS-JRNDUP, EV-GJS-JRNGROUP, EV-GJS-JRNMOVE, EV-GJS-JRNMSG, EV-GJS-JRNSECTIONS, EV-GJS-JRNSTAMP

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how entries enter the journal, move between its sections, and are announced to the player.

## Functional rules

All rules here are known only from GemRB.

1. The BG2 journal has four separate sections: open quests, finished quests, general entries and the player's own notes. [EV-GJS-JRNSECTIONS]
2. Choosing a reply that has a journal entry adds the entry at once. The reply's actions run after that. [EV-GJS-DLGJOURNAL]
3. A new entry is stamped with the current game time and chapter. [EV-GJS-JRNSTAMP]
4. If the text already stands in the section to which it is being added, the journal stays as it was. [EV-GJS-JRNDUP]
5. If the text stands in a different section, that entry is moved. No second copy is made. Its time and chapter become those of the move. [EV-GJS-JRNMOVE]
6. A message tells the player about a new entry. A move produces no message. [EV-GJS-JRNMSG]
7. Quest entries can belong to a group. In GemRB, finishing one of them removes the others in its group. This is an extension made by GemRB, not evidence of the original game. [EV-GJS-JRNGROUP]

## Decision tables

Adding a text to a section:

| The text is already in | Entry | Time and chapter | Message | Evidence |
| --- | --- | --- | --- | --- |
| no section | created | current | yes | EV-GJS-JRNSTAMP, EV-GJS-JRNMSG |
| the same section | unchanged | unchanged | not known | EV-GJS-JRNDUP |
| another section | moved | updated | no | EV-GJS-JRNMOVE, EV-GJS-JRNMSG |

## Synthetic examples

A text enters the open quests in chapter 2. In chapter 3 the same text is added to the finished quests. The journal then holds it once, under finished quests, marked with chapter 3. No message appears for the second step. [EV-GJS-JRNSTAMP, EV-GJS-JRNMOVE, EV-GJS-JRNMSG]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-DLGJOURNAL | E2 | The journal entry of a reply is added when the reply is chosen, before its actions run. |
| EV-GJS-JRNDUP | E2 | Adding a text that is already in the same section changes nothing. |
| EV-GJS-JRNGROUP | E2 | In GemRB, finishing a quest entry that has a group removes the other entries of that group. |
| EV-GJS-JRNMOVE | E2 | Adding a known text to another section moves the existing entry and updates its time and chapter. |
| EV-GJS-JRNMSG | E2 | The player sees a message when a new entry is added, but not when an entry only moves. |
| EV-GJS-JRNSECTIONS | E2 | The BG2 journal keeps open quests, finished quests, general entries and the player's own notes apart. |
| EV-GJS-JRNSTAMP | E2 | Each entry records the game time and chapter in which it was added. |

## Unresolved questions

- Does BG2:EE remove related entries when a quest is finished?
- Is the player told anything when a text that already exists is added to the same section?
- Are two texts the same when their wording matches, or only when they come from the same source?
- Can an entry return from the finished quests to the open ones?
- Can a script remove an entry, and does the player notice?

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
