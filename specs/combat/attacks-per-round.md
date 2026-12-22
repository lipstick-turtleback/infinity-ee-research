# Attacks per round

## Metadata

- Specification ID: SPEC-COMBAT-ATTACKS-PER-ROUND
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-ROUND, EV-GJS-APRMIN, EV-GJS-HASTECAP, EV-GJS-MONKAPR, EV-IESDP-CLSWPBON, EV-IESDP-OP1, EV-IESDP-WSPATCK

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes what sets a creature's attack rate, and how that rate becomes attacks in a round.

## Functional rules

### Sources of the rate

1. Weapon rank and level can give extra attacks. The level steps are at 7 and 13. [EV-IESDP-WSPATCK]
2. A class-based table decides who receives these proficiency attacks. The same table sets the to-hit penalty for a weapon without proficiency: 2 for warriors, 5 for pure arcane casters, 3 for most others. [EV-IESDP-CLSWPBON]
3. In GemRB, an unarmed monk gains one attack per 3 monk levels, up to 6. Caveat: whether the unit is a whole or a half attack still needs checking. [EV-GJS-MONKAPR]

### Combining changes

4. In the Enhanced Editions, stacked attack-rate effects add their numbers of attacks. [EV-IESDP-OP1]
5. In GemRB, the haste bonus comes after every other change, and may take the rate above the usual limit of 5. [EV-GJS-HASTECAP]

### From rate to attacks

6. In GemRB, a half attack shows up as one more attack in every other round. [EV-GEMRB-ROUND]
7. In GemRB, the first attack waits for initiative, scaled to a 100-tick round. Later attacks are spaced by a 90-tick round divided by the attacks. The use of two lengths is part of [CON-005](../../research/contradictions/CON-005.md). [EV-GEMRB-ROUND]

## Boundary conditions

- In GemRB, a rate of exactly zero means the creature never attacks. [EV-GJS-APRMIN]
- In GemRB, any other rate gives at least one attack in every round. [EV-GJS-APRMIN]

## Synthetic examples

| Rate | Attacks over two rounds (GemRB) | Evidence |
| --- | --- | --- |
| 0 | 0 | [EV-GJS-APRMIN] |
| 0.5 | 2, because each round has at least one | [EV-GJS-APRMIN] |
| 1.5 | 1 + 2 = 3, in either order | [EV-GEMRB-ROUND] |
| 2 | 2 + 2 = 4 | [EV-GEMRB-ROUND] |
| 3.5 | 3 + 4 = 7, in either order | [EV-GEMRB-ROUND] |

In the Enhanced Editions, a rate of 1 with two effects of +1 and +0.5 becomes 2.5, before any
limit. [EV-IESDP-OP1]

A monk of level 9 has gained 9 / 3 = 3 steps in GemRB. The sixth step falls at level 18.
[EV-GJS-MONKAPR]

## Experiment scenarios

[COMBAT-APR-001](../../scenarios/combat/COMBAT-APR-001.json) tests how half attacks are
distributed. It has not been executed.

## Version differences

Original BG2 adds the encoded key values of stacked effects, not the numbers of attacks they
stand for. Only the Enhanced Editions have a mode that sets the final rate. [EV-IESDP-OP1]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-ROUND | E2 | Half attacks appear in alternate rounds. The first attack is delayed by initiative scaled to a 100-tick round; later ones are spaced by a 90-tick round divided by attacks. |
| EV-GJS-APRMIN | E2 | A creature with a nonzero attack rate always gets at least one attack each round. A creature with a rate of exactly zero never attacks. |
| EV-GJS-HASTECAP | E2 | The attack bonus from haste is applied after every other change to attacks per round and may exceed the usual limit of 5. |
| EV-GJS-MONKAPR | E2 | A monk fighting unarmed gains one attack for every 3 monk levels, up to 6. |
| EV-IESDP-CLSWPBON | E1 | The to-hit penalty for a weapon with no proficiency is 2 for warriors, 5 for pure arcane casters and 3 for most others. The same table decides who gets proficiency attacks. |
| EV-IESDP-OP1 | E1 | In the Enhanced Editions, stacked attack-rate effects add their numbers of attacks. In original BG2 they add encoded key values instead. A final-value mode exists only in the Enhanced Editions. |
| EV-IESDP-WSPATCK | E1 | Extra attacks depend on weapon rank and level, with steps at levels 7 and 13. |

## Unresolved questions

- Does the longer or the shorter round come first, and does a new fight reset the pattern?
- Are half attacks alternated or random in BG2:EE?
- How many attacks does each combination of weapon rank and level give?
- Does the usual limit of 5 apply in BG2:EE before haste?
- Is the monk limit of 6 a limit on gained attacks or on the total, and in which unit?
- Does a final-rate effect also override haste?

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
- **Special cases**: the facts collected so far do not cover it.
- **Known quirks**: the facts collected so far do not cover it.
- **Decision tables**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
