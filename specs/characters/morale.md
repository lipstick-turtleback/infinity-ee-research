# Morale

## Metadata

- Specification ID: SPEC-CHARACTERS-MORALE
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-CHARMBREAK, EV-GJS-DEATHREWARD, EV-GJS-MORALE, EV-GJS-PANICMOVE

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers when a creature panics, what it does while panicked, when it recovers, and when a charm on it is broken.

## Terminology

- **Breaking value**: the morale at which a given creature panics.

## State transitions

| State | Event | New state | Evidence |
| --- | --- | --- | --- |
| Steady | Morale falls to the breaking value or lower | Panicked | [EV-GJS-MORALE] |
| Panicked | Morale rises above the breaking value | Steady | [EV-GJS-MORALE] |
| Charmed | Hurt by the side that cast the charm | No longer charmed | [EV-GJS-CHARMBREAK] |

## Functional rules

All rules here are known only from GemRB. None is confirmed for BG2:EE.

1. A creature is panicked while its morale is equal to or below its breaking value. It recovers once morale is above that value. [EV-GJS-MORALE]
2. Base morale cannot be more than 20. [EV-GJS-MORALE]
3. Killing an enemy raises the killer's morale by 3. [EV-GJS-DEATHREWARD]
4. On panicking, a creature gives up the actions it had queued. It then either flees from whatever frightened it or wanders in random directions. [EV-GJS-PANICMOVE]
5. The choice between fleeing and wandering is made again each round. [EV-GJS-PANICMOVE]
6. Death ends any movement and active mode of the dead creature, together with poison, holding and stun. [EV-GJS-DEATHREWARD]
7. Harm done by the charming side ends the charm. [EV-GJS-CHARMBREAK]

## Boundary conditions

- Morale exactly equal to the breaking value means panic, not recovery. [EV-GJS-MORALE]

## Synthetic examples

The breaking value is 5 in both cases.

- Morale drops from 6 to 5, and the creature panics. It then kills an enemy, so morale becomes 8 and it recovers. [EV-GJS-MORALE, EV-GJS-DEATHREWARD]
- Morale is 2 when the creature kills an enemy. Morale becomes 5, which is not above the breaking value, so it stays panicked. [EV-GJS-MORALE, EV-GJS-DEATHREWARD]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-CHARMBREAK | E2 | A charm ends when the charmed creature is hurt by the side that charmed it. |
| EV-GJS-DEATHREWARD | E2 | A creature that kills an enemy gains 3 morale. Death ends poison, holding, stun, movement and modes on the dead creature. |
| EV-GJS-MORALE | E2 | A creature panics when its morale falls to its breaking value or below, and recovers when morale rises above it again. Base morale is limited to 20. |
| EV-GJS-PANICMOVE | E2 | A panicked creature drops its actions and either runs from the source or wanders at random. The choice is renewed every round. |

## Unresolved questions

- What else raises or lowers morale, and by how much?
- Does morale drift back to its base value over time?
- Does the limit of 20 also apply to current morale, for example after a kill?
- How likely is each choice between fleeing and wandering?
- Can a panicked creature attack, for instance when it is cornered?
- Does damage from an ally of the charmer who is outside the charmer's party count as harm by the charming side?

## Omitted sections

- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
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
