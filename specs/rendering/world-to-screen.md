# World to screen

## Metadata

- Specification ID: SPEC-RENDERING-WORLD-TO-SCREEN
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-MOVEISO, EV-GJS-VIEWCULL, EV-GJS-VIEWPOS

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how a position in an area becomes a position on screen, how distance on the ground relates to pixels, and which ground tiles are drawn.

## Terminology

- **View**: the visible part of an area.
- **Zoom**: the scale of the view. It is 1 at normal size.

## Functional rules

All of these rules are known only from GemRB.

1. The screen position of anything is its area position minus the top left corner of the view, then scaled by the zoom. [EV-GJS-VIEWPOS]
2. Distances are measured on the ground, not on the screen. One foot is 16 pixels across, but 12 pixels up or down. [EV-GJS-MOVEISO]
3. Ground tiles are 64 by 64 pixels. Only tiles that touch the visible area are drawn. [EV-GJS-VIEWCULL]

## Mathematical formulas

Positions are measured right and down.

- screen across = (area across - view left) × zoom [EV-GJS-VIEWPOS]
- screen down = (area down - view top) × zoom [EV-GJS-VIEWPOS]
- feet, straight across = pixels across / 16 [EV-GJS-MOVEISO]
- feet, straight up or down = pixels up or down / 12 [EV-GJS-MOVEISO]

The reverse of the first two gives the area position under a point on screen:

- area across = screen across / zoom + view left [EV-GJS-VIEWPOS]
- area down = screen down / zoom + view top [EV-GJS-VIEWPOS]

## Synthetic examples

All positions and sizes are made up, in pixels.

- The view starts at 100 across and 100 down. A point at 500 across and 340 down appears at 400 and 240 with zoom 1, and at 200 and 120 with zoom 0.5. [EV-GJS-VIEWPOS]
- Two points 240 pixels apart are 240 / 16 = 15 feet apart if one is beside the other, and 240 / 12 = 20 feet if one is above the other. [EV-GJS-MOVEISO]
- A view 800 wide and 600 high starts at 100 and 100, with zoom 1. It shows pixels 100 to 899 across and 100 to 699 down. If tiles are counted from 0 at the top left of the area, it touches columns 1 to 14 and rows 1 to 10. That is 14 × 10 = 140 tiles. [EV-GJS-VIEWCULL]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-MOVEISO | E2 | Distances are measured on the ground, not the screen. One foot is 16 pixels across but 12 pixels up or down. |
| EV-GJS-VIEWCULL | E2 | Only the ground tiles that touch the visible area are drawn. Tiles are 64 by 64 pixels. |
| EV-GJS-VIEWPOS | E2 | The place of anything on screen is its position in the area minus the top left corner of the view, then scaled by the zoom. |

## Unresolved questions

- How is a diagonal distance worked out from its parts across and down?
- How are fractions of a pixel rounded?
- Are ground distances counted between the centres of creatures or between their edges?
- Does BG2:EE use the same 16 and 12 pixels per foot?
- Does zoom apply to text above heads and other markers?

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
