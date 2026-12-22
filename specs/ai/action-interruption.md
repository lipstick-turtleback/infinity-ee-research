# Action interruption

## Metadata

- Specification ID: SPEC-AI-ACTION-INTERRUPTION
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-ACTDEAD, EV-GJS-ACTSLEEP

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers the conditions that stop a creature from carrying out its actions.
Only sleep and death are known so far.

## Functional rules

Both rules are known only from GemRB and are not confirmed for BG2:EE.

1. Sleep causes most actions to be lost. They are not performed while the creature sleeps, and
   they are not held back for when it wakes. [EV-GJS-ACTSLEEP]
2. Death prevents every action except a few that are specifically allowed. [EV-GJS-ACTDEAD]

## Decision tables

| State of the creature | Ordinary action | Excepted action |
| --- | --- | --- |
| Asleep [EV-GJS-ACTSLEEP] | Dropped | Carried out |
| Dead [EV-GJS-ACTDEAD] | Not carried out | Carried out |

The exceptions for sleep and for death may be different sets. The facts do not list either.

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-ACTDEAD | E2 | A dead creature carries out no actions, apart from a few that are allowed for it. |
| EV-GJS-ACTSLEEP | E2 | A sleeping creature drops most actions instead of carrying them out. |

## Unresolved questions

- Which actions are the exceptions for a sleeping creature, and which for a dead one?
- Is an action that is already under way when sleep or death begins cut short, or completed?
- Do other states, such as stun, hold, fear or confusion, interrupt actions?
- Does a new order from the player or from a script replace the action in progress?
- Does taking damage interrupt any action, for example the casting of a spell?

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
