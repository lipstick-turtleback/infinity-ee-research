# Simulation clock

## Metadata

- Specification ID: SPEC-SIMULATION-SIMULATION-CLOCK
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-CLOCKFPS, EV-GJS-CLOCKNOCATCHUP, EV-GJS-FADEBLOCK

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes how game ticks relate to real time, and when the world stops. All evidence comes from GemRB.

## Terminology

- **Tick**: one step of the simulation.
- **Frame-rate setting**: the player's option that has a default of 30.

## Functional rules

These rules describe GemRB and are not confirmed for BG2:EE.

1. At the default frame-rate setting of 30, the game runs 15 ticks per second. [EV-GJS-CLOCKFPS]
2. A higher frame-rate setting speeds up the whole game, not just the picture. [EV-GJS-CLOCKFPS]
3. Ticks missed on a slow computer are not made up afterwards. The game runs slower instead. [EV-GJS-CLOCKNOCATCHUP]
4. The world stands still while the screen is fading or shaking. [EV-GJS-FADEBLOCK]

## Mathematical formulas

These hold only at the default setting. [EV-GJS-CLOCKFPS]

- Ticks = real seconds × 15
- Length of one tick = 1 ÷ 15 of a second, or about 67 milliseconds

## Synthetic examples

- At the default setting, 10 real seconds without interruption give 150 ticks. [EV-GJS-CLOCKFPS]
- A slow computer manages only 12 ticks per second. The same 150 ticks then take 12.5 seconds. [EV-GJS-CLOCKFPS, EV-GJS-CLOCKNOCATCHUP]
- A screen fade lasts 2 seconds within a 10-second period at the default setting. The world moves for 8 seconds, which is 120 ticks. [EV-GJS-CLOCKFPS, EV-GJS-FADEBLOCK]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-CLOCKFPS | E2 | Raising the frame-rate setting makes the whole game run faster. At the default of 30 it runs 15 ticks per second. |
| EV-GJS-CLOCKNOCATCHUP | E2 | If the computer is slow, missed ticks are not made up later: the game slows down. |
| EV-GJS-FADEBLOCK | E2 | The world stands still while the screen fades or shakes. |

## Unresolved questions

- Is the tick rate always half the frame-rate setting, or is that true only at the default?
- Does BG2:EE also run faster at a higher setting, and does it make up missed ticks?
- Does the game clock itself stop during a fade or shake, or only the creatures and scripts?
- Which parts of the game stop during a pause, a dialogue or an open menu?
- Does an area without party members keep running?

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
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
