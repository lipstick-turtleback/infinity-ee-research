# Day and night cycle

## Metadata

- Specification ID: SPEC-WORLD-DAY-NIGHT-CYCLE
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRBDOC-RESTMOV, EV-GJS-CLOCKHOUREVENT, EV-GJS-CLOCKHOURS

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification says which hours count as day, when an area changes its look, and what else happens as the hours pass.

## Functional rules

All rules are known only from GemRB.

1. Day runs from 06:00 to 20:59. The remaining hours, 21:00 to 05:59, are not day. [EV-GJS-CLOCKHOURS]
2. Full night colours are used from 23:00 to 01:59. Dusk and dawn colours are used around the change between day and night. [EV-GJS-CLOCKHOURS]
3. An area takes part in the day and night change only if it is flagged for it. [EV-GEMRBDOC-RESTMOV]
4. The type of area decides which movie is shown for resting or for the change between day and night. [EV-GEMRBDOC-RESTMOV]
5. The start of each hour is a moment when the weather may change and when items with a limited life may expire. [EV-GJS-CLOCKHOUREVENT]
6. Day and night have different music, so the music changes between them. [EV-GJS-CLOCKHOUREVENT]

## Decision tables

For an area flagged for the cycle. [EV-GJS-CLOCKHOURS, EV-GEMRBDOC-RESTMOV]

| Clock | Counts as day | Colours |
| --- | --- | --- |
| 05:59 | no | not stated exactly |
| 06:00 | yes | not stated exactly |
| 12:00 | yes | neither dusk, dawn nor night |
| 20:59 | yes | not stated exactly |
| 21:00 | no | not stated exactly |
| 23:00 | no | night |
| 01:59 | no | night |
| 02:00 | no | no longer full night |

## Synthetic examples

- Day lasts 15 of the 24 hours (06:00 to 20:59) and the rest lasts 9. Full night colours fill only 3 of those 9 hours. [EV-GJS-CLOCKHOURS]
- Waiting from 13:30 to 16:10 passes the start of three hours: 14:00, 15:00 and 16:00. The weather may change at each. [EV-GJS-CLOCKHOUREVENT]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRBDOC-RESTMOV | E2 | Rest and day/night movies depend on area type. Day/night changes occur only in areas flagged for them. |
| EV-GJS-CLOCKHOUREVENT | E2 | When a new hour starts, the weather may change and items with a limited life can expire. Music changes between day and night. |
| EV-GJS-CLOCKHOURS | E2 | Day lasts from 06:00 through 20:59. Dusk and dawn colours apply around the change, and night colours from 23:00 to 01:59. |

## Unresolved questions

- At which exact times do dusk and dawn colours begin and end?
- Do colours fade gradually or switch at once?
- What does an area without the flag look and sound like at night?
- When several hours pass at once, as in a rest, is the start of each hour handled separately?
- When does an item expire if its life ends between two hours?
- Does BG2:EE use the same hours?

## Omitted sections

- **Terminology**: the facts collected so far do not cover it.
- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
- **State transitions**: the facts collected so far do not cover it.
- **Mathematical formulas**: the facts collected so far do not cover it.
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
