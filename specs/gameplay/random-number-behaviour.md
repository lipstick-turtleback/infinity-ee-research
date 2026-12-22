# Random number behaviour

## Metadata

- Specification ID: SPEC-GAMEPLAY-RANDOM-NUMBER-BEHAVIOUR
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-RNGLUCKY, EV-GJS-RNGONE

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification describes where random numbers come from and how evenly they are spread. It matters for repeatable tests and for comparing two engines.

## Functional rules

Both rules are known only from GemRB.

1. Every whole number in a requested range is equally likely, including the lowest and the highest. [EV-GJS-RNGLUCKY]
2. GemRB serves every random request from a single sequence, whose starting point comes from the clock when the program starts. One additional roll anywhere therefore changes the results that follow. This is a choice made by GemRB and says nothing about the original game. [EV-GJS-RNGONE]

## Mathematical formulas

chance of each value = 1 / (highest - lowest + 1) [EV-GJS-RNGLUCKY]

## Synthetic examples

- A roll from 1 to 20 has 20 possible values, so each has a chance of 5%. [EV-GJS-RNGLUCKY]
- A roll from 0 to 99 has 100 possible values, so each has a chance of 1%. [EV-GJS-RNGLUCKY]

## Comparison with GemRB

An engine need not copy the single sequence to match any known BG2:EE rule, because no evidence shows how BG2:EE does this. [EV-GJS-RNGONE]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-RNGLUCKY | E2 | Whole-number rolls are uniform over their range, including both ends. |
| EV-GJS-RNGONE | E2 | GemRB takes all random numbers from one shared sequence seeded from the clock at start-up, so every extra roll changes later results. |

## Unresolved questions

- Are rolls in BG2:EE uniform over the full range?
- Does BG2:EE use one sequence for everything or several?
- How is the sequence started in BG2:EE, and does loading a saved game affect it?
- Do rolls made only for show, such as sounds or animation, affect rolls that matter for the rules?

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
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
