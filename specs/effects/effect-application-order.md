# Effect application order

## Metadata

- Specification ID: SPEC-EFFECTS-EFFECT-APPLICATION-ORDER
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-FXORDER, EV-IESDP-ORDER

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers the order in which a creature's active effects are applied. Order
matters when one effect sets a value and another adds to it.

## Functional rules

1. IESDP describes what happens when all effects are reloaded. Effects from equipment come first,
   in an order fixed by the slots. Effects from spells come next, in the order the spells were
   cast. [EV-IESDP-ORDER]
2. Neither an effect's power nor its duration changes its position. [EV-IESDP-ORDER]
3. Some effects are handled in two steps: a fixed value is set, and cumulative changes are added
   to it afterwards. IESDP limits this to some effects. [EV-IESDP-ORDER]
4. In GemRB, active effects are applied again in the order in which they are queued.
   [EV-GEMRB-FXORDER]

Rules 1 and 4 may differ. Rule 4 does not say that equipment effects are moved ahead of spell
effects, or that a reload sorts them. The facts do not settle whether the results are the same.

## Synthetic examples

A statistic has a base value of 10. A worn item adds 2, and a spell sets the value to 18.

| Method | Working | Result |
| --- | --- | --- |
| Equipment before spells (rule 1 alone) | 10 + 2 = 12, then set to 18 | 18 |
| Fixed value before additions (rule 3) | set to 18, then 18 + 2 | 20 |

Which row applies depends on whether the effect is one of those covered by rule 3.
[EV-IESDP-ORDER]

## Experiment scenarios

[EFFECTS-ORDER-001](../../scenarios/effects/EFFECTS-ORDER-001.json) asks whether reloading changes
the order of effects. It has not been executed. It separates three possible answers:

- equipment effects follow slot order after a reload, whatever order the items were put on in;
- the order in which the items were put on is kept;
- effects that set a value always come before cumulative ones.

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-FXORDER | E2 | Active effects are re-applied in queue order. |
| EV-IESDP-ORDER | E1 | When all effects are reloaded, equipment effects apply in a fixed slot order before spell effects, which follow casting order. Power and duration do not matter. For some effects a fixed value is set first and cumulative ones are then added. |

## Unresolved questions

- What is the fixed order of the equipment slots?
- Which effects use the two-step handling in rule 3?
- What events count as a reload: loading a game, changing area, changing equipment?
- Before any reload, is a newly equipped item applied before or after spells already active?
- If two effects both set a fixed value, does the later one win?
- Does GemRB's queue order ever differ from the order that IESDP describes?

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
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
