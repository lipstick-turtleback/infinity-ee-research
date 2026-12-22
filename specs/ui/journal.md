# Journal

## Metadata

- Specification ID: SPEC-UI-JOURNAL
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-JRNMOVE, EV-GJS-JRNSECTIONS, EV-GJS-JRNSTAMP

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers the sections of the journal and what is stored with each entry. How entries are added and moved belongs to the journal updates specification.

## Functional rules

All rules here are known only from GemRB.

1. The BG2 journal separates its content into four sections, listed below. [EV-GJS-JRNSECTIONS]
2. An entry keeps the game time and the chapter at which it was added. [EV-GJS-JRNSTAMP]
3. If a text already in the journal is added to a different section, its entry moves there. The entry then shows the time and chapter of the move, not the original ones. [EV-GJS-JRNMOVE]

| Section | Holds |
| --- | --- |
| Open quests | quests not yet finished |
| Finished quests | quests that are complete |
| General | general entries |
| Own notes | what the player has written |

## Synthetic examples

An entry is added to the open quests in chapter 2. Read in chapter 4, it still shows chapter 2. [EV-GJS-JRNSTAMP] If its text is then added to the finished quests in chapter 4, the entry stands there and shows chapter 4. It is no longer among the open quests. [EV-GJS-JRNMOVE]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-JRNMOVE | E2 | Adding a known text to another section moves the existing entry and updates its time and chapter. |
| EV-GJS-JRNSECTIONS | E2 | The BG2 journal keeps open quests, finished quests, general entries and the player's own notes apart. |
| EV-GJS-JRNSTAMP | E2 | Each entry records the game time and chapter in which it was added. |

## Unresolved questions

- In what order are entries shown within a section?
- Are entries of earlier chapters shown together with those of the current one?
- In what form does the screen show an entry's time?
- Can the player edit or delete entries other than the player's own notes?
- Does the player's own note carry a time and chapter as well?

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
