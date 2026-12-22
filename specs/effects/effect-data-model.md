# Effect data model

## Metadata

- Specification ID: SPEC-EFFECTS-EFFECT-DATA-MODEL
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-STATMODES, EV-IESDP-OP177, EV-IESDP-OP177SKIP, EV-IESDP-OP272, EV-IESDP-OP98, EV-IESDP-TIMING

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers what an effect must describe: which value it changes, how it changes it, how it repeats, and whether it holds another effect.

## Terminology

- **Base value**: a creature's own statistic.
- **Modified value**: the statistic after effects. [EV-IESDP-TIMING]
- **Outer and inner effect**: an effect that holds another, and the effect it holds. [EV-IESDP-OP177]

## Functional rules

### Changing a statistic

1. A creature has both base and modified statistics. [EV-IESDP-TIMING]
2. An effect with timing mode 1 usually changes the base value and then disappears. One with timing mode 9 stays attached and survives resurrection. [EV-IESDP-TIMING]
3. In GemRB, an effect that changes a statistic does so in one of three ways: it adds to the value, sets it, or sets it to a percentage of the base value. The percentage form replaces the current value and does not add to it. [EV-GJS-STATMODES]

### Repeating

4. Repeating effects run at intervals that depend on how fast the creature moves. Slow and disease double the interval. Haste halves it. [EV-IESDP-OP272]
5. A regeneration effect needs a pattern: 1 hit point each second, a set number of hit points every given number of seconds, or 1 hit point after each interval. [EV-IESDP-OP98]
   - Caveat: a fourth pattern with a separate amount and interval exists only for effects stored in their own file.

### Holding another effect

6. An effect can hold another that is stored separately. The outer one stays on the creature and runs the inner one each time. [EV-IESDP-OP177]
7. It can limit the inner effect to creatures of a given allegiance, race, class, sex or alignment. [EV-IESDP-OP177]
8. An effect that holds another can be set to skip chance, immunities and saving throws. [EV-IESDP-OP177SKIP]

## Mathematical formulas

- Percentage form in GemRB: new value = base value × percentage / 100. Rounding is not known. [EV-GJS-STATMODES]
- Repeat interval: usual interval × 2 if slowed or diseased, usual interval / 2 if hasted. [EV-IESDP-OP272]

## Synthetic examples

The values are made up.

A statistic has base value 10 and current value 14 [EV-GJS-STATMODES]:

| Effect | New value |
| --- | --- |
| Add 2 | 16 |
| Set to 2 | 2 |
| Set to 150 percent | 15 |

An effect that usually repeats every 6 seconds repeats every 12 on a slowed creature and every 3 on a hasted one. [EV-IESDP-OP272]

## Version differences

The kit of a creature can be used as a limit in rule 7 only in the Enhanced Editions. [EV-IESDP-OP177]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-STATMODES | E2 | A statistic-changing effect can add to the value, set it, or set it to a percentage of the base value. The percentage form replaces the current value rather than adding to it. |
| EV-IESDP-OP177 | E1 | An effect can hold another effect that is stored separately, and apply it only to creatures of a given allegiance, race, class, sex, alignment or, in the Enhanced Editions, kit. The outer effect stays on the creature and runs the inner one each time. |
| EV-IESDP-OP177SKIP | E1 | An effect that holds another can be set to skip chance, immunities and saving throws. |
| EV-IESDP-OP272 | E1 | Repeating effects run at intervals that depend on how fast the creature moves. Slow and disease double the interval and haste halves it. |
| EV-IESDP-OP98 | E1 | Regeneration effects heal in one of three patterns: 1 hit point each second, a set number of hit points every given number of seconds, or 1 hit point after each interval. |
| EV-IESDP-TIMING | E1 | Creatures have base and modified statistics. Timing mode 1 usually changes the base value and disappears; mode 9 stays attached and survives resurrection. |

## Unresolved questions

- When does an outer effect run the inner one: at each repeat, each update, or some other moment?
- When is timing mode 1 an exception and does not change the base value?
- If a creature is both slowed and diseased, is the interval doubled once or twice?
- Do the changes to the interval in rule 4 also apply to regeneration?
- When several effects change one statistic in different ways, in what order do they count?
- Does the outer effect make its own chance, immunity and saving throw tests as well as the inner one?

## Omitted sections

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
- **Implementation considerations**: the facts collected so far do not cover it.
