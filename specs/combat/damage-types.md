# Damage types

## Metadata

- Specification ID: SPEC-COMBAT-DAMAGE-TYPES
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-DAMAGE, EV-GEMRB-RESIST, EV-GJS-MIXEDTYPE, EV-GJS-STUNDMG, EV-IESDP-ITMEXT, EV-IESDP-OP0, EV-IESDP-OP12

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Every hit carries a damage type. This page says what the type influences: which armour class
modifier counts, how a weapon with two types picks one, and how stunning damage differs from
ordinary damage.

## Functional rules

1. A damage effect states its type together with its way of calculating the amount. It can also
   carry options: half damage after a passed save, half damage after a failed save, ignoring the
   difficulty setting and ignoring mirror images. It also sets how much extra damage causes a
   special death.
   [EV-IESDP-OP12]
2. A weapon ability has its own damage type, next to its to-hit bonus, dice, damage bonus and
   speed. [EV-IESDP-ITMEXT] The same source says that helpless and time-stopped targets are always
   hit. For helpless targets this is disputed:
   [CON-014](../../research/contradictions/CON-014.md).
3. A weapon with two damage types uses only one of them against a given target. The target's
   resistances decide which. [EV-IESDP-ITMEXT] In GemRB it is the type the target resists less.
   [EV-GJS-MIXEDTYPE]
4. An armour class modifier covers either all attacks or one of four physical damage types. One
   modifier can be worth at most 20 points up or down. [EV-IESDP-OP0]
5. Setting a base armour class is a separate operation. It takes effect only when the new value is
   better than the old one. [EV-IESDP-OP0]

The next rules are known only from GemRB:

6. Bonuses against a creature type and the difficulty setting act on the damage first. Stoneskin
   and resistance come later. A mirror image may take the hit in place of the target.
   [EV-GEMRB-DAMAGE]
7. Resistance removes a percentage of the damage. The removed share is rounded toward zero. At 100%
   or more the hit may heal instead; a per-game setting controls this and is on for BG2:EE.
   [EV-GEMRB-RESIST]
8. Stunning damage does not kill. A target that would have died stays at 1 hit point and falls
   unconscious. More excess damage means a longer time unconscious, and later blows lengthen it.
   [EV-GJS-STUNDMG]
9. A special death follows when damage takes the target to or past a set distance below zero hit
   points. [EV-GEMRB-DAMAGE]

## Mathematical formulas

- removed = trunc(damage × resistance ÷ 100)
- damage taken = damage − removed

[EV-GEMRB-RESIST]

## Synthetic examples

A weapon can deal type A or type B. The hit is worth 14 points. The target resists 50% of A and 20%
of B.

| Type | Removed | Damage taken |
| --- | --- | --- |
| A | trunc(7.0) = 7 | 7 |
| B | trunc(2.8) = 2 | 12 |

In GemRB the weapon uses type B, so the target takes 12. [EV-GJS-MIXEDTYPE, EV-GEMRB-RESIST]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-DAMAGE | E2 | Bonuses against a creature type and the difficulty setting change damage before stoneskin and resistance do. Mirror images can take the hit instead. Damage at or beyond a threshold below zero hit points causes a special death. |
| EV-GEMRB-RESIST | E2 | The resisted share is computed as a percentage, rounded toward zero, and subtracted. At or above 100% resistance the damage may become healing, depending on a per-game setting that is on for BG2:EE. |
| EV-GJS-MIXEDTYPE | E2 | Weapons with two damage types use whichever of the two the target resists less. |
| EV-GJS-STUNDMG | E2 | Stunning damage that would kill leaves the target at 1 hit point and unconscious instead. The time unconscious grows with the amount of excess damage; further blows extend it. |
| EV-IESDP-ITMEXT | E1 | Weapon abilities define to-hit bonus, dice, damage bonus, speed and damage type. Mixed damage types choose a type by the target's resistance. Helpless and time-stopped targets are always hit. |
| EV-IESDP-OP0 | E1 | AC modifiers can target overall AC or one of four physical damage types. A separate mode sets base AC, but only if that improves it. Single modifiers are limited to 20 in either direction. |
| EV-IESDP-OP12 | E1 | Defines damage types, ways to calculate damage, options for half damage after a passed or a failed save, options that skip difficulty and mirror images, and how much extra damage causes a special death. |

## Unresolved questions

- The sources on this page do not name the damage types or list which resistance belongs to each.
- Which type does a two-type weapon use when both resistances are equal?
- For a two-type weapon, does the armour class check use the same type as the damage?
- With the option for half damage after a failed save, what does a passed save do?
- How long is a stunned target unconscious for each point of excess damage?
- What is the threshold for a special death?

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
