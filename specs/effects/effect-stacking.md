# Effect stacking

## Metadata

- Specification ID: SPEC-EFFECTS-EFFECT-STACKING
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-EQUIPTWICE, EV-GJS-STATMODES, EV-GJS-STATRECALC, EV-IESDP-ORDER

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how several effects on the same statistic combine into one value.

## Functional rules

IESDP documents the order of combination:

1. On a full reload of effects, those from equipment are applied in a set order of slots. Those
   from spells follow, in the order of casting. An effect gains no priority from its power or its
   duration. [EV-IESDP-ORDER]
2. Some effects put a fixed value in place first and add the cumulative changes to it afterwards.
   This is not stated for all effects. [EV-IESDP-ORDER]

The remaining rules are known only from GemRB:

3. A current statistic is derived anew from the base statistic and the effects active at that
   moment. An effect that has ended leaves no trace. [EV-GJS-STATRECALC]
4. An effect changes a statistic in one of three ways: it adds an amount, it sets a value, or it
   sets a percentage of the base value. [EV-GJS-STATMODES]
5. The percentage form discards the value reached so far. It is not a bonus on top of it.
   [EV-GJS-STATMODES]
6. Wearing two copies of one item gives the effects of both. [EV-GJS-EQUIPTWICE]

Rule 3 says which effects count, and rules 4 and 5 say what each one does to the value. Adding up
all the amounts is correct only when every active effect is of the adding kind.
[EV-GJS-STATRECALC, EV-GJS-STATMODES]

## Mathematical formulas

In GemRB, the calculation starts from the base value [EV-GJS-STATRECALC]. Each effect then turns
the value so far into a new value [EV-GJS-STATMODES]:

| Way of changing | New value |
| --- | --- |
| Add an amount | value so far + amount |
| Set a value | amount |
| Set a percentage | base value x percentage / 100 |

The facts do not say how a fractional result is rounded.

## Synthetic examples

The base value is 10 in every case. Effects are applied in the order shown.

| Effects | Working | Result | Evidence |
| --- | --- | --- | --- |
| Add 4, then set to 150% | 14, then 10 x 1.5 | 15 | EV-GJS-STATMODES |
| Set to 150%, then add 4 | 15, then 15 + 4 | 19 | EV-GJS-STATMODES |
| Two worn copies that add 2 | 12, then 12 + 2 | 14 | EV-GJS-EQUIPTWICE, EV-GJS-STATMODES |
| Two worn copies that set 18 | 18, then 18 | 18 | EV-GJS-EQUIPTWICE, EV-GJS-STATMODES |

The first two rows show why the order of effects matters.

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-EQUIPTWICE | E2 | Two worn copies of the same item both apply their effects. |
| EV-GJS-STATMODES | E2 | A statistic-changing effect can add to the value, set it, or set it to a percentage of the base value. The percentage form replaces the current value rather than adding to it. |
| EV-GJS-STATRECALC | E2 | A creature's current statistics are worked out afresh from its base statistics and the effects active at that moment. When an effect ends, its contribution disappears without a separate reversal. |
| EV-IESDP-ORDER | E1 | When all effects are reloaded, equipment effects apply in a fixed slot order before spell effects, which follow casting order. Power and duration do not matter. For some effects a fixed value is set first and cumulative ones are then added. |

## Unresolved questions

- Which effects use the fixed-value-first handling in rule 2?
- Does GemRB's percentage form count as a fixed value for that handling?
- How is a fractional percentage result rounded?
- Do two castings of the same spell both count, or does the newer one replace the older?
- Are there limits on the final value of a statistic, and when are they applied?
- Does BG2:EE also apply both copies of a worn item?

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
