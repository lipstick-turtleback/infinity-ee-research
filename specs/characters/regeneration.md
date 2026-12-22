# Regeneration

## Metadata

- Specification ID: SPEC-CHARACTERS-REGENERATION
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-CONREGEN, EV-IESDP-OP98

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers healing that a creature receives over time, from effects and from constitution.

## Functional rules

1. A regeneration effect heals in one of three patterns [EV-IESDP-OP98]:
   - 1 hit point each second;
   - a set number of hit points every given number of seconds;
   - 1 hit point after each interval.
2. A fourth pattern has a separate amount and interval. It exists only for effects stored in their own file. [EV-IESDP-OP98]
3. In GemRB, a high constitution heals a character over time. The constitution table gives the number of seconds between healings. [EV-GEMRB-CONREGEN]

## Mathematical formulas

Over a whole number of intervals [EV-IESDP-OP98]:

- first pattern: hit points healed = seconds
- second pattern: hit points healed = amount × seconds / interval in seconds

## Synthetic examples

The effects are made up. Over 60 seconds [EV-IESDP-OP98]:

- The first pattern heals 60 hit points.
- The second pattern, with 3 hit points every 10 seconds, heals 3 × 60 / 10 = 18 hit points.

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-CONREGEN | E2 | A high constitution heals a character over time. The constitution table gives the number of seconds between healings. |
| EV-IESDP-OP98 | E1 | Regeneration effects heal in one of three patterns: 1 hit point each second, a set number of hit points every given number of seconds, or 1 hit point after each interval. |

## Unresolved questions

- What unit does the interval of the third pattern use, and how does that pattern differ from the second with an amount of 1?
- How many hit points does each healing from constitution give?
- From which constitution does healing start, and what are the intervals?
- Do several regeneration effects, or an effect and constitution, add up?
- Does healing go on during rest, and is it faster then?
- Does the first healing come at once or after one interval?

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
