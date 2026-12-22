# Party AI

## Metadata

- Specification ID: SPEC-AI-PARTY-AI
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-PARTYAI, EV-GEMRB-SCRIPTSLOTS

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers which scripts a party member runs, and what the player's switch for party scripts changes.

## Functional rules

Both rules are known only from GemRB.

1. In GemRB, a creature has up to eight scripts, checked in this order: override, area, specific, a spare one, class, race, general, default. A script can end the pass, and the later ones are then not checked. [EV-GEMRB-SCRIPTSLOTS]
2. In GemRB, the player can switch party scripts off. A party member then runs only the override script. The player's own orders still work. [EV-GEMRB-PARTYAI]

## Decision tables

What a party member does in GemRB:

| Party scripts | Override script | The other seven | Player's orders |
| --- | --- | --- | --- |
| On | Checked first | Checked in order, until one ends the pass | Not stated by rule 1 |
| Off | Checked | Not checked | Carried out |

[EV-GEMRB-SCRIPTSLOTS, EV-GEMRB-PARTYAI]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-PARTYAI | E2 | The player can switch party scripts off. Then only a party member's first script, the override one, still runs, and the player's own orders still work. |
| EV-GEMRB-SCRIPTSLOTS | E2 | A creature has up to eight scripts, checked in a fixed order: override, area, specific, a spare one, class, race, general and default. A script can end the pass, and then the later ones are not checked. |

## Unresolved questions

- Does BG2:EE keep the override script running when party scripts are off?
- With party scripts on, can a script replace an order from the player?
- Does switching scripts off cancel actions that they have already queued?
- Is the switch for the whole party or for each member, and is it saved?
- Which of the eight scripts holds the one the player chooses for a character?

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
