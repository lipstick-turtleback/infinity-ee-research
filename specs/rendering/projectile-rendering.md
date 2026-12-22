# Projectile rendering

## Metadata

- Specification ID: SPEC-RENDERING-PROJECTILE-RENDERING
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-PROJSPEED

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes how far a visible projectile should move between ticks. The evidence covers speed in GemRB only. It says nothing about images, shadows or trails.

## Functional rules

These rules describe GemRB and are not confirmed for BG2:EE. GemRB describes its speed factor as found by trial, so it must be measured in BG2:EE.

1. Each projectile has a travel speed, given as a listed value. [EV-GJS-PROJSPEED]
2. In each tick the projectile moves by about half the listed value. [EV-GJS-PROJSPEED]
3. Above a listed value of about 34, a projectile gets no faster. [EV-GJS-PROJSPEED]

## Mathematical formulas

Movement per tick ≈ min(listed speed, 34) ÷ 2. The largest movement is therefore about 17 per tick. The unit of distance is not stated. [EV-GJS-PROJSPEED]

## Synthetic examples

The listed speeds are invented. [EV-GJS-PROJSPEED]

| Listed speed | Movement per tick | Movement after 6 ticks |
| --- | --- | --- |
| 12 | about 6 | about 36 |
| 24 | about 12 | about 72 |
| 34 | about 17 | about 102 |
| 80 | about 17 | about 102 |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-PROJSPEED | E2 | A projectile has a travel speed. GemRB flies at about half the listed value for each tick and stops getting faster above a listed speed of about 34. |

## Unresolved questions

- What are the speed factor and the upper limit in BG2:EE?
- Is the movement counted in screen pixels or in ground distance? The two differ if up-and-down distance is scaled.
- Is a projectile drawn at positions between ticks, or only where it is at each tick?
- How are facing, shadow, trail and height above the ground drawn?
- Is a projectile hidden when it flies through fog or behind a wall?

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
- **Decision tables**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
