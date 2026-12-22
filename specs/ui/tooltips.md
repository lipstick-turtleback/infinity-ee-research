# Tooltips

## Metadata

- Specification ID: SPEC-UI-TOOLTIPS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-TIPACTOR, EV-GJS-TIPARROW, EV-GJS-TIPDELAY, EV-GJS-TIPUNROLL

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers when a hint appears, where it stands and what it says about creatures.

## Functional rules

All rules here are known only from GemRB.

1. A hint appears once the pointer has rested long enough. The player sets the time. [EV-GJS-TIPDELAY]
2. At the highest setting no hints appear. [EV-GJS-TIPDELAY]
3. The hint is centred on the place of the pointer. Near the edge of the screen it is moved so that all of it stays inside. [EV-GJS-TIPARROW]
4. In BG2 the pointer is not drawn while a hint is shown. [EV-GJS-TIPARROW]
5. The hint opens sideways, and one sound is played as it does. [EV-GJS-TIPUNROLL]
6. The hint for a creature gives its name and something about its health [EV-GJS-TIPACTOR]:
   - for a party member, the current and maximum hit points;
   - for any other creature, a word for how badly it is hurt.

## Mathematical formulas

- delay in milliseconds = 25 × setting, for every setting below the highest [EV-GJS-TIPDELAY]

## Synthetic examples

The setting of 30 is made up. It gives 25 × 30 = 750 milliseconds, or 0.75 seconds. [EV-GJS-TIPDELAY]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-TIPACTOR | E2 | The hint for a creature shows its name. For a party member it adds current and maximum hit points. For others it adds a word for how badly the creature is hurt. |
| EV-GJS-TIPARROW | E2 | In BG2 the pointer itself is not drawn while a hint is shown. The hint is centred on the place of the pointer and kept inside the screen. |
| EV-GJS-TIPDELAY | E2 | A hint appears after the pointer has rested for a time set by the player. The delay is 25 milliseconds for each point of the setting, so a setting of 50 gives 1.25 seconds. The highest setting turns hints off. |
| EV-GJS-TIPUNROLL | E2 | The hint paper unrolls sideways and a sound is played once. |

## Unresolved questions

- What is the highest setting, and which setting does a new game have?
- At a setting of 0, does the hint appear at once?
- How far may the pointer move before the hint disappears?
- How long does the opening take?
- Which words describe how hurt a creature is, and when is each used?
- Does a creature whose name is not yet known show a different hint?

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
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
