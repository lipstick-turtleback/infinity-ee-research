# Panel lifecycle

## Metadata

- Specification ID: SPEC-UI-PANEL-LIFECYCLE
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-MSGSCROLL, EV-GJS-MSGSIZES

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how the message window changes height and when a scroll bar appears. Little is known about other panels.

## Functional rules

All rules here are known only from GemRB.

1. The message window can take any of three heights. The upper edge moves and the lower edge does not. [EV-GJS-MSGSIZES]
2. A window has a visible scroll bar only while its text is taller than the window. [EV-GJS-MSGSCROLL]

## Boundary conditions

- Text exactly as tall as its window has no scroll bar. [EV-GJS-MSGSCROLL]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-MSGSCROLL | E2 | A scroll bar is shown only when the text is taller than its window. |
| EV-GJS-MSGSIZES | E2 | The message window has three heights. It grows upwards and its lower edge stays in place. |

## Unresolved questions

- What makes the message window change height, and does it go through the three heights in a fixed order?
- Is the chosen height kept in a saved game?
- When the window grows, does the newest text stay in view?
- Which panels can the player hide, and which hide by themselves?
- Which panels close when a screen opens, and do they return when it closes?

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
- **Synthetic examples**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
