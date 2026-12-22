# Dialogue state machine

## Metadata

- Specification ID: SPEC-DIALOGUE-DIALOGUE-STATE-MACHINE
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-DLGFIRST, EV-GJS-DLGFREEZE, EV-GJS-DLGREPLY, EV-GJS-PAUSEDIALOG

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification describes the course of a conversation: how it opens, how replies move it on, how it ends, and what happens to the game world meanwhile.

## Terminology

- **Line**: something the other speaker says.
- **Starting line**: a line at which a conversation may open.
- **Reply**: a choice that leads on from a line.

## State transitions

All of these are known only from GemRB.

| From | Event | To | Evidence |
| --- | --- | --- | --- |
| No conversation | at least one starting line has a true condition | the first such line | EV-GJS-DLGFIRST |
| No conversation | no starting line has a true condition | no conversation | EV-GJS-DLGFIRST |
| A line | reply that leads to another line | that line | EV-GJS-DLGREPLY |
| A line | reply that ends the conversation | no conversation | EV-GJS-DLGREPLY |

## Functional rules

All rules here are known only from GemRB.

1. Starting lines have a fixed order. The conversation opens at the earliest one whose condition holds. If no condition holds, no conversation takes place. [EV-GJS-DLGFIRST]
2. A reply may carry a condition, text for the player, script actions and a journal entry. [EV-GJS-DLGREPLY]
3. Each reply has one of two outcomes: it leads to a further line or it ends the conversation. The further line may belong to a different conversation file. [EV-GJS-DLGREPLY]
4. The game world stands still during a conversation in BG2:EE. The source is a set of settings in the conversation files, not play. [EV-GJS-DLGFREEZE]
5. In GemRB, the game runs again after a conversation, even if it was paused beforehand. [EV-GJS-PAUSEDIALOG]

## Synthetic examples

A character has starting lines A, B and C in that order. The conditions of B and C are true and that of A is false. The conversation opens at B. C is not used, although its condition is also true. [EV-GJS-DLGFIRST]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-DLGFIRST | E2 | A conversation opens at the first starting line, in a fixed order, whose condition is true. If none is true, there is no conversation. |
| EV-GJS-DLGFREEZE | E2 | Conversations in BG2:EE stop the game world while they are open. |
| EV-GJS-DLGREPLY | E2 | A reply can have a condition, player text, script actions and a journal entry. It either leads to another line, possibly in another conversation file, or ends the conversation. |
| EV-GJS-PAUSEDIALOG | E2 | In GemRB the end of a conversation clears an earlier pause. |

## Unresolved questions

- What decides the fixed order of starting lines?
- What happens when a line has no reply whose condition is true?
- Do some conversations in BG2:EE let the game world keep running?
- Does BG2:EE also lift an earlier pause when a conversation ends?
- What happens if a speaker dies, leaves or becomes hostile during a conversation?

## Omitted sections

- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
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
