# Difficulty settings

## Metadata

- Specification ID: SPEC-GAMEPLAY-DIFFICULTY-SETTINGS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-DAMAGE, EV-GEMRB-DIFFICULTY, EV-IESDP-OP12

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification describes how the chosen difficulty changes damage, and where that change falls among other damage adjustments.

## Functional rules

1. In GemRB, the damage of hostile creatures is changed by the percentage for the chosen setting, as shown below. [EV-GEMRB-DIFFICULTY]
2. In GemRB, the Easy setting additionally carries a luck value of 6. The fact does not say who receives it. [EV-GEMRB-DIFFICULTY]
3. In GemRB, difficulty and bonuses against a creature type alter damage first. Stoneskin and resistance act on the altered amount. [EV-GEMRB-DAMAGE]
4. In GemRB, a mirror image may take the hit in place of the target. If hit points end at or beyond a certain threshold below zero, the creature dies a special death. Difficulty can influence this because it changes the damage. [EV-GEMRB-DAMAGE]
5. IESDP records that a damage effect has an option to skip the difficulty adjustment, and another to skip mirror images. The effect also sets the damage type, the way damage is calculated and whether a passed or a failed save halves it. IESDP states too how much extra damage leads to a special death. [EV-IESDP-OP12]

## Mathematical formulas

adjusted damage = damage * (100 + difficulty change) / 100

Rounding is not known. [EV-GEMRB-DIFFICULTY]

## Decision tables

GemRB values. The last column applies the formula to 20 damage from a hostile creature. [EV-GEMRB-DIFFICULTY]

| Setting | Change | 20 damage becomes |
| --- | --- | --- |
| Easy | -50% | 10 |
| Normal | -25% | 15 |
| Core | 0% | 20 |
| Hard | +50% | 30 |
| Insane | +100% | 40 |

## Experiment scenarios

[COMBAT-DIFFICULTY-001](../../scenarios/combat/COMBAT-DIFFICULTY-001.json) asks where difficulty stands relative to resistance. It has not been executed. The competing answers are: difficulty first, resistance first, or both percentages combined before rounding. GemRB follows the first. [EV-GEMRB-DAMAGE]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-DAMAGE | E2 | Bonuses against a creature type and the difficulty setting change damage before stoneskin and resistance do. Mirror images can take the hit instead. Damage at or beyond a threshold below zero hit points causes a special death. |
| EV-GEMRB-DIFFICULTY | E2 | Hostile creatures' damage changes by -50% on Easy, -25% on Normal, 0 on Core, +50% on Hard and +100% on Insane. The Easy setting also has a luck value of 6. |
| EV-IESDP-OP12 | E1 | Defines damage types, ways to calculate damage, options for half damage after a passed or a failed save, options that skip difficulty and mirror images, and how much extra damage causes a special death. |

## Unresolved questions

- Is difficulty applied before resistance in BG2:EE?
- How are fractions rounded, for example 5 damage on Normal?
- Who benefits from the luck value on Easy, and which rolls does it affect?
- Does the change cover all damage from hostile creatures, including spells and lasting effects?
- Does difficulty change anything other than damage and luck?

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
- **Synthetic examples**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
