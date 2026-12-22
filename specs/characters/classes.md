# Classes

## Metadata

- Specification ID: SPEC-CHARACTERS-CLASSES
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-FISTS, EV-GJS-MONKAPR, EV-GJS-TURNUNDEAD, EV-IESDP-CLSWPBON

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification collects combat rules that depend on a character's class: attacking with an unfamiliar weapon, turning undead and fighting unarmed.

## Terminology

- **Level margin**: the turning level minus the level of the undead target, before any random value.
- **Turning result**: the level margin plus the random value.
- **Pure arcane caster**: the wording used by the source for the group with the largest penalty. The source record does not list its members.

## Functional rules

Rules 1 and 2 come from IESDP. Rules 3 to 7 are known only from GemRB and are not confirmed for BG2:EE.

1. A character using a weapon type without any proficiency in it takes a to-hit penalty set by class group: 2 for warriors, 5 for pure arcane casters and 3 for most others. [EV-IESDP-CLSWPBON]
2. The game data that holds this penalty also decides which classes can receive extra attacks from proficiency. [EV-IESDP-CLSWPBON]
3. In GemRB, turning undead adds a random value from 0 to 3 to the turning level. [EV-GJS-TURNUNDEAD]
4. In GemRB, the target is destroyed if that sum is at least 7 above its level. If the sum is only 3 to 6 above its level, the target flees. [EV-GJS-TURNUNDEAD]
5. In GemRB, an unarmed creature attacks with fists that have their own damage dice, reported as 1d2. [EV-GJS-FISTS]
6. In GemRB, monks have better fists. These start at 1d6 and improve with level. [EV-GJS-FISTS]
7. In GemRB, an unarmed monk gains one attack for every 3 monk levels, up to 6. Caveat: whether the unit is a whole or a half attack still needs checking. [EV-GJS-MONKAPR]

## Mathematical formulas

- turning result = turning level + random value from 0 to 3 - undead level [EV-GJS-TURNUNDEAD]

## Decision tables

Outcome of turning for each level margin [EV-GJS-TURNUNDEAD]:

| Level margin | Possible turning results | Random values that destroy | Random values that cause flight | Random values with no recorded effect |
| --- | --- | --- | --- | --- |
| 7 or more | 7 or more | 0 to 3 | None | None |
| 6 | 6 to 9 | 1 to 3 | 0 | None |
| 5 | 5 to 8 | 2 to 3 | 0 to 1 | None |
| 4 | 4 to 7 | 3 | 0 to 2 | None |
| 3 | 3 to 6 | None | 0 to 3 | None |
| 2 | 2 to 5 | None | 1 to 3 | 0 |
| 1 | 1 to 4 | None | 2 to 3 | 0 to 1 |
| 0 | 0 to 3 | None | 3 | 0 to 2 |
| Below 0 | 2 or less | None | None | 0 to 3 |

Penalty with no proficiency [EV-IESDP-CLSWPBON]:

| Class group | To-hit penalty |
| --- | --- |
| Warriors | 2 |
| Most others | 3 |
| Pure arcane casters | 5 |

## Synthetic examples

- Turning level 12 against level 7 undead gives a margin of 5. With a random value of 2 the result is 7, so the target is destroyed. With a random value of 1 the result is 6, so it flees. [EV-GJS-TURNUNDEAD]
- Turning level 12 against level 13 undead gives a margin of -1. The best possible result is 2, so the target is neither destroyed nor made to flee. [EV-GJS-TURNUNDEAD]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-FISTS | E2 | Unarmed creatures attack with fists that have their own dice, reported as 1d2. Monks use better fists that improve with level, starting at 1d6. |
| EV-GJS-MONKAPR | E2 | A monk fighting unarmed gains one attack for every 3 monk levels, up to 6. |
| EV-GJS-TURNUNDEAD | E2 | A random value from 0 to 3 is added to the turning level. Undead are destroyed if the result is at least 7 above their level, and flee if it is at least 3 above. |
| EV-IESDP-CLSWPBON | E1 | The to-hit penalty for a weapon with no proficiency is 2 for warriors, 5 for pure arcane casters and 3 for most others. The same table decides who gets proficiency attacks. |

## Unresolved questions

- Are the random values 0, 1, 2 and 3 equally likely, and is one value rolled for each target or for each attempt?
- How is the turning level worked out for each class that can turn undead?
- Do monks gain whole attacks or half attacks, and does "up to 6" limit the gain or the total?
- At which levels do monk fists improve, and to what dice?
- Which classes count as pure arcane casters, and which fall outside all three penalty groups?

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
