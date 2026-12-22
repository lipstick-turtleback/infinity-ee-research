# Effect lifecycle

## Metadata

- Specification ID: SPEC-EFFECTS-EFFECT-LIFECYCLE
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-FXAPPLY, EV-GEMRBDOC-EFFECTS, EV-GJS-EQUIPEFFECTS, EV-GJS-STATRECALC, EV-IESDP-TIMING

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification follows an effect from the attempt to apply it, through the time it is active,
to its end.

## State transitions

This table describes GemRB only.

| From | Event | To | Evidence |
| --- | --- | --- | --- |
| Attempted | Stopped by a test | Never applied | EV-GEMRB-FXAPPLY |
| Attempted | Passes, with a delay | Waiting | EV-GEMRBDOC-EFFECTS |
| Attempted | Passes, with no delay | Active | EV-GEMRBDOC-EFFECTS |
| Waiting | The delay ends | Active | EV-GEMRBDOC-EFFECTS |
| Active | Expiry or removal | Ended | EV-GEMRBDOC-EFFECTS |
| Item not worn | Item put on | Its effects are active | EV-GJS-EQUIPEFFECTS |
| Item worn | Item taken off | Its effects have ended | EV-GJS-EQUIPEFFECTS |

## Functional rules

IESDP documents the following about statistics and timing:

1. Creatures have base statistics and modified ones. An effect with timing mode 1 usually changes
   the base statistic and does not stay on the creature. One with timing mode 9 stays attached,
   and resurrection does not end it. [EV-IESDP-TIMING]

The remaining rules are known only from GemRB:

2. Before it takes hold, an effect can be stopped by any of these: its own probability, a limit on
   the target's level, an immunity, magic resistance, or a saving throw. [EV-GEMRB-FXAPPLY]
3. Magic resistance is tested before the saving throw. [EV-GEMRB-FXAPPLY]
4. An effect that passes these tests may have to wait out a delay. Once active, it is applied
   again each cycle, in the original order, until it expires or is removed.
   [EV-GEMRBDOC-EFFECTS]
5. Current statistics are not adjusted step by step. They are derived anew from the base
   statistics and whatever effects are active now. Once an effect ends it no longer counts, so
   nothing needs to be undone. [EV-GJS-STATRECALC]
6. A worn item's effects start when it is put on and stop when it is taken off. They are not
   stored in saved games. [EV-GJS-EQUIPEFFECTS, EV-GEMRBDOC-EFFECTS]

## Synthetic examples

A statistic has a base value of 10, and one active effect raises it by 3. The current value is 13.
When the effect ends, the value is worked out again from the base alone and is 10. Nothing is
subtracted. [EV-GJS-STATRECALC]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-FXAPPLY | E2 | An effect can be stopped by its probability, by a limit on the target's level, by an immunity, by magic resistance or by a saving throw. Magic resistance is checked before the saving throw. |
| EV-GEMRBDOC-EFFECTS | E2 | Outlines an effect's life: tests on application, delay handling, re-application each cycle in original order, expiry and removal. Equipment effects are not saved. |
| EV-GJS-EQUIPEFFECTS | E2 | Effects of worn items begin when the item is equipped and end when it is removed. |
| EV-GJS-STATRECALC | E2 | A creature's current statistics are worked out afresh from its base statistics and the effects active at that moment. When an effect ends, its contribution disappears without a separate reversal. |
| EV-IESDP-TIMING | E1 | Creatures have base and modified statistics. Timing mode 1 usually changes the base value and disappears; mode 9 stays attached and survives resurrection. |

## Unresolved questions

- Apart from resistance before saving throw, in what order are the tests made?
- Is probability rolled once for a whole spell or separately for each effect?
- Are the tests made when a delayed effect is applied, when it triggers, or both times?
- Which effects with timing mode 1 are exceptions to the usual rule?
- How long is one cycle of re-application, and are statistics derived anew in every cycle?
- How are equipment effects restored after loading, and does that change their order?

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
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
