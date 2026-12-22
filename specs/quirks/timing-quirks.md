# Timing quirks

## Metadata

- Specification ID: SPEC-QUIRKS-TIMING-QUIRKS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-ROUND, EV-GEMRB-TIME, EV-GJS-CLOCKFPS, EV-GJS-CLOCKNOCATCHUP, EV-GJS-FADEBLOCK, EV-IESDP-OP272, EV-IESDP-OP293, EV-IESDP-TIMERS

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Collects time behaviour that an engine author would probably get wrong by assuming one clock and one length of round.

## Functional rules

### Ticks and rounds

1. Both IESDP and GemRB count 15 ticks per second. [EV-IESDP-TIMERS, EV-GEMRB-TIME]
2. There are two lengths of round. IESDP describes a BG2 round as 6 seconds, but a combat round as 100 ticks. GemRB uses 90 ticks, or 6 seconds, for ordinary rounds and a separate 100-tick round for attacks. [EV-IESDP-TIMERS, EV-GEMRB-TIME] The length of a combat round is open as [CON-005](../../research/contradictions/CON-005.md).
3. GemRB even mixes the two within combat. Initiative, scaled to a 100-tick round, delays the first attack. Later attacks are spaced by a 90-tick round divided by the number of attacks. [EV-GEMRB-ROUND]
4. In GemRB, a half attack is not half an action. It appears as a whole attack in every other round. [EV-GEMRB-ROUND]
5. In GemRB, a turn is 60 seconds and an hour of game time is 300 seconds. [EV-GEMRB-TIME]

### When time runs differently

6. According to IESDP, rest advances game time but not real time. Timers of the two kinds therefore drift apart. [EV-IESDP-TIMERS]
7. In GemRB, a higher frame-rate setting speeds up the whole game, not only the picture. The default of 30 gives 15 ticks per second. [EV-GJS-CLOCKFPS]
8. In GemRB, ticks missed on a slow computer are not made up. The game slows down. [EV-GJS-CLOCKNOCATCHUP]
9. In GemRB, the world stands still while the screen fades or shakes. [EV-GJS-FADEBLOCK]

### Rates that depend on the creature

10. According to IESDP, the interval of repeating effects depends on how fast the creature moves. Slow and disease double it, and haste halves it. A hasted creature is thus affected more often. [EV-IESDP-OP272]
11. According to IESDP, a creature off screen and out of combat in the Enhanced Editions runs scripts at about a third or a quarter of the usual rate. It also seems to move at half speed. An effect can switch this off. [EV-IESDP-OP293] What neutral creatures do is open as [CON-017](../../research/contradictions/CON-017.md).

## Mathematical formulas

- seconds = ticks ÷ 15 [EV-IESDP-TIMERS, EV-GEMRB-TIME]
- GemRB spacing between later attacks, in ticks = 90 ÷ attacks per round [EV-GEMRB-ROUND]

## Decision tables

| Span | Ticks | Seconds | Evidence |
| --- | --- | --- | --- |
| Ordinary round, GemRB | 90 | 6 | EV-GEMRB-TIME |
| Combat round | 100 | about 6.7 | EV-IESDP-TIMERS, EV-GEMRB-TIME |
| Turn, GemRB | 900 | 60 | EV-GEMRB-TIME |
| Game hour, GemRB | 4,500 | 300 | EV-GEMRB-TIME |

## Synthetic examples

The inputs are made up.

- With 3 attacks per round, later attacks in GemRB are 90 ÷ 3 = 30 ticks apart, or 2 seconds. [EV-GEMRB-ROUND]
- An effect that repeats every 6 seconds does so every 12 seconds on a slowed creature, and every 3 seconds on a hasted one. [EV-IESDP-OP272]
- After ten rounds, a 90-tick count and a 100-tick count differ by 100 ticks, about 6.7 seconds. [EV-GEMRB-TIME]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-ROUND | E2 | Half attacks appear in alternate rounds. The first attack is delayed by initiative scaled to a 100-tick round; later ones are spaced by a 90-tick round divided by attacks. |
| EV-GEMRB-TIME | E2 | Uses 15 ticks per second, 6-second rounds (90 ticks), 60-second turns, a separate 100-tick attack round, and 300 seconds per game hour. |
| EV-GJS-CLOCKFPS | E2 | Raising the frame-rate setting makes the whole game run faster. At the default of 30 it runs 15 ticks per second. |
| EV-GJS-CLOCKNOCATCHUP | E2 | If the computer is slow, missed ticks are not made up later: the game slows down. |
| EV-GJS-FADEBLOCK | E2 | The world stands still while the screen fades or shakes. |
| EV-IESDP-OP272 | E1 | Repeating effects run at intervals that depend on how fast the creature moves. Slow and disease double the interval and haste halves it. |
| EV-IESDP-OP293 | E1 | In the Enhanced Editions, creatures off screen and out of combat run their scripts at about a third or a quarter of the usual rate. They also seem to move at half speed. An effect can switch this off. |
| EV-IESDP-TIMERS | E1 | Time is counted at 15 ticks per second. A BG2 round is described as 6 seconds, but a combat round as 100 ticks. Game time advances during rest; real time does not. |

## Unresolved questions

- Which things in BG2:EE use 90 ticks, and which use 100?
- Does the frame-rate setting change the speed of the game in BG2:EE as it does in GemRB?
- What happens to the interval of a repeating effect when slow and disease, or slow and haste, are both active?
- Does the interval change at once when haste begins or ends?
- Which timers stop during a fade or shake in BG2:EE?
- In which round, the first or the second, does a half attack appear?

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
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
