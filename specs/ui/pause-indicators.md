# Pause indicators

## Metadata

- Specification ID: SPEC-UI-PAUSE-INDICATORS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-BARCLOCK, EV-GJS-PAUSEGREY, EV-GJS-PAUSEREFUSE

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers when the player can pause, how a paused game looks, and the clock button.

## Functional rules

All rules here are known only from GemRB.

1. During a cutscene or a conversation the player cannot pause. [EV-GJS-PAUSEREFUSE]
2. In the Enhanced Editions, pausing turns the scenery grey. Creatures stay in colour. [EV-GJS-PAUSEGREY]
3. A clock button near the action bar shows the time. It appears and disappears together with the options panel. [EV-GJS-BARCLOCK]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-BARCLOCK | E2 | A clock button near the action bar shows the time. It is hidden or shown together with the options panel. |
| EV-GJS-PAUSEGREY | E2 | In the Enhanced Editions the scenery turns grey while paused, but creatures keep their colours. |
| EV-GJS-PAUSEREFUSE | E2 | The player cannot pause during a cutscene or a conversation. |

## Unresolved questions

- Does the player get a message when pausing is refused?
- Does the clock button also show that the game is paused, or let the player pause?
- Do effects, items on the ground and doors turn grey with the scenery?
- Can the player switch the grey scenery off?
- Does the scenery also turn grey when the game pauses by itself?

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
- **Decision tables**: the facts collected so far do not cover it.
- **Synthetic examples**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
