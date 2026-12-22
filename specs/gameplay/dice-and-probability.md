# Dice and probability

## Metadata

- Specification ID: SPEC-GAMEPLAY-DICE-AND-PROBABILITY
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-ATTACK, EV-GEMRB-FXAPPLY, EV-GEMRB-LUCK, EV-GEMRB-MAGICRES, EV-GEMRB-SAVES, EV-GJS-RNGLUCKY, EV-IESDP-PROB

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how random rolls are read: the spread of results, the effect of luck, and what counts as success for attacks, saves, magic resistance and effect probability.

## Functional rules

Rules 1 to 7 are known only from GemRB. They are not confirmed BG2:EE behaviour.

1. A whole-number roll gives every value in its range the same chance. Both ends of the range can occur. [EV-GJS-RNGLUCKY]
2. Luck moves the result of each die, but never beyond the lowest or highest value that die can show. [EV-GEMRB-LUCK]
3. An attack roll of natural 1 misses and a roll in the critical range hits. If neither applies, a helpless target is hit. Any other target is hit only when the roll plus its armour class is greater than the to-hit value. [EV-GEMRB-ATTACK]
4. For attack rolls, only an unmodified 1 or 20 is an extreme result. Good luck therefore neither produces a critical hit nor rescues a natural 1. [EV-GEMRB-LUCK]
5. A saving throw succeeds when the roll, its modifiers and luck add up to at least the save value. A creature keeps its save rolls until they are used, and new ones are then made. Effects tested together therefore see the same roll. [EV-GEMRB-SAVES]
6. Magic resistance is tested with a number from 0 to 99 and works when that number is lower than the resistance value. The same number also settles the effect's probability. Effects that a creature casts on itself, and effects of equipped items, skip this test. [EV-GEMRB-MAGICRES]
7. An effect can fail because of its probability, a limit on the target's level, an immunity, magic resistance or a saving throw. Magic resistance is tested before the saving throw. [EV-GEMRB-FXAPPLY]
8. IESDP suggests that probability is rolled once for each kind of target and shared by the effects aimed at it, instead of once per effect. The source is tentative: it says only that this "appears to" be so. [EV-IESDP-PROB]

Four points are disputed. The rules above give only GemRB's answers to them:

- whether equalling the to-hit value is a hit (rule 3), see [CON-001](../../research/contradictions/CON-001.md);
- whether luck can cause critical results (rule 4), see [CON-002](../../research/contradictions/CON-002.md);
- whether an attack on a helpless target can miss (rule 3, where a natural 1 still misses), see [CON-014](../../research/contradictions/CON-014.md);
- whether luck affects saving throws (rule 5, where it does), see [CON-016](../../research/contradictions/CON-016.md).

## Mathematical formulas

- Chance of any one value on a uniform roll from low to high: 1 / (high - low + 1). [EV-GJS-RNGLUCKY]
- Chance that magic resistance works, for a value from 0 to 100: resistance / 100. [EV-GEMRB-MAGICRES, EV-GJS-RNGLUCKY]
- Ordinary attack in GemRB: hit when roll + armour class > to-hit value. [EV-GEMRB-ATTACK]
- Save in GemRB: success when roll + modifiers + luck >= save value. [EV-GEMRB-SAVES]

## Boundary conditions

- Resistance 0 never works, because no roll is below 0. Resistance 100 always works, because the highest roll is 99. [EV-GEMRB-MAGICRES]
- Equality favours the saver on a save but not the attacker on an attack. [EV-GEMRB-SAVES, EV-GEMRB-ATTACK]

## Decision tables

GemRB results for made-up inputs:

| Test | Inputs | Result | Evidence |
| --- | --- | --- | --- |
| Attack | roll 10, armour class 5, to-hit 15 | 15 is not above 15: miss | EV-GEMRB-ATTACK |
| Attack | roll 11, armour class 5, to-hit 15 | 16 is above 15: hit | EV-GEMRB-ATTACK |
| Attack | roll 1, helpless target | natural 1 decides first: miss | EV-GEMRB-ATTACK |
| Save | roll 11, modifier 2, luck 0, save value 13 | 13 reaches 13: success | EV-GEMRB-SAVES |
| Magic resistance | roll 29, resistance 30 | 29 is below 30: resisted | EV-GEMRB-MAGICRES |
| Magic resistance | roll 30, resistance 30 | 30 is not below 30: not resisted | EV-GEMRB-MAGICRES |

The first two attack rows assume that 10 and 11 lie outside the critical range and that the target is not helpless.

## Synthetic examples

A six-sided damage die shows 5 and luck is 3. The sum of 8 is beyond the die, so the result is 6. [EV-GEMRB-LUCK]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-ATTACK | E2 | A natural 1 misses, the critical range hits, helpless targets are hit unless a critical decides first, and otherwise roll plus AC must strictly exceed the to-hit value. |
| EV-GEMRB-FXAPPLY | E2 | An effect can be stopped by its probability, by a limit on the target's level, by an immunity, by magic resistance or by a saving throw. Magic resistance is checked before the saving throw. |
| EV-GEMRB-LUCK | E2 | Luck shifts each die but stays within its limits. On attack rolls only a natural 1 or 20 counts as the extreme, so positive luck cannot create a critical hit or remove a natural 1. |
| EV-GEMRB-MAGICRES | E2 | Magic resistance succeeds when a 0-99 roll is below the resistance value. It is the same roll that decides effect probability. Self-cast and equipped effects are not resisted. |
| EV-GEMRB-SAVES | E2 | A creature's save rolls persist until used and are then rerolled, so effects tested together share a roll. A save succeeds when roll plus modifiers plus luck reaches or exceeds the save value. |
| EV-GJS-RNGLUCKY | E2 | Whole-number rolls are uniform over their range, including both ends. |
| EV-IESDP-PROB | E1 | Effect probability appears to be rolled once for each kind of target, not once per effect. |

## Unresolved questions

- Does an attack hit when the total equals the to-hit value? See CON-001.
- Can luck change critical hits or misses in BG2:EE? See CON-002.
- Can an attack on a helpless target miss in BG2:EE? See CON-014.
- Does luck count towards saving throws in BG2:EE? See CON-016.
- How is the shared number compared with an effect's probability, and what happens at the exact limit?
- What range does a save roll have, and do natural extremes have a special meaning for saves?

## Omitted sections

- **Terminology**: the facts collected so far do not cover it.
- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
- **State transitions**: the facts collected so far do not cover it.
- **Evaluation order**: the facts collected so far do not cover it.
- **Timing behaviour**: the facts collected so far do not cover it.
- **Special cases**: the facts collected so far do not cover it.
- **Known quirks**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
