# Dispel magic

## Metadata

- Specification ID: SPEC-MAGIC-DISPEL-MAGIC
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-DISPEL, EV-GJS-DISPELROLLEACH, EV-GJS-DISPELWEAPON, EV-IESDP-OP58, EV-IESDP-OP58BG2

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers the chance that a level-based dispel removes a magical effect. Sources disagree about whether a dispel can succeed against a much stronger caster.

## Terminology

- **Level gap**: the dispeller's level minus the level of the caster whose effect is tested.

## Functional rules

1. In the Enhanced Editions, the chance is 49% at equal levels. Each level the dispeller is above adds 5 points and each level below removes 10. [EV-IESDP-OP58]
2. In the Enhanced Editions, the chance never exceeds 99%. According to IESDP it has no lower limit, so a dispeller 5 or more levels below always fails. [EV-IESDP-OP58]
3. In original BG2, the chance is 50% at equal levels, with the same changes per level. Success and failure each keep a chance of at least 1%. [EV-IESDP-OP58BG2]
4. In GemRB, every effect that can be dispelled gets its own check, so one dispel may remove some effects and leave others. [EV-GEMRB-DISPEL, EV-GJS-DISPELROLLEACH]
5. In GemRB, the check is a percentile roll that succeeds when it is strictly below the chance. Two results ignore the chance: 1 fails and 100 succeeds. [EV-GEMRB-DISPEL]
6. In GemRB, a dispel can also remove a weapon that magic created. [EV-GJS-DISPELWEAPON]

Rules 2 and 5 conflict. Under rule 5 a roll of 100 succeeds at any level gap, but rule 2 allows no success at a gap of -5 or lower. This is open as [CON-012](../../research/contradictions/CON-012.md). [EV-IESDP-OP58, EV-GEMRB-DISPEL]

## Mathematical formulas

Let *up* be the levels the dispeller is above the effect's caster and *down* the levels below. At least one of them is 0.

- Enhanced Editions: chance = max(0, min(99, 49 + 5 × up - 10 × down)) [EV-IESDP-OP58]
- Original BG2: chance = max(1, min(99, 50 + 5 × up - 10 × down)) [EV-IESDP-OP58BG2]

The 0 in the first formula only means "always fails". It is not a separate rule in the source.

## Decision tables

| Level gap | Enhanced Editions [EV-IESDP-OP58] | Original BG2 [EV-IESDP-OP58BG2] |
| --- | --- | --- |
| +10 or more | 99% | 99% |
| +9 | 94% | 95% |
| +4 | 69% | 70% |
| +1 | 54% | 55% |
| 0 | 49% | 50% |
| -1 | 39% | 40% |
| -2 | 29% | 30% |
| -3 | 19% | 20% |
| -4 | 9% | 10% |
| -5 or less | 0% | 1% |

## Synthetic examples

A level 12 dispeller meets three effects in an Enhanced Edition, by the IESDP rule. [EV-IESDP-OP58]

| Effect's caster level | Level gap | Chance |
| --- | --- | --- |
| 9 | +3 | 64% |
| 14 | -2 | 29% |
| 17 | -5 | 0% |

## Experiment scenarios

[MAGIC-DISPEL-001](../../scenarios/magic/MAGIC-DISPEL-001.json) is designed to separate three answers: no minimum chance, a 1% minimum, and a single roll that covers every effect on the target. It has not been executed.

## Comparison with GemRB

The GemRB roll does not give exactly the stated percentage. With a chance of 49, the successful rolls are 2 to 48 and 100. That is 48 results in 100. With a chance of 0, only 100 succeeds, which is 1 in 100. [EV-GEMRB-DISPEL]

The evidence does not say which base chance GemRB uses, so these figures only show how its roll works.

## Version differences

The two games differ in the base chance, 49% or 50%, and in the lowest chance, none or 1%. The changes per level and the 99% ceiling are the same. [EV-IESDP-OP58, EV-IESDP-OP58BG2]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-DISPEL | E2 | Each effect that can be dispelled is tested separately with a percentile roll. Rolling 1 never works and rolling 100 never misses. Any other roll has to be lower than the chance. |
| EV-GJS-DISPELROLLEACH | E2 | A dispel makes its check separately for each effect that can be dispelled. |
| EV-GJS-DISPELWEAPON | E2 | A dispel can also remove a weapon created by magic. |
| EV-IESDP-OP58 | E1 | In the Enhanced Editions, level-based dispelling has a base chance of 49%, changed by +5% per level above and -10% per level below the effect's caster. The maximum is 99%. There is no minimum: at 5 or more levels below it always fails. |
| EV-IESDP-OP58BG2 | E1 | In original BG2, dispelling has a base chance of 50%, changed by +5% per level above and -10% per level below, with at least a 1% chance of success and of failure. |

## Unresolved questions

- Does BG2:EE allow a rare success at 5 or more levels below?
- Does BG2:EE roll for each effect, for each spell, or once for the target?
- If one spell created several effects, can only some of them be removed?
- Which effects can be dispelled, and which are exempt?
- Is a magically created weapon removed automatically or by the same level check?
- Which dispels ignore levels altogether?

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
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
