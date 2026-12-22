# Sneak attack

## Metadata

- Specification ID: SPEC-COMBAT-SNEAK-ATTACK
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-SNEAK, EV-GEMRB-WEAPONDMG, EV-IESDP-SNEAKATT

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes the optional third-edition sneak attack rule: where the number of extra dice comes from
and where the extra damage enters the total.

## Preconditions

The optional third-edition sneak attack rule is switched on. [EV-IESDP-SNEAKATT]

## Functional rules

1. A table gives the sneak dice for each class and level. Its columns are numbered from 0.
   [EV-IESDP-SNEAKATT]
2. Which column belongs to which level is disputed. See
   [CON-008](../../research/contradictions/CON-008.md).
   - IESDP says the table is indexed by level and that its first column is number 0. It does not
     spell out how a level maps to a column. [EV-IESDP-SNEAKATT]
   - GemRB uses the column one below the character's level. [EV-GEMRB-SNEAK]
3. In GemRB, sneak dice join the damage last. A critical hit does not multiply them. [EV-GEMRB-WEAPONDMG]
4. In GemRB, the damage before sneak dice is built in this order: dice and weapon bonuses, the
   backstab multiplier, strength damage, the critical multiplier. [EV-GEMRB-WEAPONDMG]

## Mathematical formulas

In GemRB:

- weapon part = (dice + weapon bonuses) × backstab multiplier + strength damage
- total = weapon part × critical multiplier + sneak dice

[EV-GEMRB-WEAPONDMG]

## Decision tables

Suppose the number of dice goes up at the column numbered *c*.

| Way of reading the table | Level at which the dice go up |
| --- | --- |
| Column number equals level | *c* |
| Column number is level minus 1 (GemRB) | *c* + 1 |

[EV-IESDP-SNEAKATT, EV-GEMRB-SNEAK]

The first row is one possible reading of the IESDP description, not a statement from it. The two
readings always differ by exactly one level.

## Synthetic examples

The weapon dice show 5, the weapon bonus is 1, strength adds 2 and the sneak dice show 4. There is no
backstab multiplier. Assume that a critical hit doubles damage.

- Ordinary hit: 5 + 1 + 2 + 4 = 12.
- Critical hit: (5 + 1 + 2) × 2 + 4 = 20.

[EV-GEMRB-WEAPONDMG]

## Experiment scenarios

- [COMBAT-SNEAK-001](../../scenarios/combat/COMBAT-SNEAK-001.json): whether the dice increase at
  levels 4, 8 and 12 or at levels 5, 9 and 13. Not executed.

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-SNEAK | E2 | Sneak dice are read from the table one column below the character's level. |
| EV-GEMRB-WEAPONDMG | E2 | Backstab multiplies dice and weapon bonuses. Strength damage is added after that, and a critical hit multiplies the total. Third-edition sneak dice are added last. |
| EV-IESDP-SNEAKATT | E1 | With the optional third-edition sneak attack rule, sneak dice come from a table indexed by class and level. Its first column is numbered 0. |

## Unresolved questions

- At which levels do the dice increase in BG2:EE?
- What kind of die is rolled?
- When does an attack count as a sneak attack: position, being unseen, a helpless target?
- With the rule on, does the backstab multiplier still apply, or do sneak dice replace it?
- Can the same target suffer sneak attacks repeatedly, and are some creatures immune?
- Which level counts for a character with more than one class?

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
