# Backstab

## Metadata

- Specification ID: SPEC-COMBAT-BACKSTAB
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-BACKSTAB, EV-GEMRB-WEAPONDMG, EV-GJS-ACUNSEEN, EV-GJS-BACKSTABMULT, EV-IESDP-BACKSTAB, EV-IESDP-OP20, EV-IESDP-OP292

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes when an attack counts as a backstab, and how a backstab changes damage.

## Preconditions

1. In GemRB, the attacker must be invisible, stand behind the target and hold a suitable weapon. An effect may waive one of these. [EV-GEMRB-BACKSTAB]
2. An effect can make a creature immune to backstab. [EV-IESDP-OP292] In GemRB, barbarians cannot be backstabbed. [EV-GJS-BACKSTABMULT]

## Functional rules

1. Class or kit, together with level, sets the backstab multiplier. [EV-IESDP-BACKSTAB]
2. In GemRB, a thief's multiplier starts at 2 and rises by 1 at levels 5, 9 and 13. [EV-GJS-BACKSTABMULT]
3. In GemRB, the multiplier applies to the dice and weapon bonuses. Strength damage is added afterwards, so it is not multiplied by the backstab. [EV-GEMRB-WEAPONDMG]
4. In GemRB, a critical hit then multiplies the whole sum, strength included. [EV-GEMRB-WEAPONDMG]
5. In GemRB, third-edition sneak dice are added last and are never multiplied. [EV-GEMRB-WEAPONDMG]
6. In GemRB, a protected target still takes damage, but at the normal amount. [EV-GEMRB-BACKSTAB]
7. An unseen, non-ranged attacker with a multiplier of at least 2 ignores the target's dexterity AC. [EV-IESDP-OP20] GemRB applies this to unseen melee attackers with a multiplier above 1, which is the same for whole multipliers. [EV-GJS-ACUNSEEN]
8. Normal invisibility gives +4 to melee attacks. Improved invisibility gives +4 to saves in the Enhanced Editions. [EV-IESDP-OP20]

## Mathematical formulas

GemRB, with third-edition sneak dice left out: [EV-GEMRB-WEAPONDMG]

damage = ((dice + weapon bonuses) x backstab multiplier + strength damage) x critical multiplier

## Decision tables

Thief multiplier in GemRB. [EV-GJS-BACKSTABMULT]

| Thief level | Multiplier |
| --- | --- |
| 1 to 4 | 2 |
| 5 to 8 | 3 |
| 9 to 12 | 4 |
| 13 and above | 5 |

## Synthetic examples

A level 5 thief rolls 4 on the dice, with a weapon bonus of 2 and strength damage of 3. The
multiplier is 3. A critical multiplier of 2 is assumed here, as the facts do not state it.

| Attack | GemRB | If strength were multiplied too |
| --- | --- | --- |
| Ordinary hit | 4 + 2 + 3 = 9 | 9 |
| Backstab | (4 + 2) x 3 + 3 = 21 | (4 + 2 + 3) x 3 = 27 |
| Backstab and critical | 21 x 2 = 42 | 27 x 2 = 54 |
| Backstab on a protected target | 9 | 9 |

[EV-GEMRB-WEAPONDMG, EV-GEMRB-BACKSTAB, EV-GJS-BACKSTABMULT]

## Experiment scenarios

[COMBAT-BACKSTAB-001](../../scenarios/combat/COMBAT-BACKSTAB-001.json) tests what backstab
multiplies and how it combines with a critical hit. It has not been executed.

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-BACKSTAB | E2 | Backstab needs invisibility, a position behind the target and a suitable weapon, unless an effect waives one of these. Protected targets take normal damage. |
| EV-GEMRB-WEAPONDMG | E2 | Backstab multiplies dice and weapon bonuses. Strength damage is added after that, and a critical hit multiplies the total. Third-edition sneak dice are added last. |
| EV-GJS-ACUNSEEN | E2 | A target loses its dexterity bonus to armor class against an unseen melee attacker whose backstab multiplier is above 1. |
| EV-GJS-BACKSTABMULT | E2 | The backstab multiplier for a thief is 2 from level 1, 3 from level 5, 4 from level 9 and 5 from level 13. Barbarians cannot be backstabbed. |
| EV-IESDP-BACKSTAB | E1 | The backstab multiplier depends on class or kit and on level. |
| EV-IESDP-OP20 | E1 | Normal invisibility gives +4 to melee attacks. An unseen non-ranged attacker with a backstab multiplier of at least 2 ignores the target's dexterity AC. Improved invisibility gives +4 to saves in the Enhanced Editions. |
| EV-IESDP-OP292 | E1 | An effect can make a creature immune to backstab. |

## Unresolved questions

- Does BG2:EE leave strength damage out of the multiplication?
- Can a backstab be a critical hit in BG2:EE, and what is the critical multiplier?
- How wide is the area that counts as behind the target?
- Which weapons are suitable?
- Does a missed backstab end invisibility?
- Which multipliers do kits and other classes have?

## Omitted sections

- **Terminology**: the facts collected so far do not cover it.
- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **State transitions**: the facts collected so far do not cover it.
- **Evaluation order**: the facts collected so far do not cover it.
- **Timing behaviour**: the facts collected so far do not cover it.
- **Boundary conditions**: the facts collected so far do not cover it.
- **Special cases**: the facts collected so far do not cover it.
- **Known quirks**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
