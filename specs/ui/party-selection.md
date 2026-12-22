# Party selection

## Metadata

- Specification ID: SPEC-UI-PARTY-SELECTION
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-SELECTKEYS, EV-GJS-SHIFTSELECT

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers selecting party members by clicking them or with keys.

## Functional rules

All rules here are known only from GemRB.

1. A click on a party member makes that member the only one selected. If Shift is held, the member joins the current selection instead. [EV-GJS-SHIFTSELECT]
2. Six keys select fixed parts of the party, as listed below. [EV-GJS-SELECTKEYS]

| Key | Members selected |
| --- | --- |
| = | all |
| 0 | first half |
| - | second half |
| 7 | first pair |
| 8 | second pair |
| 9 | third pair |

## Synthetic examples

These assume a party of six, numbered in party order, and that halves and pairs follow that order. [EV-GJS-SELECTKEYS]

- 0 selects members 1 to 3, and - selects members 4 to 6.
- 8 selects members 3 and 4.
- After 8, a click on member 6 with Shift held gives members 3, 4 and 6. [EV-GJS-SHIFTSELECT]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-SELECTKEYS | E2 | In GemRB, the keys = , 0 and - select the whole party, its first half and its second half. The keys 7, 8 and 9 select the first, second and third pair. |
| EV-GJS-SHIFTSELECT | E2 | A click on a party member selects only that member. With Shift held the member is added to the selection. |

## Unresolved questions

- Do halves and pairs follow the order of the portraits?
- How is a party of five or fewer split into halves?
- Do the keys replace the selection, or can Shift make them add to it?
- What happens when a key covers a member who is dead or out of control?
- Does BG2:EE use the same keys?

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
