# Action execution

## Metadata

- Specification ID: SPEC-AI-ACTION-EXECUTION
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-ACTDEAD, EV-GJS-ACTINSTANT, EV-GJS-ACTLONG, EV-GJS-ACTORDER, EV-GJS-ACTOTHER, EV-GJS-ACTSLEEP

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how a creature works through the actions it has been given, and when
an action is delayed, dropped or ignored.

## Terminology

- **Queue**: the actions a creature has been given and has not finished.
- **Lasting action**: one that needs time to finish, such as walking or attacking.
- **Instant action**: one of the script actions that can take effect at once.

## Functional rules

All of these rules are known only from GemRB. None is confirmed for BG2:EE.

1. Every creature has its own queue. It performs one action at a time, oldest first.
   [EV-GJS-ACTORDER]
2. A lasting action keeps its place at the front until it is finished. Nothing behind it starts
   before then. [EV-GJS-ACTLONG]
3. An instant action given to a creature with an empty queue takes effect immediately. If other
   actions are already queued, it joins them and waits. Only some script actions are instant.
   [EV-GJS-ACTINSTANT]
4. While a creature is asleep, most of its actions are discarded, not saved for later.
   [EV-GJS-ACTSLEEP]
5. A dead creature performs nothing, except for a small set of permitted actions.
   [EV-GJS-ACTDEAD]
6. A script may name another creature as the one to act. If there is no such creature, the
   action has no effect. [EV-GJS-ACTOTHER]

## Decision tables

What happens to an instant action, by the state of the creature that is to perform it:

| Creature | Queue | Result | Evidence |
| --- | --- | --- | --- |
| Does not exist | - | Nothing happens | EV-GJS-ACTOTHER |
| Dead | Any | Not performed, unless permitted for the dead | EV-GJS-ACTDEAD |
| Asleep | Any | Dropped, unless it is one of the exceptions | EV-GJS-ACTSLEEP |
| Awake | Empty | Takes effect at once | EV-GJS-ACTINSTANT |
| Awake | Not empty | Waits its turn | EV-GJS-ACTINSTANT |

## Synthetic examples

A creature with an empty queue is told to walk to a door, and then given an instant action. The
walk is already queued, so the instant action waits until the walk is finished. Given the other
way round, the instant action takes effect first and the walk starts afterwards.
[EV-GJS-ACTORDER, EV-GJS-ACTLONG, EV-GJS-ACTINSTANT]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-ACTDEAD | E2 | A dead creature carries out no actions, apart from a few that are allowed for it. |
| EV-GJS-ACTINSTANT | E2 | Some script actions take effect at once when nothing else is queued. Behind other actions they wait their turn. |
| EV-GJS-ACTLONG | E2 | Actions such as walking or attacking last until they are finished and hold back the actions behind them. |
| EV-GJS-ACTORDER | E2 | Each creature carries out its queued actions one at a time, in the order they were given. |
| EV-GJS-ACTOTHER | E2 | A script can give an action to another creature. If that creature does not exist, nothing happens. |
| EV-GJS-ACTSLEEP | E2 | A sleeping creature drops most actions instead of carrying them out. |

## Unresolved questions

- Which script actions are instant?
- Which actions survive sleep, and which may a dead creature still perform?
- Does falling asleep or dying clear actions that were queued earlier, or are they dropped only
  when their turn comes?
- When an action is given to another creature, does it join the end of that creature's queue?
- Can several short actions finish within the same moment, or is there a limit?
- Does BG2:EE follow any of these rules?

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
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
