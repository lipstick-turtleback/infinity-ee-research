# Critical hits

## Metadata

- Specification ID: SPEC-COMBAT-CRITICAL-HITS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-FORUM-LUCKCRIT, EV-GEMRB-DAMAGE, EV-GEMRB-LUCK, EV-GEMRB-WEAPONDMG, EV-GJS-CRITMULT, EV-GJS-LUCKCAP, EV-IESDP-OP178, EV-IESDP-OP301, EV-IESDP-STYLBONU

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes which rolls are critical hits, what can change that range, and what a critical hit multiplies.

## Functional rules

### The range

1. In GemRB, a natural 20 is a critical hit, unless the data for the weapon's type sets something else. [EV-GJS-CRITMULT] Effects can widen the critical hit range. [EV-IESDP-OP301]
2. Weapon styles can also change it. Styles have no effect on ranged weapons, and only two-weapon style affects fists. [EV-IESDP-STYLBONU]
3. When a roll is in both the critical hit range and the critical miss range, IESDP says the hit wins. This is disputed: see [CON-007](../../research/contradictions/CON-007.md). [EV-IESDP-OP301]

### Luck

Whether luck can cause critical results is tracked in
[CON-002](../../research/contradictions/CON-002.md). The facts available here all say it cannot.

4. Player tests with screenshots indicate that luck moves the effective attack roll within 1 to 20, but does not change which natural rolls are critical. [EV-FORUM-LUCKCRIT]
5. In GemRB, luck shifts each die without leaving the die's limits. On attack rolls only a natural 1 or 20 counts as the extreme, so good luck neither creates a critical hit nor removes a natural 1. [EV-GEMRB-LUCK]
6. In GemRB, luck raises an attack roll to 19 at most. Only a natural 20 is treated as a 20. [EV-GJS-LUCKCAP]

### Damage

7. In GemRB, a critical hit doubles damage, unless the data for the weapon's type sets another multiplier. [EV-GJS-CRITMULT] It multiplies the total of the backstabbed dice and weapon bonuses plus strength damage. Third-edition sneak dice are added later and are not multiplied. [EV-GEMRB-WEAPONDMG]
8. A damage bonus against a creature type is multiplied by a critical hit. [EV-IESDP-OP178]
9. Several such bonuses against the same type do not add up. The oldest match is used, and equipped effects come first. This is disputed: see [CON-006](../../research/contradictions/CON-006.md). The chosen bonus counts for all of the attacker's attacks, not only those made with the weapon that carries it. [EV-IESDP-OP178]
10. In GemRB, creature-type bonuses and the difficulty setting change damage before stoneskin and resistance. Mirror images can take the hit instead. Damage that reaches a threshold below zero hit points causes a special death. [EV-GEMRB-DAMAGE]

## Mathematical formulas

GemRB, without backstab or sneak dice: [EV-GEMRB-WEAPONDMG]

critical damage = (dice + weapon bonuses + strength damage) x critical multiplier

The critical multiplier is 2 unless the weapon type's data differs. [EV-GJS-CRITMULT]

## Synthetic examples

Dice 6, weapon bonus 1, strength damage 3, and GemRB's usual multiplier of 2. [EV-GJS-CRITMULT]

| Reading | Working | Damage |
| --- | --- | --- |
| Everything is multiplied (GemRB) [EV-GEMRB-WEAPONDMG] | (6 + 1 + 3) x 2 | 20 |
| Strength is added afterwards | (6 + 1) x 2 + 3 | 17 |
| Only dice are multiplied | 6 x 2 + 1 + 3 | 16 |

Luck +3 in GemRB: a natural 18 becomes 19, not 21, and is not made critical by luck. A natural
20 stays a 20. [EV-GEMRB-LUCK, EV-GJS-LUCKCAP]

## Experiment scenarios

[COMBAT-CRIT-001](../../scenarios/combat/COMBAT-CRIT-001.json) tests what a critical hit
multiplies. It has not been executed.

## Version differences

Up to version 2.3, only the latest range-widening effect applies. From version 2.5 such
effects stack. [EV-IESDP-OP301]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-FORUM-LUCKCRIT | E1 | Player tests with screenshots indicate that luck changes the effective attack roll within 1 to 20, but not which natural rolls count as critical hits or misses. |
| EV-GEMRB-DAMAGE | E2 | Bonuses against a creature type and the difficulty setting change damage before stoneskin and resistance do. Mirror images can take the hit instead. Damage at or beyond a threshold below zero hit points causes a special death. |
| EV-GEMRB-LUCK | E2 | Luck shifts each die but stays within its limits. On attack rolls only a natural 1 or 20 counts as the extreme, so positive luck cannot create a critical hit or remove a natural 1. |
| EV-GEMRB-WEAPONDMG | E2 | Backstab multiplies dice and weapon bonuses. Strength damage is added after that, and a critical hit multiplies the total. Third-edition sneak dice are added last. |
| EV-GJS-CRITMULT | E2 | A weapon scores a critical hit on a natural 20 and doubles its damage, unless the data for its weapon type says otherwise. |
| EV-GJS-LUCKCAP | E2 | Luck can raise a to-hit die to 19 at most: only a natural 20 is treated as a 20. |
| EV-IESDP-OP178 | E1 | Several to-hit or damage bonuses against the same creature type do not add up: the oldest match is used, with equipped effects first. The damage bonus is multiplied by critical hits. Both bonuses affect all of the attacker's attacks, not only those with the weapon that carries them. |
| EV-IESDP-OP301 | E1 | Effects can widen the critical hit and critical miss ranges. When the ranges overlap, the hit wins. Up to version 2.3 only the latest such effect applies; from version 2.5 they stack. |
| EV-IESDP-STYLBONU | E1 | Weapon styles modify damage, to-hit, AC, speed and critical range. Styles ignore ranged weapons, and all but two-weapon style ignore fists. |

## Unresolved questions

- Does BG2:EE also double damage, and does the doubling include strength damage?
- Which weapon types have a different critical range or multiplier?
- Does luck affect rolls inside a widened critical range?
- By how much does each weapon style widen the range, and does that add to effects?
- In GemRB, are creature-type bonuses multiplied by a critical hit, as IESDP says?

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
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
