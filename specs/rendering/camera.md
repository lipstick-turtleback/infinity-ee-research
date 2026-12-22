# Camera

## Metadata

- Specification ID: SPEC-RENDERING-CAMERA
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-CAMCENTRE, EV-GJS-CAMLIMIT, EV-GJS-CAMSMALL, EV-GJS-CAMZOOM

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers where the view may move, when it is centred and how it zooms.

## Terminology

- **View**: the part of an area that is visible on screen.
- **Overshoot**: how far an edge of the view may pass the matching edge of the area.

## Functional rules

All of these rules are known only from GemRB.

1. The view can be set to follow the selected character. [EV-GJS-CAMCENTRE]
2. When a load brings the player into an area, the view centres on the first selected party member. [EV-GJS-CAMCENTRE]
3. The view may pass the left and right edges of the area by up to 64 pixels. It may not pass the top edge. [EV-GJS-CAMLIMIT]
4. It may pass the bottom edge by up to the height of the message window plus 50 pixels. [EV-GJS-CAMLIMIT]
5. An area smaller than the view is centred. [EV-GJS-CAMSMALL]
6. Zoom changes in steps of 5 percentage points. There are 27 steps from 25% to 160%. The centre of the view stays in place. [EV-GJS-CAMZOOM]
   - Caveat: GemRB sets these limits. BG2:EE may use others.

## Mathematical formulas

For an area larger than the view, with positions measured right and down from the top left corner of the area, and all sizes in the same units [EV-GJS-CAMLIMIT]:

- lowest left edge of the view = -64
- highest left edge of the view = area width - view width + 64
- lowest top edge of the view = 0
- highest top edge of the view = area height - view height + message window height + 50

## Boundary conditions

- From 25% to 160% there are (160 - 25) / 5 = 27 steps, so 28 zoom levels. [EV-GJS-CAMZOOM]

## Synthetic examples

All sizes are made up. The area is 2000 by 1500 pixels, the view 800 by 600 and the message window 150 high. Zoom is 100%.

- The left edge of the view may lie from -64 to 2000 - 800 + 64 = 1264. [EV-GJS-CAMLIMIT]
- The top edge may lie from 0 to 1500 - 600 + 150 + 50 = 1100. [EV-GJS-CAMLIMIT]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-CAMCENTRE | E2 | The view can be set to follow the selected character. On entering an area through a load it centres on the first selected party member. |
| EV-GJS-CAMLIMIT | E2 | The view can move 64 pixels past the left and right edges of an area and not past the top. At the bottom it can move 50 pixels further than the height of the message window. |
| EV-GJS-CAMSMALL | E2 | An area smaller than the view is centred. |
| EV-GJS-CAMZOOM | E2 | Zoom changes in steps of 5 percentage points, 27 in all, from 25% to 160%, around the centre of the view. |

## Unresolved questions

- What zoom limits, step size and movement limits does BG2:EE use?
- Are the 64 and 50 pixels counted before or after zoom is applied?
- What happens when an area is smaller than the view in only one direction?
- Does following stop when the player moves the view by hand?
- Whom does the view follow when several characters are selected, or none?
- Where is the view placed when an area is entered by travel instead of a load?

## Omitted sections

- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
- **State transitions**: the facts collected so far do not cover it.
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
