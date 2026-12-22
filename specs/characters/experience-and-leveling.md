# Experience and levelling

## Metadata

- Specification ID: SPEC-CHARACTERS-EXPERIENCE-AND-LEVELING
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-HLA, EV-GJS-LEARNXP, EV-GJS-MULTIXP, EV-GJS-THIEFXP, EV-GJS-XPCAP, EV-GJS-XPSHARE, EV-GJS-XPWIS

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how experience is earned, shared and limited, how multiclass characters turn it into levels, and when high-level abilities are gained.

## Terminology

- **Shared award**: experience given to the party as a whole.
- **Personal award**: experience given to one character.

## Functional rules

All rules here are known only from GemRB. None is confirmed for BG2:EE.

Earning experience:

1. A shared award is split into equal parts for the living members of the party, and each part is rounded down. A dead member gets no part. [EV-GJS-XPSHARE]
2. A personal award can be increased by a wisdom bonus. Difficulty and class can adjust it as well. [EV-GJS-XPWIS]
3. Picking a lock or disarming a trap earns experience that is divided among the party. The size of the award depends on the acting character's level. [EV-GJS-THIEFXP]
4. Learning a spell earns experience according to the level of the spell. A known spell cannot be learned a second time. [EV-GJS-LEARNXP]

Limits and levels:

5. Every class has a maximum amount of experience. In BG2:EE it is reported as 8,000,000 for all of them. [EV-GJS-XPCAP]
6. A multiclass character collects experience in a single pool. Each class receives an equal part of the pool, and that part decides the class's level. [EV-GJS-MULTIXP]
7. Where a rule needs one level for the whole multiclass character, it uses the average of the class levels. A half is rounded up. [EV-GJS-MULTIXP]
8. A character gains one high-level ability per class level, beginning at a level set by class. Multiclass characters begin earlier. [EV-GJS-HLA]

## Mathematical formulas

- share per member = floor(award / number of living members) [EV-GJS-XPSHARE]
- experience per class = pool / number of classes [EV-GJS-MULTIXP]
- overall level = floor(sum of class levels / number of classes + 0.5) [EV-GJS-MULTIXP]

## Decision tables

Reported first level for high-level abilities, single class only [EV-GJS-HLA]:

| Class | Level |
| --- | --- |
| Druid | 15 |
| Mage | 18 |
| Fighter | 20 |
| Cleric | 22 |
| Thief | 24 |

## Synthetic examples

- The party has six members and one is dead. An award of 2,003 is divided by 5. Each living member gets 400, because 400.6 is rounded down. The dead member gets nothing. [EV-GJS-XPSHARE]
- An award of 1,001 for three living members gives 333 each, 999 in all. The sheet does not say what happens to the other 2 points. [EV-GJS-XPSHARE]
- A character with three classes has 900,000 experience. Each class counts 300,000. [EV-GJS-MULTIXP]
- Class levels 10 and 11 average 10.5, so the overall level is 11. Class levels 7, 7 and 8 average about 7.33, so it is 7. [EV-GJS-MULTIXP]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-HLA | E2 | High-level abilities depend on class level, one for each level from a starting level. Reported starting levels are 20 for fighters, 18 for mages, 22 for clerics, 24 for thieves and 15 for druids; multiclass characters start earlier. |
| EV-GJS-LEARNXP | E2 | Learning a spell gives experience that depends on the spell's level. A spell already known cannot be learned again. |
| EV-GJS-MULTIXP | E2 | A multiclass character has one pool of experience, divided equally among its classes to find each level. The level used for the character as a whole is the average, rounded half up. |
| EV-GJS-THIEFXP | E2 | Picking locks and disarming traps give experience that is divided among the party. The amount depends on the character's level. |
| EV-GJS-XPCAP | E2 | Each class has an experience limit. It is reported as 8,000,000 for every class in BG2:EE. |
| EV-GJS-XPSHARE | E2 | A shared experience award is divided equally among living party members, rounding down. A total of 1,001 for three members gives 333 each. Dead members receive nothing. |
| EV-GJS-XPWIS | E2 | Personal experience can be raised by a wisdom bonus and by difficulty or class adjustments. |

## Unresolved questions

- What experience does each class need for each level?
- What size is the wisdom bonus, and in what order do wisdom, difficulty and class adjustments apply?
- Is thief experience divided with the same rounding and the same exclusion of dead members as other shared awards?
- Does the experience limit of a multiclass character apply to the whole pool or to each class's part?
- At which levels do multiclass characters, and classes missing from the table, start to gain high-level abilities?
- How much experience does each lock, trap and spell level give?

## Omitted sections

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
