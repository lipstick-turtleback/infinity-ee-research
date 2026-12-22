# Message filtering

## Metadata

- Specification ID: SPEC-UI-MESSAGE-FILTERING
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-MSGLIMIT, EV-GJS-MSGLOG, EV-GJS-OPTFEEDBACK

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers which messages reach the message log and how long they stay in it.

## Functional rules

All rules here are known only from GemRB.

1. Messages belong to kinds. The player switches each kind on or off by itself, and so decides which appear in the log. [EV-GJS-OPTFEEDBACK]
2. A new message goes to the end of the log, and the log scrolls until it shows. It does not take the place of an older message. [EV-GJS-MSGLOG]
3. About 100 lines are kept. Older lines beyond that are removed. [EV-GJS-MSGLIMIT]

## Timing behaviour

- Old lines are removed half a second after messages stop arriving. The log can therefore be longer than its limit for a while. [EV-GJS-MSGLIMIT]
- During a conversation nothing is removed. [EV-GJS-MSGLIMIT]

## Synthetic examples

The counts are made up and the limit is taken as exactly 100. The log holds 95 lines, and 20 one-line messages arrive in quick succession. The log grows to 115 lines. Half a second after the last message the oldest 15 are removed. In a conversation all 115 would stay. [EV-GJS-MSGLOG, EV-GJS-MSGLIMIT]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-MSGLIMIT | E2 | The log keeps about 100 lines. Older lines are removed half a second after messages stop arriving. Nothing is removed during a conversation. |
| EV-GJS-MSGLOG | E2 | New messages are added at the end of the message log, and the log scrolls to show them. No message replaces an older one. |
| EV-GJS-OPTFEEDBACK | E2 | The player can choose which kinds of messages appear in the log. Each kind is switched on or off separately. |

## Unresolved questions

- Which kinds of messages can be switched, and which are on at first?
- Does switching a kind off hide messages already in the log?
- Does the log scroll to a new message even if the player has scrolled back to read?
- What is the exact limit, and does a long message that wraps count as several lines?
- Are lines above the limit removed as soon as a conversation ends?

## Omitted sections

- **Terminology**: the facts collected so far do not cover it.
- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
- **State transitions**: the facts collected so far do not cover it.
- **Mathematical formulas**: the facts collected so far do not cover it.
- **Evaluation order**: the facts collected so far do not cover it.
- **Boundary conditions**: the facts collected so far do not cover it.
- **Special cases**: the facts collected so far do not cover it.
- **Known quirks**: the facts collected so far do not cover it.
- **Decision tables**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
