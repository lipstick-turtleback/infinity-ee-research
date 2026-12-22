# Actor lifecycle

## Metadata

- Specification ID: SPEC-SIMULATION-ACTOR-LIFECYCLE
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-ACTORCORPSE, EV-GJS-ACTORSCHEDULE, EV-GJS-ACTORWAKE, EV-GJS-AREAONE, EV-IESDP-OP151, EV-IESDP-OP293

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers when a creature is present and active, what remains after its death, and how it can be replaced by another. The facts give only fragments of the full cycle.

## Functional rules

### Known only from GemRB

1. A creature can have hours in which it is present. Outside them it is neither drawn nor active. [EV-GJS-ACTORSCHEDULE]
2. An inactive creature starts to act when it comes into the player's view. [EV-GJS-ACTORWAKE]
3. A corpse is still drawn but no longer runs scripts. [EV-GJS-ACTORCORPSE]
4. GemRB keeps one area in memory apart from the areas that are still needed. Others are written to the saved state and read again when the party returns. [EV-GJS-AREAONE]
   - Caveat: the limit of one area is GemRB's own.

### Known from IESDP

5. In the Enhanced Editions, a creature that is off screen and out of combat stays active, but runs its scripts at about a third or a quarter of the usual rate. It also seems to move at half speed. An effect can switch this off. [EV-IESDP-OP293]
6. One effect replaces a creature with another. It treats the old creature in one of four ways: it is removed, killed normally, killed violently, or left alone. [EV-IESDP-OP151]
7. If the old creature is killed in this way, experience is given as usual. [EV-IESDP-OP151]

Rules 2 and 5 paint different pictures of a creature out of view: it waits to be seen, or it carries on more slowly. The facts do not say whether they are about the same creatures. Whether neutral creatures run scripts off screen is open as [CON-017](../../research/contradictions/CON-017.md).

## Decision tables

| Creature | Drawn | Active or running scripts | Evidence |
| --- | --- | --- | --- |
| Outside its hours | no | no | EV-GJS-ACTORSCHEDULE |
| Inactive, then seen by the player | not stated | starts to act | EV-GJS-ACTORWAKE |
| Off screen and out of combat, Enhanced Editions | not on screen | yes, at a reduced rate | EV-IESDP-OP293 |
| Corpse | yes | no | EV-GJS-ACTORCORPSE |

What happens to a creature that is replaced:

| Treatment | Old creature afterwards | Experience |
| --- | --- | --- |
| Removed | gone | not stated |
| Killed normally or violently | dead | given as usual |
| Left alone | still there | not stated |

[EV-IESDP-OP151]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-ACTORCORPSE | E2 | A corpse is still drawn but no longer runs scripts. |
| EV-GJS-ACTORSCHEDULE | E2 | Creatures can have hours in which they are present. Outside those hours they are neither drawn nor active. |
| EV-GJS-ACTORWAKE | E2 | A creature that is not active starts to act when it comes into the player's view. |
| EV-GJS-AREAONE | E2 | GemRB keeps one area in memory apart from areas that are still needed. Others are written to the saved state and read again on return. |
| EV-IESDP-OP151 | E1 | One effect replaces a creature with another. The old creature is removed, killed normally, killed violently or left alone. A kill gives experience as usual. |
| EV-IESDP-OP293 | E1 | In the Enhanced Editions, creatures off screen and out of combat run their scripts at about a third or a quarter of the usual rate. They also seem to move at half speed. An effect can switch this off. |

## Unresolved questions

- What makes a creature inactive rather than merely slowed, and can it become inactive again?
- Do neutral creatures run scripts off screen in BG2:EE?
- What does a creature do when its hours end while the player is watching or fighting it?
- How long does a corpse remain, and what happens to its belongings?
- What passes from the old creature to the one that replaces it, such as health or allegiance?
- How many areas does BG2:EE keep in memory, and does time pass for creatures in the others?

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
