# Transparency

## Metadata

- Specification ID: SPEC-RENDERING-TRANSPARENCY
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-TRANSPSEEN, EV-GJS-WALLSEETHROUGH, EV-GJS-WATERHALF, EV-IESDP-OP66

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how see-through creatures, water and objects behind walls are shown.

## Terminology

- **Transparency**: a number from 0 (fully visible) to 255 (fully transparent). [EV-IESDP-OP66]
- **Opacity**: the opposite of transparency. No opacity means fully transparent.

## Functional rules

### Rules from IESDP

1. An effect can set a creature's transparency at once, or change it a little on every tick. [EV-IESDP-OP66]
2. This combines with any transparency that is part of the creature's own pictures. How the two combine is not stated. [EV-IESDP-OP66]

### Rules known only from GemRB

3. A creature with no opacity at all is not drawn. [EV-GJS-TRANSPSEEN]
4. Every creature is tinted by the light at its position. [EV-GJS-TRANSPSEEN]
5. A creature that is selected or under the pointer shows through a wall as a dotted, half-transparent picture. So does a highlighted container. [EV-GJS-WALLSEETHROUGH]
6. On a shoreline tile, water is drawn half transparent, over or under the ground picture. [EV-GJS-WATERHALF]

## Decision tables

How a creature behind a wall is shown in GemRB [EV-GJS-WALLSEETHROUGH]:

| Selected | Under the pointer | Shows through the wall |
| --- | --- | --- |
| Yes | Either | Yes, dotted and half transparent |
| No | Yes | Yes, dotted and half transparent |
| No | No | No |

## Synthetic examples

- A made-up effect adds 5 to transparency on every tick. Starting from 0, a creature becomes fully transparent after 255 / 5 = 51 ticks. [EV-IESDP-OP66]

## Version differences

- In BG2:EE the ground picture of a shoreline tile has transparent holes where water shows. Original BG2 has the reverse. [EV-GJS-WATERHALF]
  - Caveat: the BG2:EE part comes from modders' descriptions of the data.

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-TRANSPSEEN | E2 | Every creature is tinted by the light at its position. A creature with no opacity at all is not drawn. |
| EV-GJS-WALLSEETHROUGH | E2 | A selected creature, or one under the pointer, is visible through a wall as a dotted, half-transparent picture. Highlighted containers behave the same. |
| EV-GJS-WATERHALF | E2 | Water is drawn half transparent over or under the ground picture of a shoreline tile. In BG2:EE the ground picture has transparent holes where water shows, the reverse of original BG2. |
| EV-IESDP-OP66 | E1 | Transparency runs from 0, fully visible, to 255, fully transparent. An effect can set it at once or change it a little on every tick. It combines with transparency that is part of the creature's own pictures. |

## Unresolved questions

- How does transparency set by an effect combine with that of the pictures?
- What happens when a gradual change reaches 0 or 255?
- In which game versions is water drawn over the ground picture, and in which under it?
- Can a fully transparent creature still be clicked, and does it keep its circle?
- How is invisibility shown to the player for the party and for enemies?
- Does a selected creature that is partly transparent look different through a wall?

## Omitted sections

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
- **Implementation considerations**: the facts collected so far do not cover it.
