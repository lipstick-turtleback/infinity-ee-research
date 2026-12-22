# Alignment

## Metadata

- Specification ID: SPEC-CHARACTERS-ALIGNMENT
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-NEWALIGNREP, EV-GJS-SELALIGN

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers two uses of a character's alignment: script searches and the starting reputation. No other use is recorded yet.

## Functional rules

Both rules are known only from GemRB.

1. In GemRB, alignment has two halves. A script can search for creatures by one half alone, such as any evil creature, or by both together. [EV-GJS-SELALIGN]
2. In GemRB, the alignment of the main character sets the starting reputation. [EV-GJS-NEWALIGNREP]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-NEWALIGNREP | E2 | The alignment of the main character sets the starting reputation. |
| EV-GJS-SELALIGN | E2 | A search by alignment can ask for only one half, such as any evil creature, or for both halves together. |

## Unresolved questions

- Which starting reputation belongs to each alignment?
- Does the alignment of other party members affect reputation?
- Can alignment change during the game, and does reputation then change too?
- Which items, spells and classes depend on alignment?
- How do party members react when reputation does not suit their alignment?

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
