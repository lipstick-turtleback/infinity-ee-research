# Save and load state

## Metadata

- Specification ID: SPEC-SIMULATION-SAVE-LOAD-STATE
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-CLOCKSAVE

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes how precisely game time survives saving and loading. The evidence covers the game clock in GemRB and nothing else.

## Functional rules

These rules describe GemRB and are not confirmed for BG2:EE.

1. A saved game stores the game clock in whole seconds. [EV-GJS-CLOCKSAVE]
2. Any part of a second is lost on saving. The loss is at most 14 ticks. [EV-GJS-CLOCKSAVE]

## Mathematical formulas

A largest loss of 14 ticks means that one stored second stands for 15 ticks. [EV-GJS-CLOCKSAVE]

- Stored seconds = floor(clock in ticks ÷ 15)
- Clock after loading, in ticks = stored seconds × 15
- Ticks lost = clock before saving − clock after loading

## Boundary conditions

- A clock on an exact second loses nothing. [EV-GJS-CLOCKSAVE]
- A clock one tick short of the next second loses 14 ticks. [EV-GJS-CLOCKSAVE]

## Synthetic examples

These follow from the formulas. [EV-GJS-CLOCKSAVE]

| Clock before saving | Stored seconds | Clock after loading | Ticks lost |
| --- | --- | --- | --- |
| 990 ticks | 66 | 990 ticks | 0 |
| 1,000 ticks | 66 | 990 ticks | 10 |
| 1,004 ticks | 66 | 990 ticks | 14 |
| 1,005 ticks | 67 | 1,005 ticks | 0 |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-CLOCKSAVE | E2 | Saved games store the game clock in whole seconds, so up to 14 ticks are lost on saving. |

## Unresolved questions

- Does BG2:EE also store whole seconds?
- Are the ends of timed effects and script timers stored in ticks or in seconds? If in ticks, do they last longer after a load?
- Are projectiles in flight saved?
- Are half-finished actions, attack rounds and spell casting saved, or do they start again?
- Is the state of the random number generator saved?
- Does saving change the clock of the game in progress, or only the stored copy?

## Omitted sections

- **Terminology**: the facts collected so far do not cover it.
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
