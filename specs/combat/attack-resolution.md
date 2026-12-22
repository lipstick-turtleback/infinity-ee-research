# Attack resolution

## Metadata

- Specification ID: SPEC-COMBAT-ATTACK-RESOLUTION
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-FORUM-TOHITLOG, EV-GEMRB-ATTACK, EV-GEMRB-CRITMISS, EV-GJS-ATTACKNEEDS, EV-GJS-FISTS, EV-GJS-IMMOBILE, EV-GJS-REACH, EV-GJS-TIMESTOPHIT, EV-IESDP-ITMEXT, EV-IESDP-OP301

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes when an attack may be made, and how the roll decides between a hit and a miss.

## Preconditions

These rules come from GemRB only.

1. In GemRB, attacker and target must be in the same area, with a clear line of sight, and the attacker must be able to see the target. If not, the attacker first walks closer. [EV-GJS-ATTACKNEEDS]
2. In GemRB, a weapon reaches 1 foot beyond its listed range, but never beyond sight. The sizes of both creatures extend the distance. [EV-GJS-REACH]
3. In GemRB, doors and containers can be attacked from 10 feet farther away. [EV-GJS-REACH]
4. In GemRB, a creature that is stunned, held, frozen, petrified or time-stopped cannot move or act. [EV-GJS-IMMOBILE]

## Functional rules

### The weapon used

1. A weapon ability supplies the to-hit bonus, dice, damage bonus, speed and damage type. For a mixed damage type, the target's resistance selects the type. [EV-IESDP-ITMEXT]
2. In GemRB, an unarmed creature uses fists with their own dice, reported as 1d2. Monk fists are better: they start at 1d6 and improve with level. [EV-GJS-FISTS]

### Results that skip the comparison

3. In GemRB, a natural 1 misses and a roll in the critical range hits. [EV-GEMRB-ATTACK]
4. Effects can widen the critical hit range and the critical miss range. [EV-IESDP-OP301]
5. If one roll lies in both ranges, IESDP says the hit wins and GemRB lets the miss win: see [CON-007](../../research/contradictions/CON-007.md). [EV-IESDP-OP301, EV-GEMRB-CRITMISS]
6. Helpless and time-stopped targets are always hit. [EV-IESDP-ITMEXT] GemRB includes sleeping targets and those frozen by time stop. [EV-GJS-IMMOBILE, EV-GJS-TIMESTOPHIT]
7. GemRB lets a critical result settle the attack before rule 6 does, so a natural 1 still misses a helpless target. The IESDP fact names no such exception, so the sources disagree: see [CON-014](../../research/contradictions/CON-014.md). [EV-GEMRB-ATTACK, EV-IESDP-ITMEXT]

### The comparison

8. For any other roll, the roll plus the target's AC is compared with the attacker's to-hit value. The sources disagree about a tie: see [CON-001](../../research/contradictions/CON-001.md).
   - In GemRB, the sum must be greater than the to-hit value, so a tie misses. [EV-GEMRB-ATTACK]
   - One player's combat log fits a tie that hits. Base THAC0 minus target AC was 8; a total of 8 hit and a total of 7 missed. Caveat: this is two log lines, and the THAC0 parts were inferred. [EV-FORUM-TOHITLOG]
9. In the same log, situational bonuses appeared as additions to the roll. [EV-FORUM-TOHITLOG]

## Mathematical formulas

Let *needed* = to-hit value - target AC, and *total* = roll + situational bonuses.

- GemRB: hit when *total* > *needed*. [EV-GEMRB-ATTACK]
- Player log: hit when *total* >= *needed*. [EV-FORUM-TOHITLOG]

## Decision tables

First matching row applies. The order of the rows is GemRB's. [EV-GEMRB-ATTACK, EV-GEMRB-CRITMISS]

| Roll and target | GemRB | Other evidence |
| --- | --- | --- |
| In both critical ranges | Miss | Hit [EV-IESDP-OP301] |
| Natural 1, or in the critical miss range | Miss | Helpless targets are always hit, disputed in CON-014 [EV-IESDP-ITMEXT] |
| In the critical hit range | Hit | None |
| Any other roll, target helpless | Hit | Hit [EV-IESDP-ITMEXT] |
| Any other roll | Compare; a tie misses | Compare; a tie hits [EV-FORUM-TOHITLOG] |

## Synthetic examples

The numbers are made up. To-hit value 10 and target AC 2 give *needed* = 8. No critical or helpless rule applies.

| Total | Strict test (GemRB) | Player log |
| --- | --- | --- |
| 7 | Miss | Miss |
| 8 | Miss | Hit |
| 9 | Hit | Hit |

The two readings differ on one total only, which is one face of a d20, or 5 percentage points.
[EV-GEMRB-ATTACK, EV-FORUM-TOHITLOG]

Reach in GemRB, with a made-up weapon: a listed range of 4 feet reaches 4 + 1 = 5 feet, before creature sizes are
added. Against a door, 5 + 10 = 15 feet, if sight allows. [EV-GJS-REACH]

## Experiment scenarios

- [COMBAT-HELPLESS-001](../../scenarios/combat/COMBAT-HELPLESS-001.json) asks whether a natural 1 can miss a helpless target. It has not been executed. The competing answers are:
  - every attack on a helpless target hits, as IESDP says; [EV-IESDP-ITMEXT]
  - a natural 1 misses, as in GemRB; [EV-GEMRB-ATTACK]
  - helpless targets are only easier to hit, so other low rolls can miss too. No cited fact supports this one.

## Version differences

Up to version 2.3, only the latest effect that widens a critical range applies. From version
2.5 they stack. [EV-IESDP-OP301] In GemRB only one critical-miss modifier counts. [EV-GEMRB-CRITMISS]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-FORUM-TOHITLOG | E1 | A player's combat log showed a total of 8 hitting and a total of 7 missing where base THAC0 minus target AC was 8. This fits a "greater than or equal" test. Situational bonuses appeared as an addition to the roll. |
| EV-GEMRB-ATTACK | E2 | A natural 1 misses, the critical range hits, helpless targets are hit unless a critical decides first, and otherwise roll plus AC must strictly exceed the to-hit value. |
| EV-GEMRB-CRITMISS | E2 | When the critical hit and critical miss ranges overlap, the miss wins. Only one critical-miss modifier is considered. |
| EV-GJS-ATTACKNEEDS | E2 | An attack needs the attacker and target in the same area, a clear line of sight and a target the attacker can see. Otherwise the attacker walks closer first. |
| EV-GJS-FISTS | E2 | Unarmed creatures attack with fists that have their own dice, reported as 1d2. Monks use better fists that improve with level, starting at 1d6. |
| EV-GJS-IMMOBILE | E2 | Stunned, held, frozen, petrified and time-stopped creatures cannot move or act and are hit automatically. Sleeping creatures are also hit automatically. |
| EV-GJS-REACH | E2 | A weapon reaches its listed range plus 1 foot, limited by sight. The sizes of attacker and target add to the distance. Doors and containers can be attacked from 10 feet farther. |
| EV-GJS-TIMESTOPHIT | E2 | Attacks against creatures frozen by time stop hit automatically. |
| EV-IESDP-ITMEXT | E1 | Weapon abilities define to-hit bonus, dice, damage bonus, speed and damage type. Mixed damage types choose a type by the target's resistance. Helpless and time-stopped targets are always hit. |
| EV-IESDP-OP301 | E1 | Effects can widen the critical hit and critical miss ranges. When the ranges overlap, the hit wins. Up to version 2.3 only the latest such effect applies; from version 2.5 they stack. |

## Unresolved questions

- Does a tie hit or miss in BG2:EE?
- Does a natural 1 miss a helpless target in BG2:EE?
- Which critical range wins when they overlap in BG2:EE?
- Do situational bonuses change the roll or the to-hit value, and can the difference be noticed?
- What reach do creature sizes add, and does the sight limit apply before or after them?
- At which levels do monk fists improve, and to which dice?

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
- **Implementation considerations**: the facts collected so far do not cover it.
