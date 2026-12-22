# Effect expiration

## Metadata

- Specification ID: SPEC-EFFECTS-EFFECT-EXPIRATION
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-FXTIMING, EV-GEMRBDOC-EFFECTS

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how an effect comes to an end, and which effects have an end at all.

## State transitions

This table describes GemRB only.

| From | Event | To |
| --- | --- | --- |
| Delayed | The effect triggers | Active, with a new timing mode |
| Active | Its time runs out | Ended |
| Active, in a removable mode | It is removed | Ended |

Evidence: [EV-GEMRB-FXTIMING, EV-GEMRBDOC-EFFECTS].

## Functional rules

All of these rules are known only from GemRB. None is confirmed for BG2:EE.

1. An effect is limited, permanent or delayed, according to its timing mode.
   [EV-GEMRB-FXTIMING]
2. A delayed effect changes its mode when it triggers. How it ends is therefore decided by the
   new mode, not the delayed one. [EV-GEMRB-FXTIMING]
3. An active effect is applied again in every cycle, in its original order, until it expires or
   is removed. [EV-GEMRBDOC-EFFECTS]
4. Expiry and removal are separate ways to end. Whether an effect can be removed depends on its
   mode. [EV-GEMRBDOC-EFFECTS, EV-GEMRB-FXTIMING]
5. Effects from equipment are not written to a saved game. [EV-GEMRBDOC-EFFECTS]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-FXTIMING | E2 | Timing modes are grouped as limited, permanent or delayed. Delayed effects change mode when they trigger; which modes can be removed differs. |
| EV-GEMRBDOC-EFFECTS | E2 | Outlines an effect's life: tests on application, delay handling, re-application each cycle in original order, expiry and removal. Equipment effects are not saved. |

## Unresolved questions

- Is an effect still applied on the exact moment its time runs out?
- Which mode does each kind of delayed effect change to?
- Which modes can be removed, and which cannot?
- Can a delayed effect be removed before it triggers?
- Does time spent resting or travelling count towards expiry?
- How are equipment effects brought back after a saved game is loaded?

## Omitted sections

- **Terminology**: the facts collected so far do not cover it.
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
- **Synthetic examples**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
