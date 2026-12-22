# Spell selection

## Metadata

- Specification ID: SPEC-MAGIC-SPELL-SELECTION
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-LEARN, EV-GJS-LEARNXP

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how a spell becomes available to choose by being learned from a scroll. The facts say nothing about how a player or a script chooses a spell to cast. All facts here come from GemRB. None has been checked in BG2:EE.

## Functional rules

The rules below describe GemRB.

1. A character cannot learn a spell that the character already knows. [EV-GJS-LEARNXP]
2. On the easier difficulty settings, learning from a scroll always succeeds. [EV-GJS-LEARN]
3. On other settings a d100 is rolled. Learning succeeds when the roll is no higher than a chance set by intelligence. [EV-GJS-LEARN]
4. A specialist's roll is raised by 15 for a spell of the specialist's own school and lowered by 15 for a spell of another school. A high roll is bad, so the own school is harder to learn. Caveat: this is the opposite of what one would expect and may be a mistake in GemRB. It needs a test in BG2:EE. [EV-GJS-LEARN]
5. Learning a spell gives experience. The amount depends on the level of the spell. [EV-GJS-LEARNXP]

## Mathematical formulas

Learning succeeds when:

d100 + school adjustment <= chance from intelligence

| Character and school | School adjustment |
| --- | --- |
| Not a specialist | 0 |
| Specialist, own school | +15 |
| Specialist, other school | -15 |

The caveat in rule 4 applies to both specialist rows. [EV-GJS-LEARN]

## Synthetic examples

The chance from intelligence is taken to be 50. This number is invented for the example. [EV-GJS-LEARN]

| Character and school | Highest d100 result that succeeds | Successful results out of 100 |
| --- | --- | --- |
| Not a specialist | 50 | 50 |
| Specialist, own school | 50 - 15 = 35 | 35 |
| Specialist, other school | 50 + 15 = 65 | 65 |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-LEARN | E2 | Learning a spell from a scroll can fail. A d100 roll must not exceed a chance set by intelligence. In GemRB, specialists add 15 to the roll for their own school and subtract 15 for others. On the easier difficulty settings learning always succeeds. |
| EV-GJS-LEARNXP | E2 | Learning a spell gives experience that depends on the spell's level. A spell already known cannot be learned again. |

## Unresolved questions

- In BG2:EE, does a specialist find the own school harder to learn, as in GemRB, or easier?
- What is the chance for each intelligence score?
- Does any d100 result always succeed or always fail, whatever the adjustment?
- Which difficulty settings count as easier?
- How much experience does each spell level give?
- Is the scroll used up when learning fails, or when the spell is already known?

## Omitted sections

- **Terminology**: the facts collected so far do not cover it.
- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
- **State transitions**: the facts collected so far do not cover it.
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
