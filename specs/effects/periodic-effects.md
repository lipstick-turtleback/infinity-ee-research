# Periodic effects

## Metadata

- Specification ID: SPEC-EFFECTS-PERIODIC-EFFECTS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRBDOC-EFFECTS, EV-GJS-PROJREPEAT

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers things that act more than once: areas that take effect repeatedly, and
the regular re-application of active effects.

## Functional rules

All of these rules are known only from GemRB. None is confirmed for BG2:EE.

1. An area may act a number of times. The pause between one time and the next is always the same.
   [EV-GJS-PROJREPEAT]
2. An area that lasts, such as a wall, goes on repeating until its time is over.
   [EV-GJS-PROJREPEAT]
3. Active effects are applied again every cycle, in the original order, until they expire or are
   removed. [EV-GEMRBDOC-EFFECTS]
4. Effects from equipment are not included in saved games. [EV-GEMRBDOC-EFFECTS]

Rules 1 and 3 describe different things. In rule 1 an area takes effect anew. In rule 3 an effect
that is already on a creature is kept up to date.

## Mathematical formulas

For an area that acts a fixed number of times, if each action itself takes no time
[EV-GJS-PROJREPEAT]:

    time from first to last action = (number of times - 1) x pause

## Synthetic examples

An area acts 4 times with a pause of 3 seconds. The last action comes (4 - 1) x 3 = 9 seconds after
the first. The numbers are invented. [EV-GJS-PROJREPEAT]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRBDOC-EFFECTS | E2 | Outlines an effect's life: tests on application, delay handling, re-application each cycle in original order, expiry and removal. Equipment effects are not saved. |
| EV-GJS-PROJREPEAT | E2 | An area can take effect several times with a fixed pause between. Lasting areas such as walls repeat until their time ends. |

## Unresolved questions

- Does an area act as soon as it appears, or only after the first pause?
- Does a lasting area act at the exact moment its time ends?
- Is a creature given a new saving throw each time the area acts?
- Do repeated actions of one area on the same creature stack, or replace each other?
- How do effects that deal damage over time, such as poison, set their interval?
- Does the timing of an area continue correctly after a saved game is loaded?

## Omitted sections

- **Terminology**: the facts collected so far do not cover it.
- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
- **State transitions**: the facts collected so far do not cover it.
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
