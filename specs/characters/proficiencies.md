# Proficiencies

## Metadata

- Specification ID: SPEC-CHARACTERS-PROFICIENCIES
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-PROFPOINTS, EV-IESDP-CLSWPBON, EV-IESDP-WSPECIAL

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers weapon proficiency: how characters gain points, what a rank gives, and what it costs to use a weapon without any proficiency.

## Terminology

- **Rank**: how far a character's proficiency with a weapon has advanced. How points turn into ranks is not recorded.

## Functional rules

Rules 1 to 4 come from IESDP:

1. Using a weapon with no proficiency gives a to-hit penalty of 2 for warriors, 5 for pure arcane casters and 3 for most other classes. [EV-IESDP-CLSWPBON]
2. The game data with these penalties also settles which classes can gain attacks through proficiency. [EV-IESDP-CLSWPBON]
3. A character's rank with the weapon brings bonuses to hit and to damage. [EV-IESDP-WSPECIAL]
4. The game data also gives ranks 4 and 5 a weapon speed improvement. IESDP says the engine does not apply it. Whether high ranks improve speed is an open contradiction: [CON-003](../../research/contradictions/CON-003.md). [EV-IESDP-WSPECIAL]

Rules 5 and 6 are known only from GemRB and are not confirmed for BG2:EE:

5. The number of proficiency points at the start depends on class. [EV-GJS-PROFPOINTS]
6. After that, one point is gained at a regular interval of levels, also set by class. [EV-GJS-PROFPOINTS]

## Mathematical formulas

- proficiency points = starting points + number of completed level intervals [EV-GJS-PROFPOINTS]

## Decision tables

Points reported for GemRB [EV-GJS-PROFPOINTS]:

| Classes | Starting points | Levels per extra point |
| --- | --- | --- |
| Warriors | 4 | 3 |
| Clerics, thieves, bards, druids, monks, shamans | 2 | 4 |
| Mages, sorcerers | 1 | 6 |

## Synthetic examples

- After two completed intervals, a warrior has 4 + 2 = 6 points, a thief has 2 + 2 = 4 and a mage has 1 + 2 = 3. Those intervals span 6, 8 and 12 levels. [EV-GJS-PROFPOINTS]
- With a weapon they have no proficiency in, a pure arcane caster's to-hit value is 3 worse than a warrior's, because 5 - 2 = 3. This compares the penalties alone. [EV-IESDP-CLSWPBON]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-PROFPOINTS | E2 | Warriors start with 4 proficiency points and gain one every 3 levels. Clerics, thieves, bards, druids, monks and shamans start with 2 and gain one every 4. Mages and sorcerers start with 1 and gain one every 6. |
| EV-IESDP-CLSWPBON | E1 | The to-hit penalty for a weapon with no proficiency is 2 for warriors, 5 for pure arcane casters and 3 for most others. The same table decides who gets proficiency attacks. |
| EV-IESDP-WSPECIAL | E1 | Weapon proficiency rank grants to-hit and damage bonuses. The table also lists speed improvements for ranks 4 and 5, but the engine ignores them. |

## Unresolved questions

- What are the to-hit and damage bonuses at each rank?
- Does BG2:EE ignore the speed values for ranks 4 and 5? See CON-003.
- How many attacks does proficiency add, at which ranks and for which classes?
- Is an interval counted from level 1, so that a warrior's first extra point comes at level 4, or does it come at level 3?
- How many points does each rank cost, and what is the highest rank for each class and kit?
- Which intervals do multiclass and dual-class characters use?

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
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
