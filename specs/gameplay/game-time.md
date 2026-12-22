# Game time

## Metadata

- Specification ID: SPEC-GAMEPLAY-GAME-TIME
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-TIME, EV-GJS-CLOCKHOURS, EV-GJS-CLOCKSAVE, EV-GJS-CLOCKSTART, EV-GJS-TIMESTOPCLOCK, EV-IESDP-TIMERS

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification defines the game clock: its units, the hours of day and night, and what happens to it during rest, time stop and saving.

## Terminology

- **Tick**: the smallest step of the clock.
- **Game time**: time as counted by the game clock, which rest can move forward.
- **Real time**: time that rest does not move forward.

## Functional rules

1. The clock counts 15 ticks for each second. IESDP and GemRB both say so. [EV-IESDP-TIMERS, EV-GEMRB-TIME]
2. Rest moves game time forward but not real time. [EV-IESDP-TIMERS]
3. An ordinary round lasts 6 seconds. Both sources also give a separate combat round of 100 ticks, which does not equal 6 seconds. Which length applies is open, see [CON-005](../../research/contradictions/CON-005.md). [EV-IESDP-TIMERS, EV-GEMRB-TIME]
4. In GemRB, a turn lasts 60 seconds and a game hour 300 seconds. [EV-GEMRB-TIME]

The remaining rules are known only from GemRB.

5. A new BG2:EE game begins at 07:00. [EV-GJS-CLOCKSTART]
6. Daytime runs from 06:00 to 20:59 inclusive. Dawn and dusk colours are used around the changeover. Night colours are used from 23:00 to 01:59. [EV-GJS-CLOCKHOURS]
7. Time stop does not stop the clock, and the durations of effects continue to run down. Ordinary projectiles hang still in the air. [EV-GJS-TIMESTOPCLOCK]
8. A saved game keeps the clock in whole seconds. Any part of a second is lost, which is at most 14 ticks. [EV-GJS-CLOCKSAVE]

## Mathematical formulas

- ticks = seconds * 15 [EV-IESDP-TIMERS]
- clock ticks after loading = 15 * floor(clock ticks before saving / 15) [EV-GJS-CLOCKSAVE]

## Decision tables

| Unit | Seconds | Ticks | Evidence |
| --- | --- | --- | --- |
| Ordinary round | 6 | 90 | EV-IESDP-TIMERS, EV-GEMRB-TIME |
| Combat round | about 6.67 | 100 | EV-IESDP-TIMERS, EV-GEMRB-TIME |
| Turn | 60 | 900 | EV-GEMRB-TIME |
| Game hour | 300 | 4,500 | EV-GEMRB-TIME |

One game hour therefore holds 5 turns or 50 ordinary rounds.

## Synthetic examples

- The clock stands at 1,000 ticks when the game is saved. That is 66 whole seconds and 10 ticks. After loading it stands at 990 ticks. [EV-GJS-CLOCKSAVE]
- A new game starts at 07:00 and day gives way at 21:00, 14 hours later. That is 4,200 seconds of game time. [EV-GJS-CLOCKSTART, EV-GJS-CLOCKHOURS, EV-GEMRB-TIME]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-TIME | E2 | Uses 15 ticks per second, 6-second rounds (90 ticks), 60-second turns, a separate 100-tick attack round, and 300 seconds per game hour. |
| EV-GJS-CLOCKHOURS | E2 | Day lasts from 06:00 through 20:59. Dusk and dawn colours apply around the change, and night colours from 23:00 to 01:59. |
| EV-GJS-CLOCKSAVE | E2 | Saved games store the game clock in whole seconds, so up to 14 ticks are lost on saving. |
| EV-GJS-CLOCKSTART | E2 | A new BG2:EE game starts at 07:00. |
| EV-GJS-TIMESTOPCLOCK | E2 | The game clock and effect durations keep running during time stop. Ordinary projectiles stand still in the air. |
| EV-IESDP-TIMERS | E1 | Time is counted at 15 ticks per second. A BG2 round is described as 6 seconds, but a combat round as 100 ticks. Game time advances during rest; real time does not. |

## Unresolved questions

- Which round length applies to which mechanic in BG2:EE? See CON-005.
- At what exact times do dawn and dusk colours begin and end, and which colours are used from 21:00 to 22:59 and from 02:00 to 05:59?
- How far does one rest move the clock?
- Which timers use game time and which use real time?
- Are the durations of effects also cut to whole seconds when saving?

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
