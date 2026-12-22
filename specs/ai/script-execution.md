# Script execution

## Metadata

- Specification ID: SPEC-AI-SCRIPT-EXECUTION
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-ACTINSTANT, EV-GJS-HELDSCRIPTS

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers whether a disabled creature's scripts still run, and when the actions
that a script orders take effect.

## Functional rules

All of these rules are known only from GemRB. None is confirmed for BG2:EE.

1. Stun and hold do not stop a creature's scripts. They do make its movement and its attacks
   fail. [EV-GJS-HELDSCRIPTS]
2. Sleep and web do stop the creature's scripts. [EV-GJS-HELDSCRIPTS]
3. Certain script actions happen immediately, provided that the creature has nothing else
   queued. Otherwise they are performed after the actions ahead of them. [EV-GJS-ACTINSTANT]

## Decision tables

| State | Do scripts run? | Does movement or attack succeed? |
| --- | --- | --- |
| Stunned | Yes | No |
| Held | Yes | No |
| Asleep | No | Not stated |
| Webbed | No | Not stated |

Evidence: [EV-GJS-HELDSCRIPTS].

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-ACTINSTANT | E2 | Some script actions take effect at once when nothing else is queued. Behind other actions they wait their turn. |
| EV-GJS-HELDSCRIPTS | E2 | Scripts of stunned and held creatures keep running, although their movement and attacks fail. Scripts of sleeping and webbed creatures do not run. |

## Unresolved questions

- How often does a script run, and does the distance from the party change that?
- In what order are the scripts of one creature tried, and does the first match end the search?
- Can a held or stunned creature still perform scripted actions other than moving and attacking,
  such as speaking or changing a variable?
- Do scripts run for creatures that are dead, paralysed, petrified or confused?
- Which script actions take effect immediately?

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
- **Synthetic examples**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
