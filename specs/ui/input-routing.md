# Input routing

## Metadata

- Specification ID: SPEC-UI-INPUT-ROUTING
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-CLICKPRIORITY, EV-GJS-INPUTBLOCK, EV-GJS-INPUTFOCUS, EV-GJS-KEYPAUSE

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers what receives a click or a key press.

## Functional rules

All rules here are known only from GemRB.

### Clicks

1. When several things lie under the pointer, a creature is chosen first. A door comes next, and then a container or an exit. [EV-GJS-CLICKPRIORITY]
2. The world ignores clicks during a conversation or a cutscene. [EV-GJS-INPUTBLOCK]

### Keys

3. The window element that has the focus gets a key press first. The window it belongs to comes second. [EV-GJS-INPUTFOCUS]
4. The world view goes on receiving keys during a conversation. The cancel key still works then. The pause key arrives as well, but pausing is refused. [EV-GJS-INPUTFOCUS]
5. Outside a conversation, Space switches pause on, and off again. [EV-GJS-KEYPAUSE, EV-GJS-INPUTFOCUS]

## Decision tables

| Under the pointer | Chosen [EV-GJS-CLICKPRIORITY] |
| --- | --- |
| Creature and door | creature |
| Creature and exit | creature |
| Door and container | door |
| Door and exit | door |
| Container and exit | not known |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-CLICKPRIORITY | E2 | A creature under the pointer is chosen before a door, and a door before a container or an exit. |
| EV-GJS-INPUTBLOCK | E2 | During conversations and cutscenes the world does not react to clicks. |
| EV-GJS-INPUTFOCUS | E2 | A key press goes first to the window element that has the focus and then to the window. The world view keeps receiving keys during a conversation, so that the cancel key still works. The pause key arrives too, but pausing is refused then. |
| EV-GJS-KEYPAUSE | E2 | Space turns pause on and off. |

## Unresolved questions

- Which is chosen when a container and an exit overlap?
- If two creatures overlap, which one is chosen?
- Does a key that the focused element uses still reach the window or the world view?
- Which keys, if any, work during a cutscene?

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
- **Synthetic examples**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
