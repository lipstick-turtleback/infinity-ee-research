# Coordinate systems

## Metadata

- Specification ID: SPEC-RENDERING-COORDINATE-SYSTEMS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-MOVEISO

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes how positions in pixels relate to distances on the ground. The evidence comes from GemRB.

## Terminology

- **Across**: left or right on the area picture.
- **Up or down**: towards the top or bottom of the area picture.

## Functional rules

These rules describe GemRB and are not confirmed for BG2:EE.

1. Game distances are ground distances, not lengths on the screen. [EV-GJS-MOVEISO]
2. One foot is 16 pixels across. [EV-GJS-MOVEISO]
3. One foot is 12 pixels up or down. [EV-GJS-MOVEISO]

## Mathematical formulas

- Feet across = pixels across ÷ 16. [EV-GJS-MOVEISO]
- Feet up or down = pixels up or down ÷ 12. [EV-GJS-MOVEISO]

For a slanted line, the evidence gives no formula. If the ground is an ordinary flat plane, the distance is the square root of (feet across squared + feet up or down squared). That is an assumption of this specification and needs a test.

## Synthetic examples

| Pixels across | Pixels up or down | Ground distance | Basis |
| --- | --- | --- | --- |
| 48 | 0 | 3 feet | [EV-GJS-MOVEISO] |
| 0 | 48 | 4 feet | [EV-GJS-MOVEISO] |
| 48 | 48 | 5 feet | [EV-GJS-MOVEISO] and the flat-plane assumption |

A circle on the ground with a radius of 10 feet reaches 160 pixels to each side, but only 120 pixels up and down. [EV-GJS-MOVEISO]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-MOVEISO | E2 | Distances are measured on the ground, not the screen. One foot is 16 pixels across but 12 pixels up or down. |

## Unresolved questions

- Is a slanted distance measured as on a flat plane, or in a simpler way?
- Does BG2:EE use the same 16 and 12 pixels for every purpose, such as movement, spell range and sight?
- Where is the origin of an area, and which way does each axis point?
- Are distances rounded, and at what step?
- Does height, such as a balcony or stairs, affect distance?
- How does zoom change the conversion from screen position to area position?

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
