# Group selection

## Metadata

- Specification ID: SPEC-UI-GROUP-SELECTION
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-DRAGSELECT, EV-GJS-SHIFTSELECT

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers selecting several creatures with a rectangle, and adding to a selection.

## Functional rules

All rules here are known only from GemRB.

1. Dragging with the left mouse button held draws a rectangle. When the button is released, the creatures inside that the player can control become selected. [EV-GJS-DRAGSELECT]
2. Clicking a party member selects that member and nobody else. [EV-GJS-SHIFTSELECT]
3. Clicking a party member with Shift held adds the member to those already selected. [EV-GJS-SHIFTSELECT]

## Synthetic examples

The characters are made up. A and B are selected. A click on C leaves only C selected. A click on C with Shift held leaves A, B and C selected. [EV-GJS-SHIFTSELECT]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-DRAGSELECT | E2 | Dragging with the left button draws a rectangle. Releasing it selects the controllable creatures inside. |
| EV-GJS-SHIFTSELECT | E2 | A click on a party member selects only that member. With Shift held the member is added to the selection. |

## Unresolved questions

- Does a rectangle replace the selection, and does Shift change that?
- Does an empty rectangle clear the selection?
- Must a creature be wholly inside the rectangle, or is a part enough?
- How far must the pointer move before a click becomes a drag?
- Does a click with Shift on a member who is already selected remove that member?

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
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
