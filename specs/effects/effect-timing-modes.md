# Effect timing modes

## Metadata

- Specification ID: SPEC-EFFECTS-EFFECT-TIMING-MODES
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-FXTIMING, EV-GEMRBDOC-EFFECTS, EV-IESDP-OP1, EV-IESDP-TIMING

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers what a timing mode decides: whether an effect stays attached, whether
it changes a base value, and whether it waits before acting.

## Functional rules

IESDP documents two modes:

1. Mode 1 usually makes its change to the creature's base statistic, after which the effect no
   longer exists. The word "usually" allows for exceptions. [EV-IESDP-TIMING]
2. Mode 9 leaves the effect attached to the creature, and it survives resurrection.
   [EV-IESDP-TIMING]

The remaining rules are known only from GemRB:

3. Each mode belongs to a limited, permanent or delayed group. [EV-GEMRB-FXTIMING]
4. A delayed effect does not keep its delayed mode. It changes to another mode when it triggers.
   [EV-GEMRB-FXTIMING]
5. Modes differ in whether an effect that uses them can be removed. [EV-GEMRB-FXTIMING]
6. The delay is dealt with after the tests on application. An active effect is then re-applied
   every cycle, in the original order, until it expires or is removed. [EV-GEMRBDOC-EFFECTS]
7. Effects from equipment are left out of saved games. [EV-GEMRBDOC-EFFECTS]

## Decision tables

| Question | Mode 1 | Mode 9 |
| --- | --- | --- |
| Is the effect still attached afterwards? | No | Yes |
| Is the base statistic changed? | Usually | Not stated |
| Is there an attached effect after resurrection? | No, it had already gone | Yes |

Evidence: [EV-IESDP-TIMING].

## Version differences

IESDP describes a difference in how effects on the attack rate change a value. It concerns the way
of changing the value. The fact does not link it to a timing mode. [EV-IESDP-OP1]

| Game | Several attack-rate effects together | Final-value mode |
| --- | --- | --- |
| Enhanced Editions | The numbers of attacks are added | Exists |
| Original BG2 | Encoded key values are added | Does not exist |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-FXTIMING | E2 | Timing modes are grouped as limited, permanent or delayed. Delayed effects change mode when they trigger; which modes can be removed differs. |
| EV-GEMRBDOC-EFFECTS | E2 | Outlines an effect's life: tests on application, delay handling, re-application each cycle in original order, expiry and removal. Equipment effects are not saved. |
| EV-IESDP-OP1 | E1 | In the Enhanced Editions, stacked attack-rate effects add their numbers of attacks. In original BG2 they add encoded key values instead. A final-value mode exists only in the Enhanced Editions. |
| EV-IESDP-TIMING | E1 | Creatures have base and modified statistics. Timing mode 1 usually changes the base value and disappears; mode 9 stays attached and survives resurrection. |

## Unresolved questions

- What is the full list of timing modes, and what does each one do?
- Which effects are exceptions to the usual behaviour of mode 1?
- Which mode does each delayed mode change to?
- Which modes can be removed by dispelling, by resting or by death?
- Do timing modes themselves differ between original BG2 and BG2:EE?
- Which timing mode do effects from worn equipment use?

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
- **Synthetic examples**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
