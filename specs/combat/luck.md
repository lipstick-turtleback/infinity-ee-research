# Luck

## Metadata

- Specification ID: SPEC-COMBAT-LUCK
- Status: DOCUMENTED
- Confidence: medium
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-FORUM-LUCKCRIT, EV-FORUM-LUCKDICE, EV-GEMRB-LUCK, EV-GEMRB-SAVES, EV-GJS-LUCKCAP, EV-GJS-LUCKSOURCE, EV-IESDP-OP22, EV-IESDP-OP250

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes how luck changes dice, which rolls it reaches, and how it relates to critical hits and
misses.

## Functional rules

1. Luck shifts each die on its own, not the total. A shifted die never leaves the range of that die.
   [EV-IESDP-OP22, EV-GEMRB-LUCK, EV-FORUM-LUCKDICE]
   Caveat: some formulas on the IESDP page may come from reverse engineering, so only its general
   description is used.
2. Luck affects the attack roll, weapon damage dealt, non-weapon damage taken and attack initiative.
   [EV-IESDP-OP22]
3. A lucky creature deals more physical damage and takes less spell damage. The physical damage it
   takes does not change. [EV-FORUM-LUCKDICE]
4. Damage luck is a separate value. It works like luck and stacks with it, but reaches only the base
   damage of a weapon. [EV-IESDP-OP250]
5. Luck does not decide critical hits and misses, according to two sources. Player tests with
   screenshots found that it moves the effective attack roll within 1 to 20 but leaves the critical
   rolls to the natural die. [EV-FORUM-LUCKCRIT] In GemRB, positive luck can neither make a critical
   hit nor rescue a natural 1. [EV-GEMRB-LUCK] The question is still open:
   [CON-002](../../research/contradictions/CON-002.md).
6. In GemRB, luck raises an attack die to 19 at most. Only a natural 20 counts as 20.
   [EV-GJS-LUCKCAP]
7. Sources disagree about saving throws. See
   [CON-016](../../research/contradictions/CON-016.md). GemRB adds luck to the roll, which succeeds when it reaches
   the save value; a creature's save rolls are kept until used and then rolled again.
   [EV-GEMRB-SAVES] A player report says luck does not affect saves. [EV-FORUM-LUCKDICE]
8. In GemRB, fatigue and intoxication lower luck. [EV-GJS-LUCKSOURCE]

## Mathematical formulas

For a die with a given number of sides:

- damage dealt, each die = max(1, min(sides, roll + luck))
- spell damage taken, each die = max(1, min(sides, roll − target's luck))

[EV-IESDP-OP22, EV-FORUM-LUCKDICE]

## Synthetic examples

A creature with luck +1 deals weapon damage with three six-sided dice. The dice show 2, 5 and 6.

- Shifted dice: 3, 6, 6. The total rises from 13 to 15.
- The third die gains nothing, because 6 is its limit.

A creature with luck +1 is hit by a spell of three six-sided dice. The dice show 1, 4 and 6.

- Shifted dice: 1, 3, 5. The total falls from 11 to 9.

[EV-IESDP-OP22, EV-FORUM-LUCKDICE]

An attacker with luck +3 rolls a natural 18. The shifted value would be 21. The player tests allow an
effective roll of up to 20. GemRB stops at 19. Neither treats it as a critical hit.
[EV-FORUM-LUCKCRIT, EV-GJS-LUCKCAP, EV-GEMRB-LUCK]

## Experiment scenarios

- [COMBAT-LUCK-001](../../scenarios/combat/COMBAT-LUCK-001.json): whether luck changes critical hits
  and misses. Not executed.

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-FORUM-LUCKCRIT | E1 | Player tests with screenshots indicate that luck changes the effective attack roll within 1 to 20, but not which natural rolls count as critical hits or misses. |
| EV-FORUM-LUCKDICE | E1 | Luck applies to each die separately and is limited to the die's range. It raises physical damage dealt and lowers spell damage taken, but does not affect saves or physical damage taken. |
| EV-GEMRB-LUCK | E2 | Luck shifts each die but stays within its limits. On attack rolls only a natural 1 or 20 counts as the extreme, so positive luck cannot create a critical hit or remove a natural 1. |
| EV-GEMRB-SAVES | E2 | A creature's save rolls persist until used and are then rerolled, so effects tested together share a roll. A save succeeds when roll plus modifiers plus luck reaches or exceeds the save value. |
| EV-GJS-LUCKCAP | E2 | Luck can raise a to-hit die to 19 at most: only a natural 20 is treated as a 20. |
| EV-GJS-LUCKSOURCE | E2 | Fatigue and intoxication lower luck. |
| EV-IESDP-OP22 | E1 | Luck shifts individual die rolls but keeps them within the limits of the die. Affected rolls include the attack roll, weapon damage dealt, non-weapon damage taken and attack initiative, which is a six-sided roll minus 4. |
| EV-IESDP-OP250 | E1 | Damage luck acts like luck, stacks with it, and affects only base weapon damage. |

## Unresolved questions

- Does luck count towards saving throws in BG2:EE?
- Is an attack roll raised by luck limited to 19 or to 20?
- Can negative luck turn an ordinary attack roll into a critical miss?
- Does luck reach the dice of elemental damage carried by a weapon?
- How much luck does each step of fatigue or intoxication remove?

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
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
