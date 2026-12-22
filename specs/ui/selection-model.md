# Selection model

## Metadata

- Specification ID: SPEC-UI-SELECTION-MODEL
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-SELECTEVENT, EV-GJS-SELECTSOUND, EV-GJS-SELECTVALID

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers which creatures can be selected and what follows from a change of selection.

## Functional rules

All rules here are known only from GemRB.

1. A creature can be selected only if it is alive and under the player's control. [EV-GJS-SELECTVALID]
2. Selecting a creature that is selected already has no effect. [EV-GJS-SELECTVALID]
3. A selected character speaks only if the result is that nobody else is selected. [EV-GJS-SELECTSOUND]
4. After every change, the panels about the selected characters are updated. Whether infravision is shown is decided again too. [EV-GJS-SELECTEVENT]

## Synthetic examples

The characters are made up. Nobody is selected at first.

- A is selected. A is the only one selected and speaks. [EV-GJS-SELECTSOUND]
- B is added to the selection. Two are now selected, so B does not speak. [EV-GJS-SELECTSOUND]
- A dead character C is chosen. The selection stays A and B. [EV-GJS-SELECTVALID]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-SELECTEVENT | E2 | Every change of selection updates the panels that show the selected characters, and whether infravision is shown. |
| EV-GJS-SELECTSOUND | E2 | A character speaks when selected only if it becomes the only one selected. |
| EV-GJS-SELECTVALID | E2 | Dead creatures and those not under the player's control cannot be selected. Selecting an already selected creature changes nothing. |

## Unresolved questions

- Must all selected characters have infravision for it to be shown, or is one enough?
- Is a selected character who dies or goes out of control removed from the selection?
- Which character do the panels show when several are selected?
- Can the selection be empty, and what do the panels show then?
- Does a character speak every time, or only sometimes?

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
