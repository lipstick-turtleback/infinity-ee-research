# Contextual actions

## Metadata

- Specification ID: SPEC-UI-CONTEXTUAL-ACTIONS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-MODALTOGGLE

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers modes that stay on until they are ended, such as stealth and bard song.

## Terminology

- **Mode**: a lasting activity of a character that the player switches on.

## Functional rules

Both rules are known only from GemRB.

1. Selecting a mode that is already on switches it off. [EV-GJS-MODALTOGGLE]
2. No more than one mode is on at a time. [EV-GJS-MODALTOGGLE]

## Decision tables

| Mode on now | Player selects | Modes on afterwards | Evidence |
| --- | --- | --- | --- |
| Bard song | bard song | none | EV-GJS-MODALTOGGLE |
| Stealth | stealth | none | EV-GJS-MODALTOGGLE |
| Stealth | a different mode | never both; which one stays is not stated | EV-GJS-MODALTOGGLE |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-MODALTOGGLE | E2 | Selecting an active mode again, such as stealth or bard song, turns it off. Only one mode is active at a time. |

## Unresolved questions

- Does choosing a second mode replace the first, or is it refused until the first ends?
- Which modes exist besides stealth and bard song?
- Which other actions end a mode, for example attacking, casting or moving?
- Is the limit of one mode counted for each character?
- Is there a delay before a mode can be switched on again?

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
- **Synthetic examples**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
