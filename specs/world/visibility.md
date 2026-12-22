# Visibility

## Metadata

- Specification ID: SPEC-WORLD-VISIBILITY
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-FOGAUTOPAUSE, EV-GJS-FOGCREATURE, EV-GJS-FOGRANGE

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification says when the player can see a creature, and what the game may do when an enemy first appears.

## Functional rules

All rules are known only from GemRB.

1. A creature is shown only where the party can currently see. Terrain seen earlier remains on screen, but creatures on it do not. [EV-GJS-FOGCREATURE]
2. Current sight is built from every party member. Each reveals the surroundings up to that member's sight range, except where a wall blocks the view. [EV-GJS-FOGRANGE]
3. Sight range is usually 28 in GemRB's own units, and 2 for a blinded member. The size of a unit is not stated. [EV-GJS-FOGRANGE]
4. The game can pause by itself when an enemy comes into sight. [EV-GJS-FOGAUTOPAUSE]

## Decision tables

One creature and a party of two with an unblocked view, where only one member is blinded. Distances are in GemRB units. [EV-GJS-FOGRANGE, EV-GJS-FOGCREATURE]

| Distance to the sighted member | Distance to the blinded member | Creature is in sight |
| --- | --- | --- |
| 20 | 10 | yes, through the sighted member |
| 35 | 10 | no |
| 35 | 1 | yes, through the blinded member |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-FOGAUTOPAUSE | E2 | The game can pause automatically when an enemy comes into sight. |
| EV-GJS-FOGCREATURE | E2 | Creatures outside current sight are not shown, although remembered terrain is. |
| EV-GJS-FOGRANGE | E2 | Each party member reveals the area around itself up to its sight range, usually 28 in GemRB units, unless walls block the view. Blindness lowers this to 2. |

## Unresolved questions

- How do invisibility and stealth change what is shown?
- Is sight range measured to a creature's centre or to its edge?
- Is the automatic pause a player option, and does it repeat for each new enemy?
- Does an enemy that leaves sight and returns cause another pause?
- Do enemies see the party by the same range and wall rules?
- Does BG2:EE use the same usual and blinded ranges?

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
