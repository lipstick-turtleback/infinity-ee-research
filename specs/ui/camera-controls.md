# Camera controls

## Metadata

- Specification ID: SPEC-UI-CAMERA-CONTROLS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-CAMCENTRE, EV-GJS-CAMLIMIT, EV-GJS-CAMZOOM, EV-GJS-EDGESCROLL, EV-GJS-KEYSCROLL, EV-GJS-WHEELZOOM

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how the player moves and zooms the view of an area, and how far the view can go.

## Functional rules

All rules here are known only from GemRB.

### Moving the view

1. Holding an arrow key scrolls the view by a set amount in each frame. If keys for opposite directions are held, the last one pressed decides. [EV-GJS-KEYSCROLL]
2. The view also scrolls when the pointer comes within 5 pixels of its edge. [EV-GJS-EDGESCROLL]
3. The view can be set to follow the selected character. [EV-GJS-CAMCENTRE]
4. When an area is entered by loading a game, the view centres on the first selected party member. [EV-GJS-CAMCENTRE]

### Zoom

5. The mouse wheel changes the zoom. [EV-GJS-WHEELZOOM]
6. One step is 5 percentage points. There are 27 steps in all. The lowest zoom is 25% and the highest is 160%. The centre of the view stays in place. [EV-GJS-CAMZOOM]
   - Caveat: GemRB sets these limits. BG2:EE may use others.

## Boundary conditions

How far the view can pass each edge of the area [EV-GJS-CAMLIMIT]:

| Edge | Distance in pixels |
| --- | --- |
| Left | 64 |
| Right | 64 |
| Top | 0 |
| Bottom | height of the message window + 50 |

## Synthetic examples

The starting values are made up.

- With a message window 120 pixels high, the view can go 170 pixels past the bottom edge. [EV-GJS-CAMLIMIT]
- From a zoom of 100%, twelve steps in reach 160%. Fifteen steps out reach 25%. [EV-GJS-CAMZOOM]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-CAMCENTRE | E2 | The view can be set to follow the selected character. On entering an area through a load it centres on the first selected party member. |
| EV-GJS-CAMLIMIT | E2 | The view can move 64 pixels past the left and right edges of an area and not past the top. At the bottom it can move 50 pixels further than the height of the message window. |
| EV-GJS-CAMZOOM | E2 | Zoom changes in steps of 5 percentage points, 27 in all, from 25% to 160%, around the centre of the view. |
| EV-GJS-EDGESCROLL | E2 | Moving the pointer to within 5 pixels of the edge of the view scrolls it. |
| EV-GJS-KEYSCROLL | E2 | Holding an arrow key scrolls the view by a set amount for each frame. When opposite keys are held, the one pressed last wins. |
| EV-GJS-WHEELZOOM | E2 | The mouse wheel changes the zoom. |

## Unresolved questions

- How far does the view scroll in each frame, and does the frame rate change its speed?
- Are the edge distances measured in screen pixels or area pixels when zoomed?
- What does the view follow when several characters are selected?
- Does scrolling by hand stop the view from following a character?
- What zoom limits and step does BG2:EE use?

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
- **Special cases**: the facts collected so far do not cover it.
- **Known quirks**: the facts collected so far do not cover it.
- **Decision tables**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
