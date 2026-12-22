# Travel

## Metadata

- Specification ID: SPEC-WORLD-TRAVEL
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-TRAVELTIME

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers journeys between areas on the world map: the time they take and what may stop them.

## Functional rules

Both rules are known only from GemRB.

1. In GemRB, a journey on the world map uses up game time. The amount depends on the distance between the two areas. [EV-GJS-TRAVELTIME]
2. In GemRB, an encounter can interrupt a journey. [EV-GJS-TRAVELTIME]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-TRAVELTIME | E2 | Travel between areas on the world map takes game time according to distance, and can be interrupted by an encounter. |

## Unresolved questions

- How is distance turned into hours, and is the time rounded?
- What is the chance of an encounter, and is it tested once or for each part of the route?
- Which area and which creatures are used for an encounter on the way?
- After an encounter, does the journey continue to its goal, and is the remaining time still charged?
- Does travel cause fatigue, or heal the party?
- How does a destination become available on the map?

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
