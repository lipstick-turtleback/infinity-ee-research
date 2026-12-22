# Animation states

## Metadata

- Specification ID: SPEC-RENDERING-ANIMATION-STATES
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-STANCEATTACK, EV-GJS-STANCEEMPTY, EV-GJS-STANCEHEAD, EV-GJS-STANCES, EV-GJS-STANCESYNC, EV-IESDP-OP53

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers which animation state a creature can show, how some states are chosen, and what an effect that changes a creature's look does. How one state follows another is in [animation-transitions](animation-transitions.md).

## Terminology

- **State**: what the creature is shown doing, such as walking or being hit.
- **Look**: the set of pictures that represents the creature.

## Functional rules

### Rules known only from GemRB

1. A creature shows exactly one state at a time. [EV-GJS-STANCES]
2. The known states are listed below. The source does not call the list complete. [EV-GJS-STANCES]
   - Moving and resting: walking, standing at rest, standing ready, turning the head, hiding.
   - Acting: attacking, shooting, preparing a spell, casting.
   - Harm and recovery: being hit, dying, lying dead, sleeping, getting up.
3. A melee attack shows a slash, a backslash or a jab. The choice is random for each attack. Weights that depend on the weapon make some movements more likely than others. [EV-GJS-STANCEATTACK]
4. On each tick, an idle standing creature has a 1 in 25 chance of turning its head. [EV-GJS-STANCEHEAD]
5. A creature that has no pictures for its current state is invisible while in that state. [EV-GJS-STANCEEMPTY]
   - Caveat: this is how GemRB treats missing pictures. BG2:EE may treat them differently.
6. Every part of a creature's picture advances in step with the body. The default rate is 15 pictures per second. [EV-GJS-STANCESYNC]
7. A held or stunned creature freezes on one picture. [EV-GJS-STANCESYNC]

### Changing a creature's look

8. According to IESDP, one effect changes only how a creature looks. [EV-IESDP-OP53]
9. If several such changes are active, one marked as high priority wins, whatever order they arrived in. [EV-IESDP-OP53]
10. Applied permanently, the change replaces the creature's basic look and cannot be removed. [EV-IESDP-OP53]

## Synthetic examples

- A made-up animation of 30 pictures lasts 30 / 15 = 2 seconds at the default rate. [EV-GJS-STANCESYNC]
- Over 100 idle ticks, a creature starts 100 / 25 = 4 head turns on average, ignoring the time the turns take. [EV-GJS-STANCEHEAD]
- A high-priority change of look is applied first and a normal one second. The high-priority look is shown. The result is the same in the opposite order. [EV-IESDP-OP53]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-STANCEATTACK | E2 | Each melee attack shows one of three movements, a slash, a backslash or a jab. The choice is random, with weights that depend on the weapon. |
| EV-GJS-STANCEEMPTY | E2 | Some creatures have no pictures for some states. They are invisible while in such a state. |
| EV-GJS-STANCEHEAD | E2 | A creature standing idle sometimes turns its head. The chance is 1 in 25 on each tick. |
| EV-GJS-STANCES | E2 | A creature shows one animation state at a time. States include walking, standing at rest, standing ready, attacking, shooting, casting, preparing a spell, being hit, dying, lying dead, sleeping, getting up, turning the head and hiding. |
| EV-GJS-STANCESYNC | E2 | All parts of a creature's picture advance together with the body, at 15 pictures per second by default. Held and stunned creatures freeze on one picture. |
| EV-IESDP-OP53 | E1 | One effect changes only how a creature looks. A change marked as high priority wins over others, whatever the order. If applied permanently it replaces the creature's basic look and cannot be removed. |

## Unresolved questions

- What are the weights of slash, backslash and jab for each kind of weapon?
- When does a standing creature stand at rest, and when does it stand ready?
- What does BG2:EE show when pictures for a state are missing?
- Which look wins when two changes have the same priority?
- Can a temporary change of look still be applied over a permanent one?
- Which picture does a held or stunned creature freeze on?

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
- **Decision tables**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
