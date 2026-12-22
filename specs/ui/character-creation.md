# Character creation

## Metadata

- Specification ID: SPEC-UI-CHARACTER-CREATION
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-NEWABILITY, EV-GJS-NEWEXPORT, EV-GJS-NEWIMPORT, EV-GJS-NEWORDER, EV-GJS-NEWPOINTS, EV-GJS-NEWRACECLASS, EV-GJS-NEWSTORE

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers the steps of making a new character, the rolling of abilities, and import and export.

## Functional rules

All rules here are known only from GemRB.

### Steps

1. Creation has the eight steps listed below. The player can return to an earlier step at any time. [EV-GJS-NEWORDER]
2. The choice of race limits the classes on offer. The choice of class or kit limits the alignments on offer. [EV-GJS-NEWRACECLASS]
3. A character can be imported from a file instead. Creation then goes on from step 7. [EV-GJS-NEWIMPORT, EV-GJS-NEWORDER]
4. A finished character can be exported to a file. Its name, quick slots and biography go with it. [EV-GJS-NEWEXPORT]

| Step | Choice |
| --- | --- |
| 1 | sex and portrait |
| 2 | race |
| 3 | class and kit |
| 4 | alignment |
| 5 | ability scores |
| 6 | skills |
| 7 | looks |
| 8 | name |

### Ability scores

5. Each ability is the sum of three six-sided dice and the racial modifier. If the result breaks a limit set by race or class, that ability is rolled again. [EV-GJS-NEWABILITY]
6. If the abilities add up to less than 75, the whole set is rolled again. [EV-GJS-NEWABILITY]
7. After a roll the player can move points between abilities, one for one. No point may be left unspent when the step ends. [EV-GJS-NEWPOINTS]
8. One set of rolls can be stored and called back later. [EV-GJS-NEWSTORE]

## Mathematical formulas

- ability = 3d6 + racial modifier, accepted if lowest allowed ≤ ability ≤ highest allowed [EV-GJS-NEWABILITY]
- a set is accepted if the sum of its abilities is at least 75 [EV-GJS-NEWABILITY]

## Synthetic examples

The rolls, modifiers and limits are made up.

- Dice of 4, 5 and 6 with a racial modifier of 1 give 16. With a highest allowed value of 15, the ability is rolled again. [EV-GJS-NEWABILITY]
- A set of 12, 13, 11, 14, 10 and 14 totals 74 and is rolled again. With 15 in place of the last 14 it totals 75 and is kept. [EV-GJS-NEWABILITY]
- Lowering one ability from 12 to 10 frees 2 points. They can raise another from 14 to 16, if its limits allow. [EV-GJS-NEWPOINTS]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-NEWABILITY | E2 | Each ability is rolled with 3d6 plus the racial modifier. A result outside the limits for race and class is rolled again. The whole set is rolled again while its total is below 75. |
| EV-GJS-NEWEXPORT | E2 | A finished character can be exported to a file with its name, quick slots and biography. |
| EV-GJS-NEWIMPORT | E2 | A character can be imported from a file. Creation then continues near the end, at the seventh step. |
| EV-GJS-NEWORDER | E2 | Character creation has eight steps: (1) sex and portrait, (2) race, (3) class with its kit, (4) alignment, (5) ability scores, (6) skills, (7) looks, (8) name. The player can go back a step at any time. |
| EV-GJS-NEWPOINTS | E2 | After a roll the player can lower one ability to raise another, one point for one point. All points must be spent before going on. |
| EV-GJS-NEWRACECLASS | E2 | The race limits which classes can be chosen, and the class or kit limits which alignments can be chosen. |
| EV-GJS-NEWSTORE | E2 | The player can store one set of rolls and call it back. |

## Unresolved questions

- What are the ability limits for each race and class?
- Do those limits also apply when the player moves points?
- How is exceptional strength rolled, stored and called back?
- When the player goes back a step, which later choices are kept?
- Does calling back a stored set also bring back points moved after the roll?
- Does BG2:EE use the same lowest total of 75?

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
