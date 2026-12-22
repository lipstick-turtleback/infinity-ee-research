# Traps

## Metadata

- Specification ID: SPEC-WORLD-TRAPS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-TRAPDETECT, EV-GJS-TRAPDISARM, EV-GJS-TRAPDISARMFAIL, EV-GJS-TRAPONCE, EV-GJS-TRAPOPEN, EV-GJS-TRAPREGION

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification describes how traps are found, disarmed and set off, for both floor traps and trapped containers.

## Terminology

- **Skill**: the character's find-traps skill. The facts name it for detection and say only "the skill" for disarming.
- **Detection difficulty** and **removal difficulty**: two separate numbers held by each trap.

## Functional rules

All rules are known only from GemRB.

### Finding and disarming

1. Both attempts use the same kind of total: half the skill, plus a random value from 1 to half the skill. [EV-GJS-TRAPDETECT, EV-GJS-TRAPDISARM]
2. A trap is found when the total is greater than its detection difficulty. For this test a skill above 100 counts as 100. [EV-GJS-TRAPDETECT]
3. Only a trap that has been found can be disarmed. It is disarmed when the total is greater than its removal difficulty. [EV-GJS-TRAPDISARM]
4. If disarming fails, the trap goes off and the thief is its victim. [EV-GJS-TRAPDISARMFAIL]

### Setting off a trap

5. A floor trap goes off when a party member enters its area. Some floor traps also react to other creatures. [EV-GJS-TRAPREGION]
6. A creature that stays inside does not set the floor trap off again. It must leave the area first. [EV-GJS-TRAPREGION]
7. A thief who is disarming a floor trap may enter its area safely. [EV-GJS-TRAPREGION]
8. A trapped container's trap goes off when the container is opened. [EV-GJS-TRAPOPEN]
9. A trap works one time only, unless it is marked to reset. [EV-GJS-TRAPONCE]

## Mathematical formulas

Let `H` be half the skill, for an even skill of 2 or more, and `D` the difficulty. If every random value is equally likely [EV-GJS-TRAPDETECT, EV-GJS-TRAPDISARM]:

    lowest total = H + 1
    highest total = 2 * H
    chance = min(H, max(0, 2 * H - D)) / H

## Boundary conditions

- A total equal to the difficulty fails. [EV-GJS-TRAPDETECT, EV-GJS-TRAPDISARM]
- Detection is certain when the difficulty is no more than half the skill, and impossible when it equals or exceeds the skill. [EV-GJS-TRAPDETECT]
- Because skill is capped at 100 for detection, a trap with detection difficulty 100 or more is never found this way. [EV-GJS-TRAPDETECT]

## Synthetic examples

Detection, with equally likely random values. [EV-GJS-TRAPDETECT]

| Skill | Total ranges over | Detection difficulty | Chance |
| --- | --- | --- | --- |
| 60 | 31 to 60 | 30 | 100% |
| 60 | 31 to 60 | 45 | 15 of 30, or 50% |
| 60 | 31 to 60 | 60 | 0% |
| 100 | 51 to 100 | 90 | 10 of 50, or 20% |
| 140, counted as 100 | 51 to 100 | 90 | 10 of 50, or 20% |

A one-time floor trap goes off when a party member steps in. The member leaves and returns: nothing happens. If the trap is marked to reset, it goes off again on the return. [EV-GJS-TRAPREGION, EV-GJS-TRAPONCE]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-TRAPDETECT | E2 | A trap is detected when half the find-traps skill plus a random value from 1 to half the skill is greater than the trap's detection difficulty. Skill above 100 counts as 100. |
| EV-GJS-TRAPDISARM | E2 | Disarming needs a detected trap. It succeeds when half the skill plus a random value from 1 to half the skill is greater than the trap's removal difficulty. |
| EV-GJS-TRAPDISARMFAIL | E2 | A failed attempt to disarm a trap sets it off on the thief. |
| EV-GJS-TRAPONCE | E2 | A trap works once unless it is marked to reset. |
| EV-GJS-TRAPOPEN | E2 | Opening a trapped container sets off its trap. |
| EV-GJS-TRAPREGION | E2 | A floor trap is set off when a party member enters its area. Some floor traps can also be set off by other creatures. It does not trigger again until the creature has left the area, and a thief who is disarming it can enter safely. |

## Unresolved questions

- How is half of an odd skill rounded, and what happens with a skill of 0 or 1?
- Does the cap of 100 also apply to disarming?
- How often is detection tested, and at what distance?
- Does a found trap stay known to the whole party, and for how long?
- Does a trap that went off after a failed attempt count as used?
- What marks a floor trap as one that other creatures can set off?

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
