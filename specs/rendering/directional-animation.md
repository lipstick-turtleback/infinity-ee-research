# Directional animation

## Metadata

- Specification ID: SPEC-RENDERING-DIRECTIONAL-ANIMATION
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-DRAWGEAR, EV-GJS-FACING, EV-GJS-FACINGMIRROR, EV-GJS-FACINGMOVE

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers the directions a creature can face, how a smaller set of pictures serves all of them, and how facing affects weapon and shield.

## Terminology

- **Facing**: a number from 0 to 15 for the direction a creature faces.
- **Stored direction**: a facing for which the creature has its own pictures.

## Functional rules

All of these rules are known only from GemRB.

1. There are 16 facings. South is 0 and the numbers increase clockwise. West is 4, north is 8 and east is 12. [EV-GJS-FACING]
2. A walking creature faces the way it moves. [EV-GJS-FACINGMOVE]
3. A creature that attacks or casts turns to its target. [EV-GJS-FACINGMOVE]
4. Many creatures have pictures for only some facings. Two ways to serve all 16 are known. [EV-GJS-FACINGMIRROR]
   - Nine stored directions: the other seven are mirrored copies.
   - Eight stored directions: each serves two neighbouring facings.
5. Weapon and shield are separate parts of the picture. The facing decides whether each is in front of or behind the body. [EV-GJS-DRAWGEAR]

## Mathematical formulas

- The mirror partner of facings 1 to 15 is 16 - facing, if mirroring swaps east and west. South (0) and north (8) are then their own partners. This gives seven pairs and two single facings, which matches nine stored directions. [EV-GJS-FACING, EV-GJS-FACINGMIRROR]

## Decision tables

Only the four main directions are given by the source. The other names assume that the 16 facings are evenly spaced. [EV-GJS-FACING] The partner column assumes a mirror that swaps east and west. [EV-GJS-FACINGMIRROR]

| Facing | Direction | Mirror partner |
| --- | --- | --- |
| 0 | South | itself |
| 1 | South-south-west | 15 |
| 2 | South-west | 14 |
| 3 | West-south-west | 13 |
| 4 | West | 12 |
| 5 | West-north-west | 11 |
| 6 | North-west | 10 |
| 7 | North-north-west | 9 |
| 8 | North | itself |
| 9 | North-north-east | 7 |
| 10 | North-east | 6 |
| 11 | East-north-east | 5 |
| 12 | East | 4 |
| 13 | East-south-east | 3 |
| 14 | South-east | 2 |
| 15 | South-south-east | 1 |

## Synthetic examples

- A made-up creature stands still and faces west (4). It attacks a target due north and turns to facing 8. [EV-GJS-FACINGMOVE, EV-GJS-FACING]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-DRAWGEAR | E2 | Weapon and shield are separate parts of a creature's picture. Whether they appear in front of or behind the body depends on the direction the creature faces. |
| EV-GJS-FACING | E2 | There are 16 facing directions, numbered from 0 to 15. South is 0 and the numbers go clockwise, so west is 4, north is 8 and east is 12. |
| EV-GJS-FACINGMIRROR | E2 | Many creatures have pictures for only some of the 16 directions. Nine stored directions can serve all 16 by mirroring the others. Eight stored directions serve pairs of neighbouring directions. |
| EV-GJS-FACINGMOVE | E2 | A walking creature faces the way it moves. A creature that attacks or casts turns to its target. |

## Unresolved questions

- Which nine directions are stored: those on the west side or those on the east?
- With eight stored directions, which two neighbours share a picture? For example, does 0 share with 1 or with 15?
- Is the direction to a target worked out on the screen or on the ground?
- Does a creature turn at once, or through the facings in between?
- For which facings are weapon and shield behind the body?
- Do weapon and shield change hands in a mirrored picture?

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
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
