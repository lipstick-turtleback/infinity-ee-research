# Area transitions

## Metadata

- Specification ID: SPEC-WORLD-AREA-TRANSITIONS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-EXITRULE

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers one question: when may the party leave an area through an exit?

## Terminology

- **Lead character**: the character standing at the exit.
- **Required member**: a party member who is alive and able to move.

## Functional rules

The only source is GemRB. BG2:EE may use another distance or another test.

1. In GemRB, an exit works only when every required member is in the same area as the lead character and close to that character. [EV-GJS-EXITRULE]
2. In GemRB, "close" means within 400 pixels. [EV-GJS-EXITRULE]
3. In GemRB, dead members and members who cannot move are not required members, so they do not hold the party back. [EV-GJS-EXITRULE]

## Decision tables

Each row describes the member who is hardest to gather. All others are assumed to be next to the lead character. [EV-GJS-EXITRULE]

| Alive | Can move | In the area | Distance to lead character | Party may leave |
| --- | --- | --- | --- | --- |
| yes | yes | yes | 250 pixels | yes |
| yes | yes | yes | 650 pixels | no |
| yes | yes | no | not applicable | no |
| yes | no | yes | 650 pixels | yes |
| no | not applicable | yes | 650 pixels | yes |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-EXITRULE | E2 | To leave through an exit, all living party members who can move must be in the area and near the character at the exit, within 400 pixels in GemRB. |

## Unresolved questions

- What happens to a living member who cannot move when the others leave: left behind, or moved along?
- Which conditions count as being unable to move?
- Is the distance a straight line, and does a member at exactly 400 pixels pass?
- Does BG2:EE use the same distance, and is it the same for every exit?
- Where does each member appear in the new area?
- What does the player see or hear when the exit is refused?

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
- **Synthetic examples**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
