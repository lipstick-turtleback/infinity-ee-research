# Initiative

## Metadata

- Specification ID: SPEC-COMBAT-INITIATIVE
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-INIT, EV-IESDP-OP190, EV-IESDP-OP22

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes the random part of when an attack happens, and how speed and luck bear on it. Little is
documented, and the full formula is not established.

## Terminology

- **Attack speed**: a number from 0 to 10. Lower is better.
- **Initiative roll**: the random value linked to an attack's timing.

## Functional rules

1. Attack speed runs from 0, the best, to 10, the worst. [EV-IESDP-OP190]
2. Physical speed effects replace one another. Only the one applied last counts. [EV-IESDP-OP190]
   Whether haste combines with them is disputed:
   [CON-009](../../research/contradictions/CON-009.md).
3. The initiative roll is a six-sided die minus 4. [EV-IESDP-OP22]
4. Luck shifts the initiative roll, as it does other rolls, but cannot push a die past its own
   limits. [EV-IESDP-OP22]

Caveat for rules 3 and 4: some formulas in the source may come from reverse engineering. Only its
general description is used here. [EV-IESDP-OP22]

What luck does to the extremes of an attack roll is a separate dispute:
[CON-002](../../research/contradictions/CON-002.md). It does not concern initiative.

## Boundary conditions

- The die gives 1 to 6, so the roll lies between −3 and +2. [EV-IESDP-OP22]
- Luck cannot widen that range, because the die stays within its limits. [EV-IESDP-OP22]

## Synthetic examples

| Die | Luck | Limited die | Initiative roll |
| --- | --- | --- | --- |
| 4 | 0 | 4 | 0 |
| 6 | 0 | 6 | 2 |
| 1 | 0 | 1 | −3 |

[EV-IESDP-OP22]

The table leaves luck at 0 because its direction is not known for this roll.

## Comparison with GemRB

GemRB joins the two parts: weapon speed after modifiers, plus a luck-adjusted value from −3 to +2,
with the result kept between 0 and 10. This record may rest on reverse engineering. It may only be
used to suggest an experiment and is not a rule of this specification. [EV-GEMRB-INIT]

An experiment could give attackers different weapon speeds, repeat many rounds, and note when each
attack starts.

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-INIT | E2 | Initiative is weapon speed after modifiers plus a luck-adjusted value from -3 to +2, limited to 0 to 10. |
| EV-IESDP-OP190 | E1 | Physical speed effects do not add up; the last one applied wins. Attack speed ranges from 0 (best) to 10 (worst). |
| EV-IESDP-OP22 | E1 | Luck shifts individual die rolls but keeps them within the limits of the die. Affected rolls include the attack roll, weapon damage dealt, non-weapon damage taken and attack initiative, which is a six-sided roll minus 4. |

## Unresolved questions

- How are attack speed and the initiative roll combined in BG2:EE?
- Does good luck lower the initiative roll, which would help, or raise it?
- Is the roll made for every attack, once per round, or once per fight?
- What amount of game time does one point of initiative stand for?
- What happens when two creatures get the same initiative?

## Omitted sections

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
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
