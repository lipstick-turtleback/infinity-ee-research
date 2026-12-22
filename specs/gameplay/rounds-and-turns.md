# Rounds and turns

## Metadata

- Specification ID: SPEC-GAMEPLAY-ROUNDS-AND-TURNS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-ROUND, EV-GEMRB-TIME, EV-IESDP-TIMERS

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification gives the lengths of rounds and turns and shows how attacks are placed within a round.

## Functional rules

1. Time is counted at 15 ticks per second. [EV-IESDP-TIMERS, EV-GEMRB-TIME]
2. A round is given as 6 seconds, which is 90 ticks. [EV-IESDP-TIMERS, EV-GEMRB-TIME]
3. A combat round is given separately as 100 ticks. [EV-IESDP-TIMERS, EV-GEMRB-TIME]
4. In GemRB, a turn lasts 60 seconds and a game hour lasts 300 seconds. [EV-GEMRB-TIME]
5. In GemRB, the wait before the first attack depends on initiative, scaled to a round of 100 ticks. The gaps between later attacks come from dividing 90 ticks by the number of attacks. [EV-GEMRB-ROUND]
6. In GemRB, a half attack shows up as one extra attack in every second round. [EV-GEMRB-ROUND]
7. Rest moves game time forward. It does not move real time forward. [EV-IESDP-TIMERS]

Rules 2 and 3 give two lengths for a round, and rule 5 uses both within one mechanic. The question stays open in [CON-005](../../research/contradictions/CON-005.md).

## Mathematical formulas

- turn = 60 / 6 = 10 ordinary rounds = 900 ticks [EV-GEMRB-TIME]
- gap between later attacks in ticks = 90 / attacks in the round [EV-GEMRB-ROUND]

## Decision tables

Gaps in GemRB, from the formula above: [EV-GEMRB-ROUND]

| Attacks in the round | Gap in ticks | Gap in seconds |
| --- | --- | --- |
| 1 | 90 | 6 |
| 2 | 45 | 3 |
| 3 | 30 | 2 |
| 5 | 18 | 1.2 |

## Synthetic examples

- Ten ordinary rounds take 900 ticks and ten combat rounds take 1,000. The difference of 100 ticks is about 6.7 seconds. [EV-IESDP-TIMERS]
- A creature with two and a half attacks makes five attacks over two rounds: two in one and three in the other. [EV-GEMRB-ROUND]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-ROUND | E2 | Half attacks appear in alternate rounds. The first attack is delayed by initiative scaled to a 100-tick round; later ones are spaced by a 90-tick round divided by attacks. |
| EV-GEMRB-TIME | E2 | Uses 15 ticks per second, 6-second rounds (90 ticks), 60-second turns, a separate 100-tick attack round, and 300 seconds per game hour. |
| EV-IESDP-TIMERS | E1 | Time is counted at 15 ticks per second. A BG2 round is described as 6 seconds, but a combat round as 100 ticks. Game time advances during rest; real time does not. |

## Unresolved questions

- How long is a combat round in BG2:EE, and what is it used for? See CON-005.
- How is initiative turned into a delay within 100 ticks?
- Is the gap rounded when 90 does not divide evenly, for example with four attacks?
- Does the extra half attack fall in the first or the second round?
- When does a creature's round begin: at its first attack order or at a common moment?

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
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
