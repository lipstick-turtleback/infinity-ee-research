# Response selection

## Metadata

- Specification ID: SPEC-DIALOGUE-RESPONSE-SELECTION
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-DLGJOURNAL, EV-GJS-DLGREPLY

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers what a reply consists of and what happens when it is chosen.

## Functional rules

All rules here are known only from GemRB.

1. Four parts of a reply are optional: a condition, the player's text, script actions and a journal entry. [EV-GJS-DLGREPLY]
2. Every reply either continues at another line or closes the conversation. It may continue in another conversation file. [EV-GJS-DLGREPLY]
3. If the chosen reply has a journal entry, that entry is added before any of the reply's actions run. [EV-GJS-DLGJOURNAL]

## Evaluation order

When a reply with both parts is chosen, the journal changes first and the actions follow. [EV-GJS-DLGJOURNAL] The point at which the next line appears, relative to the actions, is not known.

## Decision tables

| Reply has a journal entry | Reply has actions | Effect of choosing it | Evidence |
| --- | --- | --- | --- |
| no | no | only the next line or the end | EV-GJS-DLGREPLY |
| yes | no | entry added | EV-GJS-DLGJOURNAL |
| no | yes | actions run | EV-GJS-DLGREPLY |
| yes | yes | entry added, then actions run | EV-GJS-DLGJOURNAL |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-DLGJOURNAL | E2 | The journal entry of a reply is added when the reply is chosen, before its actions run. |
| EV-GJS-DLGREPLY | E2 | A reply can have a condition, player text, script actions and a journal entry. It either leads to another line, possibly in another conversation file, or ends the conversation. |

## Unresolved questions

- Is a reply with a false condition hidden, or shown but not selectable?
- What happens with a reply that has no player text: is it chosen automatically?
- In what order are replies shown?
- What happens when no reply is available?
- Is the condition tested again at the moment the player chooses?

## Omitted sections

- **Terminology**: the facts collected so far do not cover it.
- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
- **State transitions**: the facts collected so far do not cover it.
- **Mathematical formulas**: the facts collected so far do not cover it.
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
