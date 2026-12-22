# Encounters

## Metadata

- Specification ID: SPEC-WORLD-ENCOUNTERS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-RESTINT, EV-GJS-RESTINTHOUR, EV-GJS-RESTINTONCE, EV-GJS-RESTINTPOWER, EV-GJS-RESTINTSCRIPT

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers creatures that appear and interrupt the party's rest. The available facts do not describe other kinds of encounter.

## Inputs

- The area's chance of interruption by day and by night.
- The creatures the area lists for interruptions, its difficulty value and its upper limit.
- The clock time.
- The levels of the living party members.

## Functional rules

All rules are known only from GemRB, except where another source is named.

1. An area can list creatures that interrupt rest. It has one chance for day and another for night. [EV-GJS-RESTINT]
2. The day chance is used from 07:00 to 20:59. The night chance covers the other hours. [EV-GJS-RESTINT]
3. Scripts can change these chances while the game is played. [EV-GJS-RESTINTSCRIPT]
4. The number of creatures that appear depends on three things: the sum of the levels of the living party members, the area's difficulty value, and an upper limit. [EV-GJS-RESTINTPOWER]
5. How often the chance is tested is disputed; see [CON-015](../../research/contradictions/CON-015.md). Neither reading is confirmed for BG2:EE.
   - GemRB tests once for the whole rest. [EV-GJS-RESTINTONCE]
   - Community format documentation labels the value as a chance for each hour. Caveat: this second reading is second-hand. It comes from a description of labels used by IESDP and a resource editor, not from a test. [EV-GJS-RESTINTHOUR]

## Mathematical formulas

Let `p` be the chance as a fraction and `n` the hours of rest, with `p` the same throughout.

- One test for the rest: chance of interruption = p [EV-GJS-RESTINTONCE]
- A separate test each hour: chance of interruption = 1 - (1 - p)^n [EV-GJS-RESTINTHOUR]

## Synthetic examples

An 8-hour rest under each reading. [EV-GJS-RESTINTONCE, EV-GJS-RESTINTHOUR]

| Chance `p` | One test | Hourly tests |
| --- | --- | --- |
| 10% | 10% | about 57% |
| 30% | 30% | about 94% |
| 50% | 50% | about 99.6% |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-RESTINT | E2 | An area can define creatures that interrupt rest, with separate chances for day and night. The day chance applies from 07:00 to 20:59. |
| EV-GJS-RESTINTHOUR | E2 | Community format documentation labels the interruption chances as chances for each hour. With a separate test every hour, 30% would interrupt about 94% of 8-hour rests. |
| EV-GJS-RESTINTONCE | E2 | GemRB tests for interruption once for each rest. At a chance of 30%, a rest is interrupted 30% of the time. |
| EV-GJS-RESTINTPOWER | E2 | The number of interrupting creatures depends on the total level of the living party members, the area's difficulty value and an upper limit. |
| EV-GJS-RESTINTSCRIPT | E2 | Scripts can change an area's interruption chances during play. |

## Unresolved questions

- Does BG2:EE test once or every hour ([CON-015](../../research/contradictions/CON-015.md))?
- With a single test, which clock time decides between the day and night chance?
- How exactly do party level, difficulty value and upper limit combine into a number of creatures?
- Which creature is chosen when an area lists several, and where do they appear?
- Can the same area interrupt rest any number of times?
- What rules govern encounters that are not caused by resting?

## Omitted sections

- **Terminology**: the facts collected so far do not cover it.
- **Observable behaviour**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
- **State transitions**: the facts collected so far do not cover it.
- **Evaluation order**: the facts collected so far do not cover it.
- **Timing behaviour**: the facts collected so far do not cover it.
- **Boundary conditions**: the facts collected so far do not cover it.
- **Special cases**: the facts collected so far do not cover it.
- **Known quirks**: the facts collected so far do not cover it.
- **Decision tables**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
