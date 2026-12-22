# Dialogue actions

## Metadata

- Specification ID: SPEC-DIALOGUE-DIALOGUE-ACTIONS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-DLGLATE

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers when the script actions attached to a reply are carried out.

## Functional rules

1. In GemRB, choosing a reply places its actions in a queue. They need not be finished when the conversation window closes, and may go on running afterwards. This is not confirmed for BG2:EE. [EV-GJS-DLGLATE]

## Boundary conditions

- The closing of the window is not a sign that a reply's actions are complete. Anything that depends on their results should not rely on it. [EV-GJS-DLGLATE]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-DLGLATE | E2 | Actions attached to a reply are queued and may still be running after the conversation window closes. |

## Unresolved questions

- Whose queue holds the actions: the speaker's, the player character's or a shared one?
- Are the actions of one reply finished before the conditions of the next line are tested?
- Do these actions clear orders that a character already had?
- Can the player interrupt the actions once the window has closed?
- What happens to waiting actions if their owner dies or leaves the area?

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
