# Saving throws

## Metadata

- Specification ID: SPEC-COMBAT-SAVING-THROWS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-FORUM-LUCKDICE, EV-GEMRB-SAVEPIPE, EV-GEMRB-SAVES, EV-GJS-SAVESCHOOL, EV-IESDP-OP12, EV-IESDP-OP20, EV-IESDP-OP325

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes when a saving throw succeeds, which bonuses count, when effects share a roll, and what a
save does to damage.

## Terminology

- **Save value**: the number a creature must reach for one type of save.
- **Ordinary** and **immediate** bonus: two kinds of save bonus that differ in when they start to
  count.

## Functional rules

1. In GemRB, a save succeeds when the roll with its modifiers and luck is at least the save value.
   [EV-GEMRB-SAVES]
2. Whether luck belongs in that sum is disputed. See
   [CON-016](../../research/contradictions/CON-016.md). GemRB includes it. [EV-GEMRB-SAVES] A player report
   says luck does not affect saves. [EV-FORUM-LUCKDICE]
3. An immediate save bonus already helps against later effects of the spell that grants it. An
   ordinary bonus does not. [EV-IESDP-OP325]
4. In the Enhanced Editions, improved invisibility gives +4 to saves. The source credits normal
   invisibility with a melee attack bonus, not a save bonus. [EV-IESDP-OP20]
5. A damage effect can be set to deal half damage after a passed save. Another option gives half
   damage after a failed save. [EV-IESDP-OP12]

The next rules are known only from GemRB:

6. A creature's save rolls are kept until they are used, and then rolled again. Effects that are
   tested together therefore share a roll. [EV-GEMRB-SAVES]
7. If an effect allows more than one type of save, one success is enough. [EV-GEMRB-SAVEPIPE]
8. A specialist mage's spells give the target −2. A specialist gets +2 against spells of the
   specialist's own school. [EV-GEMRB-SAVEPIPE]
9. A save bonus can be tied to one spell school. It can add to the roll, replace it or scale it.
   [EV-GJS-SAVESCHOOL]
10. Halved damage is rounded down. [EV-GEMRB-SAVEPIPE]

## Mathematical formulas

- total = roll + modifiers, plus luck in GemRB
- the save succeeds when total ≥ save value
- damage after a save for half = floor(damage ÷ 2)

[EV-GEMRB-SAVES, EV-GEMRB-SAVEPIPE]

## Decision tables

Save value 11, roll 9:

| Modifiers | Luck | With luck in the sum | Without luck in the sum |
| --- | --- | --- | --- |
| 0 | 0 | 9, fails | 9, fails |
| +2 | 0 | 11, succeeds | 11, succeeds |
| +1 | +1 | 11, succeeds | 10, fails |
| +4 | 0 | 13, succeeds | 13, succeeds |

[EV-GEMRB-SAVES, EV-FORUM-LUCKDICE]

The third row separates the two claims about luck.

## Synthetic examples

- A spell deals 15 damage with a save for half. After a successful save the target takes
  floor(7.5) = 7. [EV-GEMRB-SAVEPIPE]
- An effect allows two save types with values 12 and 8. The totals are 10 and 9. The second save
  succeeds, so the creature is safe. [EV-GEMRB-SAVEPIPE, EV-GEMRB-SAVES]

## Experiment scenarios

Neither has been executed.

- [COMBAT-SAVE-001](../../scenarios/combat/COMBAT-SAVE-001.json): how the roll is compared with the
  save value, and whether luck counts.
- [COMBAT-SAVE-002](../../scenarios/combat/COMBAT-SAVE-002.json): whether effects of one spell share a
  roll.

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-FORUM-LUCKDICE | E1 | Luck applies to each die separately and is limited to the die's range. It raises physical damage dealt and lowers spell damage taken, but does not affect saves or physical damage taken. |
| EV-GEMRB-SAVEPIPE | E2 | If an effect allows several save types, any success is enough. Specialist mages impose -2 and receive +2 for their own school. Save-for-half halves damage, rounding down. |
| EV-GEMRB-SAVES | E2 | A creature's save rolls persist until used and are then rerolled, so effects tested together share a roll. A save succeeds when roll plus modifiers plus luck reaches or exceeds the save value. |
| EV-GJS-SAVESCHOOL | E2 | Save bonuses can apply to one spell school only, by adding, setting or scaling the roll. |
| EV-IESDP-OP12 | E1 | Defines damage types, ways to calculate damage, options for half damage after a passed or a failed save, options that skip difficulty and mirror images, and how much extra damage causes a special death. |
| EV-IESDP-OP20 | E1 | Normal invisibility gives +4 to melee attacks. An unseen non-ranged attacker with a backstab multiplier of at least 2 ignores the target's dexterity AC. Improved invisibility gives +4 to saves in the Enhanced Editions. |
| EV-IESDP-OP325 | E1 | Save bonuses can be ordinary or immediate. An immediate bonus counts for later effects of the same spell; an ordinary one does not. |

## Unresolved questions

- Does a total equal to the save value succeed in BG2:EE?
- Does luck count?
- Do effects of one spell share a roll, and does each save type have its own?
- Are there rolls that always succeed or always fail?
- With the option for half damage after a failed save, what does a passed save do?
- Do several save bonuses from different sources add up?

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
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
