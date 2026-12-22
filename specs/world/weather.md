# Weather

## Metadata

- Specification ID: SPEC-WORLD-WEATHER
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-CLOCKHOUREVENT

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification records the only known fact about weather: when it may change. It gives no rule for what weather does.

## Functional rules

1. In GemRB, the weather may change when a new hour of game time starts. A change is possible at that moment, not certain. [EV-GJS-CLOCKHOUREVENT]
2. In GemRB, the start of an hour is also when items with a limited life can expire. Separately, music changes between day and night. Neither is described as an effect of weather. [EV-GJS-CLOCKHOUREVENT]

## Synthetic examples

From 09:20 to 11:05 two new hours start, at 10:00 and 11:00. The weather has two chances to change. From 09:20 to 09:50 no new hour starts, so this rule gives it none. [EV-GJS-CLOCKHOUREVENT]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-CLOCKHOUREVENT | E2 | When a new hour starts, the weather may change and items with a limited life can expire. Music changes between day and night. |

## Unresolved questions

- Which kinds of weather exist, and which areas can have them?
- How likely is each kind when an hour starts?
- Can weather also change within an hour, for example through a script?
- Does weather affect combat, sight or movement, or only pictures and sound?
- What happens to the weather when the party changes area or rests?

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
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
