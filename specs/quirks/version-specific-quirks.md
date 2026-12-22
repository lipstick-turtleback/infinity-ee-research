# Version-specific quirks

## Metadata

- Specification ID: SPEC-QUIRKS-VERSION-SPECIFIC-QUIRKS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-KEYTAB, EV-GJS-PAUSEGREY, EV-GJS-WATERHALF, EV-IESDP-OP1, EV-IESDP-OP126, EV-IESDP-OP293, EV-IESDP-OP301, EV-IESDP-OP58, EV-IESDP-OP58BG2

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Collects behaviour that differs between original BG2 and the Enhanced Editions, or between releases of the latter. Knowledge of one version is a poor guide to another in these cases.

## Functional rules

### Rules of play, from IESDP

1. Stacked attack-rate effects add their numbers of attacks in the Enhanced Editions. Original BG2 adds encoded key values instead. Only the Enhanced Editions have a mode that fixes the final value. [EV-IESDP-OP1]
2. Level-based dispelling in the Enhanced Editions has a base chance of 49%, not 50%. Each level above the effect's caster adds 5%, and each level below takes off 10%. The maximum is 99%. There is no minimum, so at 5 or more levels below it always fails. [EV-IESDP-OP58]
3. In original BG2 the base chance is 50%, with the same steps. Success and failure each keep at least a 1% chance. [EV-IESDP-OP58BG2] The minimum chance is open as [CON-012](../../research/contradictions/CON-012.md).
4. Effects can widen the ranges for critical hits and critical misses. Up to version 2.3, only the latest such effect applies. From version 2.5 they stack. [EV-IESDP-OP301]
5. If the two ranges overlap, the hit wins. [EV-IESDP-OP301] This is disputed: [CON-007](../../research/contradictions/CON-007.md).
6. Movement effects can add to the speed, set it, or change it by a percentage. The Enhanced Editions have two percentage forms: one does not stack, the other multiplies. [EV-IESDP-OP126]
7. In the Enhanced Editions, creatures off screen and out of combat run scripts at about a third or a quarter of the usual rate. They also seem to move at half speed. An effect can switch this off. [EV-IESDP-OP293] What neutral creatures do is open as [CON-017](../../research/contradictions/CON-017.md).

### Display, known only from GemRB

8. While an Enhanced Edition is paused, the scenery turns grey but creatures keep their colours. [EV-GJS-PAUSEGREY]
9. Holding Tab shows hit points above party members. In the Enhanced Editions it also shows the names of other visible creatures. Both vanish when Tab is released. [EV-GJS-KEYTAB]
10. Water on a shoreline tile is drawn half transparent, over or under the ground picture. In BG2:EE the ground picture has transparent holes where water shows. Original BG2 does the reverse. [EV-GJS-WATERHALF]
    - Caveat: the BG2:EE part comes from modders' descriptions of the data.

## Mathematical formulas

Here "difference" is the dispeller's level minus the level of the effect's caster. The step is 5 × difference if it is positive, and 10 × difference if it is negative.

- Enhanced Editions: chance in percent = min(99, 49 + step), and never succeeds if this is below 0 [EV-IESDP-OP58]
- Original BG2: chance in percent = max(1, min(99, 50 + step)) [EV-IESDP-OP58BG2]

## Decision tables

Chance to dispel, worked out from the formulas:

| Difference | Enhanced Editions | Original BG2 |
| --- | --- | --- |
| +10 | 99% | 99% |
| +2 | 59% | 60% |
| 0 | 49% | 50% |
| -4 | 9% | 10% |
| -5 | 0% | 1% |

[EV-IESDP-OP58, EV-IESDP-OP58BG2]

## Synthetic examples

The inputs are made up.

- One effect widens the critical hit range by 1 and a later one by 2. Up to version 2.3 the range is 2 wider. From version 2.5 it is 3 wider. [EV-IESDP-OP301]
- Two attack-rate effects of +1 and +0.5 add up to +1.5 attacks in the Enhanced Editions. The same need not hold in original BG2, where encoded values are added. [EV-IESDP-OP1]

## Version differences

| Topic | Original BG2 | Enhanced Editions | Evidence |
| --- | --- | --- | --- |
| Stacked attack rates | encoded values add | numbers of attacks add | EV-IESDP-OP1 |
| Base chance to dispel | 50% | 49% | EV-IESDP-OP58BG2, EV-IESDP-OP58 |
| Smallest chance to dispel | 1% | none | EV-IESDP-OP58BG2, EV-IESDP-OP58 |
| Holding Tab | party hit points | also names of others | EV-GJS-KEYTAB |
| Holes in the ground picture | reverse of BG2:EE | where water shows | EV-GJS-WATERHALF |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-KEYTAB | E2 | Holding Tab shows hit points above party members. In the Enhanced Editions it also shows the names of other visible creatures. Releasing Tab hides them. |
| EV-GJS-PAUSEGREY | E2 | In the Enhanced Editions the scenery turns grey while paused, but creatures keep their colours. |
| EV-GJS-WATERHALF | E2 | Water is drawn half transparent over or under the ground picture of a shoreline tile. In BG2:EE the ground picture has transparent holes where water shows, the reverse of original BG2. |
| EV-IESDP-OP1 | E1 | In the Enhanced Editions, stacked attack-rate effects add their numbers of attacks. In original BG2 they add encoded key values instead. A final-value mode exists only in the Enhanced Editions. |
| EV-IESDP-OP126 | E1 | Movement effects can add to the speed, set it, or change it by a percentage. The Enhanced Editions have two percentage forms: one does not stack, and the other multiplies, so two halvings leave a quarter. |
| EV-IESDP-OP293 | E1 | In the Enhanced Editions, creatures off screen and out of combat run their scripts at about a third or a quarter of the usual rate. They also seem to move at half speed. An effect can switch this off. |
| EV-IESDP-OP301 | E1 | Effects can widen the critical hit and critical miss ranges. When the ranges overlap, the hit wins. Up to version 2.3 only the latest such effect applies; from version 2.5 they stack. |
| EV-IESDP-OP58 | E1 | In the Enhanced Editions, level-based dispelling has a base chance of 49%, changed by +5% per level above and -10% per level below the effect's caster. The maximum is 99%. There is no minimum: at 5 or more levels below it always fails. |
| EV-IESDP-OP58BG2 | E1 | In original BG2, dispelling has a base chance of 50%, changed by +5% per level above and -10% per level below, with at least a 1% chance of success and of failure. |

## Unresolved questions

- Which attack rates come out differently when encoded values are added in original BG2?
- Does BG2:EE keep a minimum chance to dispel?
- What happens to critical ranges between versions 2.3 and 2.5, and in original BG2?
- Does a critical hit win over a critical miss in every release?
- What percentage form, if any, does original BG2 have for movement?
- Does original BG2 also slow down creatures off screen?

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
- **Implementation considerations**: the facts collected so far do not cover it.
