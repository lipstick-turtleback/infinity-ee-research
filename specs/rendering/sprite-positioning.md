# Sprite positioning

## Metadata

- Specification ID: SPEC-RENDERING-SPRITE-POSITIONING
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-DRAWFLY, EV-GJS-VIEWPOS

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers where a creature's picture is placed on screen and what flying changes.

## Terminology

- **Ground position**: the point in the area where a creature counts as standing.
- **Elevation**: how far above its ground position a flying creature is shown.

## Functional rules

All of these rules are known only from GemRB.

1. Anything on screen is placed by its position relative to the top left corner of the view, then scaled by the zoom. [EV-GJS-VIEWPOS]
2. A creature's picture is placed by its ground position. [EV-GJS-DRAWFLY]
3. A flying creature's picture is shifted up by its elevation. Its place in the drawing order still comes from the ground position. [EV-GJS-DRAWFLY]

## Mathematical formulas

Positions are measured right and down. Zoom is 1 at normal size.

- screen across = (area across - view left) × zoom [EV-GJS-VIEWPOS]
- screen down = (area down - view top) × zoom [EV-GJS-VIEWPOS]
- for a flying creature at zoom 1: screen down = area down - view top - elevation [EV-GJS-DRAWFLY, EV-GJS-VIEWPOS]

## Synthetic examples

All positions are made up, in pixels. The view's top left corner is 400 across and 300 down.

- A creature stands at 700 across and 500 down. At zoom 1 it appears at 300 across and 200 down. At zoom 1.5 it appears at 450 across and 300 down. [EV-GJS-VIEWPOS]
- The same creature flies at elevation 40. At zoom 1 it appears at 300 across and 160 down. It is still ordered as if at 500 down. [EV-GJS-DRAWFLY]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-DRAWFLY | E2 | A creature's picture is placed at its ground position relative to the visible area. A flying creature is shifted up by its elevation, but its place in the drawing order does not change. |
| EV-GJS-VIEWPOS | E2 | The place of anything on screen is its position in the area minus the top left corner of the view, then scaled by the zoom. |

## Unresolved questions

- Is elevation scaled by the zoom like other distances?
- Which point of a picture is placed on the ground position?
- Do a flying creature's circle and shadow stay on the ground?
- What sets a creature's elevation, and does it change over time?
- How are fractions of a pixel rounded after zoom?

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
