# Thief skills

## Metadata

- Specification ID: SPEC-CHARACTERS-THIEF-SKILLS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-BASH, EV-GJS-HIDE, EV-GJS-HIDEROUND, EV-GJS-HIDESHADOWDANCER, EV-GJS-LOCKPICK, EV-GJS-MODALROUND, EV-GJS-MODALTOGGLE, EV-GJS-PICKPOCKET, EV-GJS-PICKPOCKETFAIL, EV-GJS-PICKPOCKETGOLD, EV-GJS-PICKPOCKETRANGE, EV-GJS-SHOPSTEAL, EV-GJS-SKILLDEX, EV-GJS-THIEFXP, EV-GJS-TRAPDETECT, EV-GJS-TRAPDISARM

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers opening locks, finding and disarming traps, stealing, and hiding. It also covers forcing locks open and the general rules for modes such as stealth.

## Terminology

- **Mode**: an activity that stays on until it is switched off or ends, such as stealth or bard song.
- **Hiding chance**: the number a hiding roll is compared with, after all adjustments.

## Functional rules

All rules here are known only from GemRB. None is confirmed for BG2:EE.

General:

1. A character's dexterity and race change the thief skills. [EV-GJS-SKILLDEX]
2. Opening a lock with skill, or disarming a trap, earns experience for the party to divide. The award depends on the level of the character who did it. [EV-GJS-THIEFXP]

Locks:

3. Picking a lock involves no chance. It works if the open-locks skill equals or exceeds the lock's difficulty. [EV-GJS-LOCKPICK]
4. A lock can also be forced with strength. The character rolls 1d10 and adds the strength bonus for forcing doors. The lock opens if the total equals or exceeds its difficulty. [EV-GJS-BASH]
5. A lock of difficulty 100 can be neither picked nor forced. [EV-GJS-LOCKPICK, EV-GJS-BASH]

Traps:

6. To detect a trap, take half the find-traps skill and add a random value between 1 and that same half. The trap is found if the total is greater than its detection difficulty. A skill over 100 is treated as 100. [EV-GJS-TRAPDETECT]
7. A trap must be detected before it can be disarmed. Disarming uses the same kind of total, which must be greater than the trap's removal difficulty. [EV-GJS-TRAPDISARM]

Stealing:

8. Picking a creature's pocket requires standing close to it. A hostile creature cannot be robbed. [EV-GJS-PICKPOCKETRANGE]
9. The thief never gets items the victim has equipped, nor items that cannot be dropped. [EV-GJS-PICKPOCKETRANGE]
10. Success may bring an item, gold, or both. The amount of gold is random, up to everything the victim carries. [EV-GJS-PICKPOCKETGOLD]
11. Failure ends the thief's invisibility and stealth and can make the victim hostile. Game data decides which of these results occur. [EV-GJS-PICKPOCKETFAIL]
12. Stealing from a shop succeeds if the thief's skill is greater than 1d100 plus the shop's difficulty. After a failure the shop closes, and the game may add further consequences. [EV-GJS-SHOPSTEAL]

Modes and hiding:

13. A character has at most one active mode. Choosing the mode that is already active switches it off. [EV-GJS-MODALTOGGLE]
14. An active mode does its work once a round. In a round when the character cannot act, for example through stun, sleep or panic, it does nothing. [EV-GJS-MODALROUND]
15. An attempt to hide rolls 1d100. It fails on a roll above the hiding chance and on a natural 1. It also fails while any enemy sees the character. [EV-GJS-HIDE]
16. Darkness increases the hiding chance and bright light reduces it. [EV-GJS-HIDE]
17. Staying hidden takes a new success every round. The first failure ends the mode. [EV-GJS-HIDEROUND]
18. A shadowdancer may hide although enemies are watching. [EV-GJS-HIDESHADOWDANCER]

## Mathematical formulas

All chances are percentages, limited to the range 0 to 100.

- Forcing a lock below difficulty 100: 10 × (11 - difficulty + strength bonus) [EV-GJS-BASH]
- Finding a trap, with `h` = half the skill after the limit of 100, for even skills above 0: 100 × (2 × h - difficulty) / h [EV-GJS-TRAPDETECT]
- Shop theft: skill - shop difficulty - 1 [EV-GJS-SHOPSTEAL]
- Hiding unseen, for a chance from 1 to 100: hiding chance - 1 [EV-GJS-HIDE]

## Boundary conditions

- With the highest counted skill, 100, the best trap detection total is 50 + 50 = 100. It must be greater than the difficulty, so a detection difficulty of 100 is never beaten. [EV-GJS-TRAPDETECT]
- However good the character, a natural 1 still fails to hide, so success never exceeds 99%. [EV-GJS-HIDE]
- Equality is enough to pick or force a lock. It is not enough to find or disarm a trap, or to steal from a shop. [EV-GJS-LOCKPICK, EV-GJS-BASH, EV-GJS-TRAPDETECT, EV-GJS-TRAPDISARM, EV-GJS-SHOPSTEAL]

## Synthetic examples

| Attempt | Working | Result | Evidence |
| --- | --- | --- | --- |
| Pick difficulty 45 with skill 45 | 45 equals 45 | Always opens | [EV-GJS-LOCKPICK] |
| Force difficulty 14 with bonus 8 | The roll must be 6 or more | 50% | [EV-GJS-BASH] |
| Find a trap of difficulty 60 with skill 80 | Total is 40 plus 1 to 40; the random value must be 21 or more | 50% | [EV-GJS-TRAPDETECT] |
| Find a trap of difficulty 40 with skill 80 | The lowest total is 41 | Always found | [EV-GJS-TRAPDETECT] |
| Steal from a shop of difficulty 30 with skill 90 | The roll must be 59 or less | 59% | [EV-GJS-SHOPSTEAL] |
| Hide with a hiding chance of 71 | The roll must be 2 to 71 | 70% | [EV-GJS-HIDE] |

If the hiding chance stays at 71 and no enemy sees the character, hiding and then passing one more check has a chance of 70% × 70% = 49%. [EV-GJS-HIDE, EV-GJS-HIDEROUND]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-BASH | E2 | Forcing a lock succeeds when 1d10 plus the character's strength bonus for forcing doors is at least the lock's difficulty. A difficulty of 100 can never be forced. |
| EV-GJS-HIDE | E2 | Hiding fails if 1d100 is greater than the chance, on a natural 1, or while an enemy can see the character. Dark places raise the chance and bright ones lower it. |
| EV-GJS-HIDEROUND | E2 | A hidden character must succeed again each round to stay hidden. A failed check ends the mode. |
| EV-GJS-HIDESHADOWDANCER | E2 | A shadowdancer can hide while seen by enemies. |
| EV-GJS-LOCKPICK | E2 | Picking a lock succeeds when the open-locks skill is at least the lock's difficulty. There is no random part. A difficulty of 100 can never be picked. |
| EV-GJS-MODALROUND | E2 | Modes take effect once per round. Being unable to act, such as when stunned, asleep or panicked, skips that round's effect. |
| EV-GJS-MODALTOGGLE | E2 | Selecting an active mode again, such as stealth or bard song, turns it off. Only one mode is active at a time. |
| EV-GJS-PICKPOCKET | E2 | Picking pockets compares the thief's skill, minus the victim's own skill, plus 1d100 against a difficulty of 50. Some victims can never be robbed. |
| EV-GJS-PICKPOCKETFAIL | E2 | A failed attempt ends invisibility and stealth and may turn the victim hostile. Which of these happens is set by game data. |
| EV-GJS-PICKPOCKETGOLD | E2 | A successful attempt can take an item, some of the victim's gold, or both. The gold is a random amount up to all the victim has. |
| EV-GJS-PICKPOCKETRANGE | E2 | The thief must stand close to the victim. Hostile creatures cannot be robbed. Equipped items and items that cannot be dropped are never taken. |
| EV-GJS-SHOPSTEAL | E2 | Stealing from a shop succeeds when the skill is greater than 1d100 plus the shop's own difficulty. Failure closes the shop and may have consequences set by the game. |
| EV-GJS-SKILLDEX | E2 | Dexterity and race modify thief skills. |
| EV-GJS-THIEFXP | E2 | Picking locks and disarming traps give experience that is divided among the party. The amount depends on the character's level. |
| EV-GJS-TRAPDETECT | E2 | A trap is detected when half the find-traps skill plus a random value from 1 to half the skill is greater than the trap's detection difficulty. Skill above 100 counts as 100. |
| EV-GJS-TRAPDISARM | E2 | Disarming needs a detected trap. It succeeds when half the skill plus a random value from 1 to half the skill is greater than the trap's removal difficulty. |

## Unresolved questions

- What decides success when picking a creature's pocket? The only record, EV-GJS-PICKPOCKET, may rest on reverse engineering, so this specification does not use it as a rule. An experiment could vary the thief's skill and the victim's skill separately and count successes.
- How do the hiding skills, armour and light combine into the hiding chance?
- When a hidden character is stunned or asleep, does skipping the round also skip the check, or does stealth end? The sheet supports either reading. [EV-GJS-MODALROUND, EV-GJS-HIDEROUND]
- How is half of an odd skill value rounded, and does the limit of 100 also apply to disarming?
- What happens when a disarming attempt fails, and how often is trap detection tried?
- What are the dexterity and race changes, and the strength bonuses for forcing doors?

## Omitted sections

- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
- **State transitions**: the facts collected so far do not cover it.
- **Evaluation order**: the facts collected so far do not cover it.
- **Timing behaviour**: the facts collected so far do not cover it.
- **Special cases**: the facts collected so far do not cover it.
- **Known quirks**: the facts collected so far do not cover it.
- **Decision tables**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
