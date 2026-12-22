# Zoom and scaling

## Metadata

- Specification ID: SPEC-UI-ZOOM-AND-SCALING
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-CAMZOOM, EV-GJS-CAMZOOMSAVE, EV-GJS-WHEELZOOM, EV-GJS-WINPACK

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers the zoom of the area view and the choice of interface size.

## Functional rules

All rules here are known only from GemRB.

### Zoom

1. The player zooms with the mouse wheel. [EV-GJS-WHEELZOOM]
2. Each step changes the zoom by 5 percentage points. There are 27 steps from 25% to 160%. The point at the centre of the view does not move. [EV-GJS-CAMZOOM]
   - Caveat: the limits belong to GemRB. BG2:EE may have others.
3. A saved game holds the zoom level, and loading the game brings it back. [EV-GJS-CAMZOOMSAVE]

### Interface size

4. The interface exists in several sizes. The largest one that fits both the width and the height of the screen is used. [EV-GJS-WINPACK]

## Boundary conditions

- At 160% the zoom cannot be raised further, and at 25% it cannot be lowered further. [EV-GJS-CAMZOOM]

## Synthetic examples

The interface sizes and the screen are made up. The sizes on offer are 800 × 600, 1000 × 800 and 1400 × 700. On a screen of 1200 × 900 the third is too wide. The second is the larger of the two that fit, so it is used. [EV-GJS-WINPACK]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-CAMZOOM | E2 | Zoom changes in steps of 5 percentage points, 27 in all, from 25% to 160%, around the centre of the view. |
| EV-GJS-CAMZOOMSAVE | E2 | The zoom level is stored in the saved game and restored on loading. |
| EV-GJS-WHEELZOOM | E2 | The mouse wheel changes the zoom. |
| EV-GJS-WINPACK | E2 | The interface comes in several sizes. The game takes the largest set that fits the height and width of the screen. |

## Unresolved questions

- Which zoom limits and step does BG2:EE use?
- Which interface sizes exist, and what happens on a screen smaller than all of them?
- If one size is wider and another taller, which counts as the largest?
- Can the player choose an interface size or scale the interface freely?
- Does zoom change the size of text and hints in the world?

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
