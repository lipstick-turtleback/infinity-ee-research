# Global and local variables

## Metadata

- Specification ID: SPEC-AI-GLOBAL-AND-LOCAL-VARIABLES
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-TIMEREDGE, EV-GJS-TIMERLOCAL, EV-GJS-TIMERONCE, EV-GJS-TIMERRESTART

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers two ways for a script to measure time: a numbered timer that belongs
to a creature, and a deadline stored in a variable. The available facts say nothing about other
uses of variables.

## Terminology

- **Numbered timer**: a countdown held by one creature and identified by a number.
- **Variable deadline**: a future game time kept in a variable and compared with the present.
- **Tick**: the smallest step of game time used here.

## Functional rules

All of these rules are known only from GemRB. None is confirmed for BG2:EE.

1. Saving and loading loses numbered timers. Variable deadlines are part of the saved game.
   [EV-GJS-TIMERLOCAL]
2. A numbered timer gives the answer "expired" a single time. A variable deadline that has
   passed gives that answer whenever it is tested. [EV-GJS-TIMERONCE]
3. A creature has at most one timer for each number. Starting that number again discards the
   earlier countdown. [EV-GJS-TIMERRESTART]
4. The two kinds differ on the deadline tick itself, as the next section shows.
   [EV-GJS-TIMEREDGE]

## Boundary conditions

| Moment of the test | Numbered timer | Variable deadline |
| --- | --- | --- |
| On the deadline tick | Expired | Neither expired nor unexpired |
| One tick later | Expired, if not yet reported | Expired |

Evidence: [EV-GJS-TIMEREDGE, EV-GJS-TIMERONCE]. A script that tests a variable deadline for both
answers on the deadline tick gets "no" to both.

## Synthetic examples

- Both kinds are set to end at tick 100 and are tested on ticks 100, 101 and 102. The numbered
  timer reports expiry on tick 100 only. The variable deadline reports it on ticks 101 and 102.
  [EV-GJS-TIMEREDGE, EV-GJS-TIMERONCE]
- Timer 5 is started at tick 0 for 60 ticks, and again at tick 20 for 60 ticks. Only the second
  countdown exists, so it ends at tick 80, not at tick 60. [EV-GJS-TIMERRESTART]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-TIMEREDGE | E2 | At exactly the deadline tick a numbered timer counts as expired, while a variable deadline is neither expired nor unexpired until the next tick. |
| EV-GJS-TIMERLOCAL | E2 | A creature's own numbered timer is not kept in saved games. A deadline kept in a variable is. |
| EV-GJS-TIMERONCE | E2 | A numbered timer reports that it has expired only once. A variable deadline keeps reporting it. |
| EV-GJS-TIMERRESTART | E2 | Starting a timer again with the same number replaces it. |

## Unresolved questions

- How do global variables differ from local ones in scope, lifetime and saving?
- What value does a variable have before anything is stored in it?
- What does a numbered timer answer after its single report, and what if it was never started?
- Is a numbered timer's one report used up by any test, or only by one that leads to an action?
- Does BG2:EE also lose numbered timers when a game is loaded?
- Does the gap on the deadline tick exist in BG2:EE?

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
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
