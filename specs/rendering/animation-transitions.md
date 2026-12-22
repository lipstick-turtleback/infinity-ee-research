# Animation transitions

## Metadata

- Specification ID: SPEC-RENDERING-ANIMATION-TRANSITIONS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-STANCEBACK, EV-GJS-STANCECAST, EV-GJS-STANCECORPSE, EV-GJS-STANCEONCE, EV-GJS-STANCESYNC, EV-GJS-STANCEUP

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers which animations repeat, which play once, and what follows them. The states themselves are in [animation-states](animation-states.md).

## Terminology

- **Plays once**: runs to its last picture and stays there.
- **Repeats**: starts again after its last picture.
- **Planned state**: the state a creature is due to show next.

## Functional rules

All of these rules are known only from GemRB.

1. Attacks, shooting, being hit, dying, falling asleep, lying dead and head turns play once and stay on the last picture. [EV-GJS-STANCEONCE]
2. Walking, standing and hiding repeat. [EV-GJS-STANCEONCE]
3. When an animation that plays once has finished, the creature moves on to its planned state. [EV-GJS-STANCEBACK]
4. A dead creature is an exception. It stays in its lying state, and only resurrection returns it to a standing state. [EV-GJS-STANCECORPSE]
5. Getting up is shown by playing an animation in reverse. [EV-GJS-STANCEUP]
6. When a creature leaves the spell preparation state, the casting sound stops. [EV-GJS-STANCECAST]
7. All parts of the picture advance together with the body, so they reach the last picture together. The default rate is 15 pictures per second. [EV-GJS-STANCESYNC]
8. A held or stunned creature freezes on one picture. [EV-GJS-STANCESYNC]

## Decision tables

| State | Plays | Afterwards |
| --- | --- | --- |
| Attack, shot, being hit, head turn | Once [EV-GJS-STANCEONCE] | Planned state [EV-GJS-STANCEBACK] |
| Falling asleep | Once [EV-GJS-STANCEONCE] | Planned state; when it comes is not stated [EV-GJS-STANCEBACK] |
| Dying, lying dead | Once [EV-GJS-STANCEONCE] | Stays lying until resurrected [EV-GJS-STANCECORPSE] |
| Walking, standing, hiding | Repeats [EV-GJS-STANCEONCE] | Not stated |
| Getting up | In reverse [EV-GJS-STANCEUP] | Not stated |
| Preparing a spell | Not stated | Casting sound stops on leaving [EV-GJS-STANCECAST] |

## Synthetic examples

- A made-up attack animation has 12 pictures, and standing is planned next. At 15 pictures per second it takes 12 / 15 = 0.8 seconds. The creature then stands. [EV-GJS-STANCESYNC, EV-GJS-STANCEBACK]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-STANCEBACK | E2 | After an animation that plays once, the creature goes on to the state planned next. |
| EV-GJS-STANCECAST | E2 | Leaving the spell preparation state stops the casting sound. |
| EV-GJS-STANCECORPSE | E2 | A dead creature stays in its lying state. Nothing but resurrection returns it to a standing state. |
| EV-GJS-STANCEONCE | E2 | Attacks, shooting, being hit, dying, falling asleep, lying dead and head turns play once and stay on the last picture. Walking, standing and hiding repeat. |
| EV-GJS-STANCESYNC | E2 | All parts of a creature's picture advance together with the body, at 15 pictures per second by default. Held and stunned creatures freeze on one picture. |
| EV-GJS-STANCEUP | E2 | Getting up is an animation played in reverse. |

## Unresolved questions

- Which animation is reversed for getting up: dying, falling asleep or another?
- Do casting and spell preparation play once or repeat?
- What sets the planned state, and what is it when nothing has been planned?
- Which animations can be cut short by a hit, a new order or death?
- Does the casting sound also stop when preparation ends normally in casting?
- When a hold or stun ends, does the frozen animation continue or start again?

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
