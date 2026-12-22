# Attack scheduling

## Metadata

- Specification ID: SPEC-COMBAT-ATTACK-SCHEDULING
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-ROUND, EV-GEMRB-TIME, EV-IESDP-OP16, EV-IESDP-TIMERS

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes how attacks are placed in time within a combat round, and how haste changes this.

## Terminology

- **Tick**: one fifteenth of a second. [EV-IESDP-TIMERS, EV-GEMRB-TIME]
- **Attack round**: the 100-tick period used for combat. [EV-IESDP-TIMERS, EV-GEMRB-TIME]
- **Ordinary round**: the 6-second period, which is 90 ticks. [EV-IESDP-TIMERS, EV-GEMRB-TIME]

## Functional rules

### Round length

1. Time runs at 15 ticks per second. [EV-IESDP-TIMERS, EV-GEMRB-TIME]
2. Two round lengths are reported, 90 and 100 ticks. How they fit together is open: see [CON-005](../../research/contradictions/CON-005.md). IESDP gives 6 seconds for a round but 100 ticks for a combat round. [EV-IESDP-TIMERS] GemRB keeps both, as separate periods. [EV-GEMRB-TIME]
3. In GemRB, a turn lasts 60 seconds and a game hour lasts 300 seconds. [EV-GEMRB-TIME]
4. Resting moves game time forward, but not real time. [EV-IESDP-TIMERS]

### Placing attacks

5. In GemRB, initiative delays the first attack. The delay is scaled to the 100-tick round. [EV-GEMRB-ROUND]
6. In GemRB, later attacks are spaced by 90 ticks divided by the number of attacks. [EV-GEMRB-ROUND]
7. In GemRB, a half attack becomes a whole attack in every other round. [EV-GEMRB-ROUND]

### Haste

IESDP gives the following. What limits the hasted rate is disputed: see
[CON-004](../../research/contradictions/CON-004.md).

8. Normal haste adds one attack and rounds down, to at most 6. [EV-IESDP-OP16]
9. Improved haste doubles the attacks, to at most 10. [EV-IESDP-OP16]
10. Weak haste rounds a half attack up, to at most 5. [EV-IESDP-OP16]
11. Haste halves the round timer that attacks use. [EV-IESDP-OP16] How haste makes attacks come sooner
    is disputed: [CON-019](../../research/contradictions/CON-019.md).

## Mathematical formulas

- Seconds = ticks / 15. [EV-IESDP-TIMERS, EV-GEMRB-TIME]
- Gap between later attacks in GemRB = 90 / attacks in the round, in ticks. [EV-GEMRB-ROUND]

## Synthetic examples

| Item | Ticks | Seconds |
| --- | --- | --- |
| Ordinary round | 90 | 6 |
| Attack round | 100 | about 6.67 |
| Gap with 2 attacks (GemRB) | 45 | 3 |
| Gap with 3 attacks (GemRB) | 30 | 2 |
| Gap with 5 attacks (GemRB) | 18 | 1.2 |

[EV-IESDP-TIMERS, EV-GEMRB-TIME, EV-GEMRB-ROUND]

Haste, following IESDP. [EV-IESDP-OP16]

| Rate before | Weak | Normal | Improved |
| --- | --- | --- | --- |
| 1.5 | 2 | 2 | 3 |
| 2.5 | 3 | 3 | 5 |
| 4.5 | 5 | 5 | 9 |
| 5 | 5 | 6 | 10 |

## Experiment scenarios

[COMBAT-ROUND-001](../../scenarios/combat/COMBAT-ROUND-001.json) tests the length of a combat
round. It has not been executed.

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-ROUND | E2 | Half attacks appear in alternate rounds. The first attack is delayed by initiative scaled to a 100-tick round; later ones are spaced by a 90-tick round divided by attacks. |
| EV-GEMRB-TIME | E2 | Uses 15 ticks per second, 6-second rounds (90 ticks), 60-second turns, a separate 100-tick attack round, and 300 seconds per game hour. |
| EV-IESDP-OP16 | E1 | Normal haste adds one attack, rounded down, up to 6. Improved haste doubles attacks up to 10. Weak haste rounds a half attack up, up to 5. Haste halves the round timer used by attacks. |
| EV-IESDP-TIMERS | E1 | Time is counted at 15 ticks per second. A BG2 round is described as 6 seconds, but a combat round as 100 ticks. Game time advances during rest; real time does not. |

## Unresolved questions

- Do rounds of attacks repeat every 90 or every 100 ticks in BG2:EE?
- Does haste both raise the number of attacks and halve the timer, or do these describe one change?
- If haste halves the timer, does that shorten the delay before the first attack, the gaps, or both?
- How is initiative converted into a delay in ticks?
- How is a gap rounded when it is not a whole number, such as 22.5 ticks for 4 attacks?
- Does a round restart when the attacker changes target?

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
- **Decision tables**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
