# Damage calculation

## Metadata

- Specification ID: SPEC-COMBAT-DAMAGE-CALCULATION
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-DAMAGE, EV-GEMRB-STONESKIN, EV-GEMRB-TOHIT, EV-GEMRB-WEAPONDMG, EV-GJS-CRITMULT, EV-GJS-LARGEDICE, EV-GJS-MIRRORIMAGE, EV-GJS-STR18, EV-IESDP-ITMEXT, EV-IESDP-OP120, EV-IESDP-STYLBONU, EV-IESDP-WSPECIAL

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes what adds to weapon damage, and what can change or absorb it before it reaches hit points.

## Inputs

- The weapon ability's dice, damage bonus and damage type. It also carries a to-hit bonus and speed, which do not add damage. [EV-IESDP-ITMEXT]
- Proficiency rank, which gives to-hit and damage bonuses. [EV-IESDP-WSPECIAL]
- Weapon style, which can change damage. Styles ignore ranged weapons, and only two-weapon style counts for fists. [EV-IESDP-STYLBONU]
- Strength, including exceptional strength. [EV-GJS-STR18]
- Whether the attack is a backstab, a critical hit or both. [EV-GEMRB-WEAPONDMG]

The to-hit value is worked out separately. In GemRB it combines base THAC0 with weapon,
proficiency, ability, armour penalty, attack-style and situational bonuses. [EV-GEMRB-TOHIT]

## Functional rules

### Building the damage

1. In GemRB, a weapon may have separate dice and a separate bonus of its own for large targets. Every other damage bonus still applies. [EV-GJS-LARGEDICE]
2. In GemRB, backstab multiplies dice and weapon bonuses; strength damage joins next; a critical hit multiplies that total; third-edition sneak dice join last. [EV-GEMRB-WEAPONDMG] A critical hit comes on a natural 20 and doubles damage, unless the data for the weapon's type says otherwise. [EV-GJS-CRITMULT]
3. In GemRB, exceptional strength adds to the ordinary bonus for strength 18. It means nothing at any other score. [EV-GJS-STR18]
4. For a weapon with mixed damage types, the target's resistance decides the type. [EV-IESDP-ITMEXT]

### Before hit points are lost

5. Weapon immunity stops both the weapon damage and the on-hit effects. A hit stopped this way uses up no mirror image and no stoneskin. [EV-IESDP-OP120]
6. An area projectile gets a single immunity check, made on the creature it was aimed at. If that creature is immune, everyone in the area is spared; if not, everyone is affected, even those who are immune themselves. [EV-IESDP-OP120]
7. In GemRB, bonuses against a creature type and the difficulty setting act before stoneskin and resistance. [EV-GEMRB-DAMAGE]
8. In GemRB, a mirror image can take the hit in place of the creature. [EV-GEMRB-DAMAGE] The spell creates 2 images plus 1 per 3 caster levels, to a maximum of 8. [EV-GJS-MIRRORIMAGE]
9. In GemRB, a remaining stoneskin absorbs one whole physical hit of any size and loses one layer. Resistance is not consulted for that hit. [EV-GEMRB-STONESKIN]
10. In GemRB, damage that takes the target to a threshold below zero hit points, or past it, causes a special death. [EV-GEMRB-DAMAGE]

IESDP says helpless and time-stopped targets are always hit, so the attack always reaches the
damage stage. Whether it can still miss is open: see [CON-014](../../research/contradictions/CON-014.md).
[EV-IESDP-ITMEXT]

The proficiency table also lists speed improvements for ranks 4 and 5. IESDP says the engine
ignores them; this is disputed: see [CON-003](../../research/contradictions/CON-003.md).
[EV-IESDP-WSPECIAL]

## Mathematical formulas

GemRB: [EV-GEMRB-WEAPONDMG]

weapon damage = ((dice + weapon bonuses) x backstab + strength) x critical + sneak dice

A multiplier that does not apply is 1. The critical multiplier is normally 2. [EV-GJS-CRITMULT]

Mirror images: [EV-GJS-MIRRORIMAGE]

images = min(8, 2 + floor(caster level / 3))

Rounding down here is our reading of "one for each 3 caster levels".

## Decision tables

Reported strength damage. [EV-GJS-STR18]

| Strength | Total bonus | Part from exceptional strength |
| --- | --- | --- |
| 18 | +2 | 0 |
| 18/50 | +3 | 1 |
| 18/100 | +6 | 4 |
| 19 | +7 | Does not apply |
| 20 | +8 | Does not apply |

## Synthetic examples

- A weapon rolls 5 with a bonus of 2, and the wielder has strength 18/100. An ordinary hit gives 5 + 2 + 6 = 13. With a backstab multiplier of 2 it gives (5 + 2) x 2 + 6 = 20. If the hit is also critical, the ordinary hit gives 13 x 2 = 26 and the backstab 20 x 2 = 40. [EV-GEMRB-WEAPONDMG, EV-GJS-STR18, EV-GJS-CRITMULT]
- A creature with 3 stoneskins takes physical hits of 2, 40 and 9. All three are absorbed and no layers remain. [EV-GEMRB-STONESKIN]
- Mirror images by caster level: 6 gives 4, 12 gives 6, 18 gives 8, and 24 still gives 8. [EV-GJS-MIRRORIMAGE]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-DAMAGE | E2 | Bonuses against a creature type and the difficulty setting change damage before stoneskin and resistance do. Mirror images can take the hit instead. Damage at or beyond a threshold below zero hit points causes a special death. |
| EV-GEMRB-STONESKIN | E2 | A remaining stoneskin absorbs a whole physical hit and loses one layer, before resistance is considered. |
| EV-GEMRB-TOHIT | E2 | The effective to-hit value combines base THAC0, weapon, proficiency, ability, armor penalty, attack-style and situational bonuses. |
| EV-GEMRB-WEAPONDMG | E2 | Backstab multiplies dice and weapon bonuses. Strength damage is added after that, and a critical hit multiplies the total. Third-edition sneak dice are added last. |
| EV-GJS-CRITMULT | E2 | A weapon scores a critical hit on a natural 20 and doubles its damage, unless the data for its weapon type says otherwise. |
| EV-GJS-LARGEDICE | E2 | A weapon can define different dice and a different own bonus for large targets. All other damage bonuses still apply. |
| EV-GJS-MIRRORIMAGE | E2 | Mirror Image creates 2 images plus one for each 3 caster levels, up to 8. |
| EV-GJS-STR18 | E2 | Exceptional strength adds to the ordinary strength 18 bonus and has no meaning for other scores. Reported damage totals are +2 at 18, +3 at 18/50, +6 at 18/100, +7 at 19 and +8 at 20. |
| EV-IESDP-ITMEXT | E1 | Weapon abilities define to-hit bonus, dice, damage bonus, speed and damage type. Mixed damage types choose a type by the target's resistance. Helpless and time-stopped targets are always hit. |
| EV-IESDP-OP120 | E1 | Weapon immunity blocks weapon damage and on-hit effects. A blocked hit does not use up mirror images or stoneskins. For an area projectile the check is made once, against the creature aimed at, and its outcome counts for everyone in the area. |
| EV-IESDP-STYLBONU | E1 | Weapon styles modify damage, to-hit, AC, speed and critical range. Styles ignore ranged weapons, and all but two-weapon style ignore fists. |
| EV-IESDP-WSPECIAL | E1 | Weapon proficiency rank grants to-hit and damage bonuses. The table also lists speed improvements for ranks 4 and 5, but the engine ignores them. |

## Unresolved questions

- In what order are mirror images and stoneskin checked, and can one hit use up both?
- For mixed damage types, does the target's lower or higher resistance decide?
- Does a proficiency or style damage bonus count as a weapon bonus that backstab multiplies?
- By how much does each difficulty setting change damage?
- What is the threshold for the special death, and which creatures count as large?
- Which weapon types have their own critical multiplier in BG2:EE?

## Omitted sections

- **Terminology**: the facts collected so far do not cover it.
- **Observable behaviour**: the facts collected so far do not cover it.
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
