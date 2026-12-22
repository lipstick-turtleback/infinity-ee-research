# Multiclassing

## Metadata

- Specification ID: SPEC-CHARACTERS-MULTICLASSING
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-MULTIXP

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how a multiclass character's experience becomes class levels and one overall level.

## Functional rules

All rules here are known only from GemRB. None is confirmed for BG2:EE.

1. The character has a single pool of experience, whatever the number of classes. [EV-GJS-MULTIXP]
2. The pool is divided equally among the classes. Each class's level follows from its own part. [EV-GJS-MULTIXP]
3. The level of the character as a whole is the average of the class levels, with a half rounded up. [EV-GJS-MULTIXP]

## Mathematical formulas

With `c` classes [EV-GJS-MULTIXP]:

- experience per class = pool / c
- overall level = floor(sum of class levels / c + 0.5)

## Decision tables

| Class levels | Average | Overall level |
| --- | --- | --- |
| 9 and 9 | 9 | 9 |
| 9 and 10 | 9.5 | 10 |
| 9 and 12 | 10.5 | 11 |
| 8, 8 and 9 | About 8.33 | 8 |
| 8, 9 and 9 | About 8.67 | 9 |

Evidence: [EV-GJS-MULTIXP]

## Synthetic examples

- A character with two classes has 500,000 experience, so each class counts 250,000 when its level is worked out. [EV-GJS-MULTIXP]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-MULTIXP | E2 | A multiclass character has one pool of experience, divided equally among its classes to find each level. The level used for the character as a whole is the average, rounded half up. |

## Unresolved questions

- How is a pool that does not divide evenly rounded?
- Which rules use the overall level, and which use the level of one class?
- How are hit points, saving throws and the to-hit value combined from several classes?
- Which class and race combinations are allowed?
- How do weapon and armour restrictions combine?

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
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
