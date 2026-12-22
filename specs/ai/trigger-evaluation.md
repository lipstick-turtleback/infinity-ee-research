# Trigger evaluation

## Metadata

- Specification ID: SPEC-AI-TRIGGER-EVALUATION
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRBDOC-TRIGGERS

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers what a script can learn about past events when it tests its conditions.
Very little is known: the only fact concerns who was last involved in an event.

## Functional rules

This rule is known only from GemRB's documentation. It is not confirmed for BG2:EE.

1. For certain kinds of event, an object remembers which creature was involved most recently.
   This holds for actors, doors, containers, traps and regions. [EV-GEMRBDOC-TRIGGERS]

## Synthetic examples

Creature A causes a remembered kind of event at a door. Creature B then causes the same kind of
event there. The door now remembers creature B for that kind of event. [EV-GEMRBDOC-TRIGGERS]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRBDOC-TRIGGERS | E2 | Doors, containers, traps, regions and actors remember the last creature involved in particular kinds of event. |

## Unresolved questions

- Which kinds of event are remembered, and for which kinds of object?
- How long does the memory last, and does it survive saving, loading or leaving the area?
- What does a script find if the remembered creature has died or no longer exists?
- Does a condition about an event stay true after the event, and for how long?
- In what order are the conditions of one script block tested, and does testing stop at the first
  that fails?
- How are negated and alternative conditions combined?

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
