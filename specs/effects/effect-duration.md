# Effect duration

## Metadata

- Specification ID: SPEC-EFFECTS-EFFECT-DURATION
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-FXTIMING, EV-IESDP-TIMING

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how an effect's timing mode decides whether its result is temporary or
lasting.

## Terminology

- **Base statistic**: the creature's underlying value.
- **Modified statistic**: the value that results once effects are taken into account.
- **Timing mode**: the property of an effect that decides when it acts and how long it lasts.

## Functional rules

1. A creature has both base and modified statistics, and an effect may act on either.
   [EV-IESDP-TIMING]
2. Timing mode 1 usually alters the base value. The effect itself is then gone, so no active
   effect remains to end or remove. IESDP says "usually", so exceptions exist.
   [EV-IESDP-TIMING]
3. An effect with timing mode 9 remains on the creature. It is still there after the creature has
   died and been resurrected. [EV-IESDP-TIMING]
4. GemRB sorts timing modes into three groups: limited, permanent and delayed. A delayed effect
   takes on another mode at the moment it triggers. [EV-GEMRB-FXTIMING]
5. In GemRB, the timing mode also affects whether an effect can be removed.
   [EV-GEMRB-FXTIMING]

## Decision tables

| Timing mode | Usually changes the base value | Effect stays attached |
| --- | --- | --- |
| 1 | Yes | No |
| 9 | Not stated | Yes, even through resurrection |

Evidence: [EV-IESDP-TIMING].

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-FXTIMING | E2 | Timing modes are grouped as limited, permanent or delayed. Delayed effects change mode when they trigger; which modes can be removed differs. |
| EV-IESDP-TIMING | E1 | Creatures have base and modified statistics. Timing mode 1 usually changes the base value and disappears; mode 9 stays attached and survives resurrection. |

## Unresolved questions

- Which effects with timing mode 1 do not change the base value, and what do they do instead?
- What other timing modes exist, and to which of GemRB's three groups does each belong?
- In what unit is a duration given, and how is it rounded to game time?
- Is the duration of a delayed effect counted from when it is applied or from when it triggers?
- Which modes can be removed, and by what means?
- Do effects with a limited duration end when the creature dies?

## Omitted sections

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
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
