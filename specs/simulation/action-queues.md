# Action queues

## Metadata

- Specification ID: SPEC-SIMULATION-ACTION-QUEUES
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-ACTINSTANT, EV-GJS-ACTLONG, EV-GJS-ACTORDER, EV-GJS-ACTOTHER, EV-GJS-ACTSLEEP, EV-GJS-CUTACTORS, EV-GJS-MOVEREORDER, EV-GJS-PAUSEORDERS

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how a creature works through the orders and script actions given to it.

## Functional rules

All rules here are known only from GemRB. They are not confirmed BG2:EE behaviour.

### One creature

1. A creature carries out its queued actions one at a time, in the order in which they were given. [EV-GJS-ACTORDER]
2. Some actions, such as walking or attacking, last until they are finished. Actions behind them wait. [EV-GJS-ACTLONG]
3. Some script actions take effect at once, but only if nothing else is queued. Behind other actions they wait like the rest. [EV-GJS-ACTINSTANT]
4. A new move order does not wait behind the current one. It replaces it at once. [EV-GJS-MOVEREORDER]
5. An order to move to where the creature already stands ends its movement. [EV-GJS-MOVEREORDER]
6. A sleeping creature drops most actions. It does not keep them for later. [EV-GJS-ACTSLEEP]

Rule 4 is an exception to rule 1. The facts do not say whether it covers moves ordered by scripts as well.

### Several creatures

7. A script can give an action to another creature. If that creature does not exist, nothing happens. [EV-GJS-ACTOTHER]
8. Each part of a cutscene script names the creature that carries it out. All parts are queued at the same moment, so different creatures act side by side. [EV-GJS-CUTACTORS]

### While paused

9. The player can give orders while the game is paused. They are carried out once it resumes. [EV-GJS-PAUSEORDERS]
   - Caveat: this follows from the reported freezing of actions and needs confirming in play.

## Synthetic examples

The scenes are made up.

- A script queues a walk and then an instant action for one creature. The instant action happens when the walk is over. With an empty queue it would have happened at once. [EV-GJS-ACTINSTANT, EV-GJS-ACTLONG]
- A cutscene has a part for creature A and a part for creature B. Both start together. B does not wait for A to finish. [EV-GJS-CUTACTORS]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-ACTINSTANT | E2 | Some script actions take effect at once when nothing else is queued. Behind other actions they wait their turn. |
| EV-GJS-ACTLONG | E2 | Actions such as walking or attacking last until they are finished and hold back the actions behind them. |
| EV-GJS-ACTORDER | E2 | Each creature carries out its queued actions one at a time, in the order they were given. |
| EV-GJS-ACTOTHER | E2 | A script can give an action to another creature. If that creature does not exist, nothing happens. |
| EV-GJS-ACTSLEEP | E2 | A sleeping creature drops most actions instead of carrying them out. |
| EV-GJS-CUTACTORS | E2 | Each part of a cutscene script names the creature that carries it out. The parts are queued for their creatures at the same moment, so different creatures act side by side. |
| EV-GJS-MOVEREORDER | E2 | A new move order replaces the current one at once. Ordering a creature to where it already stands ends the movement. |
| EV-GJS-PAUSEORDERS | E2 | The player can give orders while the game is paused. They are carried out after it resumes. |

## Unresolved questions

- Does a new move order also clear other actions that are waiting in the queue?
- Does a new order other than a move replace the current action or wait behind it?
- Which script actions are instant?
- Which actions does a sleeping creature still carry out?
- If a cutscene names one creature in several parts, does it carry them out one after another?
- When several orders are given during a pause, does only the last one count?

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
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
