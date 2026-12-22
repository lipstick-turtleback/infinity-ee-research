# Weapon immunity

## Metadata

- Specification ID: SPEC-COMBAT-IMMUNITIES
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-WEAPIMM, EV-GEMRB-WEAPONDMG, EV-IESDP-OP120

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes protection from weapons: what decides whether a weapon is blocked, and what a blocked hit
does and does not do. Immunity to spells and to single effects is outside this page.

## Functional rules

1. A creature that is immune to a weapon takes no weapon damage from it and suffers none of its
   on-hit effects. [EV-IESDP-OP120]
2. A blocked hit costs the target nothing. Its mirror images and stoneskins stay as they were.
   [EV-IESDP-OP120]
3. An area projectile checks immunity once, against the creature it was aimed at. Everyone in the
   area gets that same answer. [EV-IESDP-OP120]
4. In GemRB, the protection is matched against either the weapon's enchantment or the item's
   properties. [EV-GEMRB-WEAPIMM]
5. In GemRB, weapon damage is made of dice and weapon bonuses, multiplied by a backstab, then
   strength damage, all multiplied by a critical hit, then third-edition sneak dice.
   [EV-GEMRB-WEAPONDMG] Rule 1 speaks of weapon damage as a whole and names no exception for any of
   these parts. [EV-IESDP-OP120]

## Decision tables

Area projectile, with one creature aimed at (the target) and one bystander in the area:

| Target immune | Bystander immune | Target | Bystander |
| --- | --- | --- | --- |
| Yes | Yes | Blocked | Blocked |
| Yes | No | Blocked | Blocked |
| No | Yes | Affected | Affected |
| No | No | Affected | Affected |

[EV-IESDP-OP120]

The bystander's own immunity never matters. In the second row a vulnerable bystander is spared. In
the third an immune bystander is hit.

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-WEAPIMM | E2 | Weapon immunity compares the weapon's enchantment or item properties with those protected against. |
| EV-GEMRB-WEAPONDMG | E2 | Backstab multiplies dice and weapon bonuses. Strength damage is added after that, and a critical hit multiplies the total. Third-edition sneak dice are added last. |
| EV-IESDP-OP120 | E1 | Weapon immunity blocks weapon damage and on-hit effects. A blocked hit does not use up mirror images or stoneskins. For an area projectile the check is made once, against the creature aimed at, and its outcome counts for everyone in the area. |

## Unresolved questions

- Is protection by enchantment limited to an exact level, or does it cover that level and all below?
- Which item properties can a protection name?
- Do third-edition sneak dice get through weapon immunity? No fact says so directly.
- Is the to-hit roll still made against an immune target, and what does the player see?
- What is checked when an area projectile is aimed at a spot and not at a creature?
- For ranged attacks, does the launcher or the ammunition count as the weapon?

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
- **Boundary conditions**: the facts collected so far do not cover it.
- **Special cases**: the facts collected so far do not cover it.
- **Known quirks**: the facts collected so far do not cover it.
- **Synthetic examples**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
