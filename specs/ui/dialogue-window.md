# Dialogue window

## Metadata

- Specification ID: SPEC-UI-DIALOGUE-WINDOW
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-MSGDIALOG, EV-GJS-MSGSIZES

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how the message window changes height, above all for a conversation.

## Functional rules

All rules here are known only from GemRB.

1. The message window has three heights. Its lower edge is fixed, so a change of height moves the upper edge. [EV-GJS-MSGSIZES]
2. The start of a conversation sets the window to the largest height. [EV-GJS-MSGDIALOG]
3. The end of the conversation brings back the height from before it. [EV-GJS-MSGDIALOG]

## Synthetic examples

The starting heights are made up. A window at its smallest height goes to the largest when a conversation starts, and back to the smallest when it ends. A window already at the largest does not change. [EV-GJS-MSGDIALOG]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-MSGDIALOG | E2 | When a conversation starts the message window takes its largest height. Afterwards it returns to the height it had. |
| EV-GJS-MSGSIZES | E2 | The message window has three heights. It grows upwards and its lower edge stays in place. |

## Unresolved questions

- How tall is each of the three heights?
- Can the player change the height during a conversation, and does that affect the height afterwards?
- Does BG2:EE hold conversations in the message window or in a window of their own?
- How are replies listed, and can they be chosen with number keys?
- What does the window show when a conversation line has no reply to choose?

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
