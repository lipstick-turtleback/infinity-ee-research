# AI quirks

## Metadata

- Specification ID: SPEC-QUIRKS-AI-QUIRKS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-SCRIPTNEUTRAL, EV-GJS-HELDSCRIPTS, EV-GJS-SCRIPTTICK, EV-IESDP-OP293

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Collects script behaviour that an engine author would probably get wrong by guessing. Sources differ on what happens off screen. Nothing here has been tested in BG2:EE.

## Functional rules

### Known only from GemRB

1. In GemRB, stunned and held creatures still run their scripts. The movement and attacks that result fail. Sleeping and webbed creatures do not run scripts at all. The surprise is that being unable to act has two different meanings. [EV-GJS-HELDSCRIPTS]
2. In GemRB, a creature evaluates its scripts once every 16 ticks, not on every tick. Turns are spread out, so creatures do not all think on the same tick. [EV-GJS-SCRIPTTICK]
3. In GemRB, a creature that is neither hostile nor with the party runs no scripts while it is off screen or in unexplored ground. A creature can be marked as an exception. [EV-GEMRB-SCRIPTNEUTRAL]

### Known from IESDP

4. In the Enhanced Editions, a creature that is off screen and out of combat still runs scripts, but at about a third or a quarter of the usual rate. An effect can switch this off. [EV-IESDP-OP293]
5. Such a creature also seems to move at half speed. The source is not certain of this. [EV-IESDP-OP293]

Rules 3 and 4 disagree about neutral creatures: one says that they stop, the other that creatures slow down. This is open as [CON-017](../../research/contradictions/CON-017.md).

## Decision tables

What each condition blocks, in GemRB:

| Condition | Scripts run | Movement and attacks |
| --- | --- | --- |
| Stunned or held | yes | fail |
| Asleep or webbed | no | not stated |

[EV-GJS-HELDSCRIPTS]

## Synthetic examples

- With made-up timing, a creature whose turn falls on tick 5 evaluates its scripts on ticks 5, 21 and 37. Another whose turn falls on tick 9 does so on ticks 9, 25 and 41. [EV-GJS-SCRIPTTICK]
- If the 16-tick interval were the usual rate in the Enhanced Editions, a third of it would mean one evaluation every 48 ticks, and a quarter one every 64. This joins facts from two sources and is not confirmed. [EV-GJS-SCRIPTTICK, EV-IESDP-OP293]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-SCRIPTNEUTRAL | E2 | In GemRB, creatures that are neither with the party nor hostile do not run scripts while off screen or in unexplored ground, unless marked to do so. |
| EV-GJS-HELDSCRIPTS | E2 | Scripts of stunned and held creatures keep running, although their movement and attacks fail. Scripts of sleeping and webbed creatures do not run. |
| EV-GJS-SCRIPTTICK | E2 | Each creature evaluates its scripts once every 16 ticks, a little over a second. Creatures take turns, so they do not all do it on the same tick. |
| EV-IESDP-OP293 | E1 | In the Enhanced Editions, creatures off screen and out of combat run their scripts at about a third or a quarter of the usual rate. They also seem to move at half speed. An effect can switch this off. |

## Unresolved questions

- Do neutral creatures off screen stop or only slow down in BG2:EE?
- Is the reduced rate a third or a quarter, and what decides between them?
- How often does BG2:EE evaluate scripts for a creature on screen?
- Do other disabling conditions stop scripts, or only the actions?
- When a stunned creature's scripted action fails, is it dropped or tried again later?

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
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
