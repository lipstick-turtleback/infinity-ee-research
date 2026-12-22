# Derived statistics

## Metadata

- Specification ID: SPEC-CHARACTERS-DERIVED-STATS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-LEVELDRAIN, EV-GJS-STATCAP, EV-GJS-STATMODES, EV-GJS-STATRECALC

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how a creature's current statistics follow from its base statistics and the effects acting on it, with level drain as a worked case.

## Terminology

- **Base value**: a statistic before any effect is counted.
- **Current value**: the statistic after all active effects are counted.

## Functional rules

All rules here are known only from GemRB. None is confirmed for BG2:EE.

1. Current values are not carried over from earlier ones. They are worked out anew from the base values and the effects that are active at the time. [EV-GJS-STATRECALC]
2. An effect that ends simply stops contributing. Nothing has to be undone. [EV-GJS-STATRECALC]
3. An effect can change a statistic in one of three ways: add an amount, set a fixed value, or set a percentage of the base value. [EV-GJS-STATMODES]
4. The percentage form takes the place of the current value. It is not added on top. [EV-GJS-STATMODES]
5. Most statistics have a maximum, applied whenever they change. There is no general minimum. Caveat: whether BG2:EE has minimums is unknown. [EV-GJS-STATCAP]
6. Level drain is an exception to the missing minimum. Each drained level takes 4 from maximum and current hit points, but neither goes below 1. [EV-GJS-LEVELDRAIN]
7. Each drained level also reduces lore by 1 and most thief skills by 20, and makes all saving throws 1 worse. For every two drained levels the to-hit value is 1 worse. Lock picking does not change. [EV-GJS-LEVELDRAIN]

## Mathematical formulas

For one effect acting alone on a statistic [EV-GJS-STATMODES]:

| Form | Current value |
| --- | --- |
| Add | base + amount |
| Set | amount |
| Percentage | base × percentage / 100 |

If the statistic has a maximum, the result is then min(result, maximum). [EV-GJS-STATCAP]

## Synthetic examples

The base value is 40 in each case.

- An effect adds 15. The current value is 55. When the effect ends, the value is 40 again. [EV-GJS-STATMODES, EV-GJS-STATRECALC]
- An effect sets the statistic to 50% of base. The current value is 20, not 60. [EV-GJS-STATMODES]
- An effect adds 30 and the maximum is 60. The current value is 60, not 70. The maximum is an invented figure. [EV-GJS-STATMODES, EV-GJS-STATCAP]
- The statistic is a thief skill other than lock picking, and three levels are drained. The loss is 60, giving -20 if no minimum applies. [EV-GJS-LEVELDRAIN, EV-GJS-STATCAP]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-LEVELDRAIN | E2 | Each drained level lowers maximum and current hit points by 4, but never below 1, worsens all saves by 1, lowers most thief skills by 20 and lore by 1. To-hit worsens by 1 for every two levels. Lock picking is not affected. |
| EV-GJS-STATCAP | E2 | Most statistics have an upper limit applied when they change. No lower limit is applied in general. |
| EV-GJS-STATMODES | E2 | A statistic-changing effect can add to the value, set it, or set it to a percentage of the base value. The percentage form replaces the current value rather than adding to it. |
| EV-GJS-STATRECALC | E2 | A creature's current statistics are worked out afresh from its base statistics and the effects active at that moment. When an effect ends, its contribution disappears without a separate reversal. |

## Unresolved questions

- When effects of different forms act together, which one is counted first, and which one wins?
- How is a percentage result that is not a whole number rounded?
- What is the maximum for each statistic, and which statistics have none?
- Does BG2:EE apply minimums, for example to thief skills?
- When level drain is removed, do the lost current hit points return, or only the maximum?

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
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
