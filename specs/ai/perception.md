# Perception

## Metadata

- Specification ID: SPEC-AI-PERCEPTION
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-SEEHIDDEN, EV-GJS-SEEMEMORY, EV-GJS-SEERANGE, EV-GJS-SEEWALLS, EV-GJS-SELSEEN, EV-IESDP-OP193, EV-IESDP-OP262, EV-IESDP-OP69

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers which creatures another creature can see, how sight range is measured, and what effects change it.

## Terminology

- **Sight unit**: 32 pixels across, or 24 pixels up or down. [EV-IESDP-OP262]

## Functional rules

### Seeing

1. In GemRB, one creature sees another if both are in the same area, the other is within sight range, and the line of sight is clear. [EV-GJS-SEERANGE]
2. Usual sight range is 14 units. Effects can change it. Fog is cleared to 23 units at most. [EV-IESDP-OP262]
3. In GemRB, a creature searching for a target finds only creatures it can see. This leaves out unseen creatures, those out of range and those behind walls. [EV-GJS-SELSEEN]
4. In GemRB, when a door, region or area looks for creatures, only distance matters. Walls do not block it. [EV-GJS-SEEWALLS]
5. In GemRB, a creature remembers the last creature it saw. Scripts can refer to it later. [EV-GJS-SEEMEMORY]

### Hidden and invisible creatures

6. In GemRB, script tests for sight come in more than one kind. One ignores hidden creatures. Another can find invisible ones. [EV-GJS-SEEHIDDEN]
7. An effect lets a creature's scripts attack invisible creatures. It also lets the creature aim spells at creatures with improved invisibility. [EV-IESDP-OP193]
8. Non-detection protects against effects that reveal invisible creatures. It does not protect against removal of illusions. [EV-IESDP-OP69]

## Mathematical formulas

Range is measured on the ground, so a distance up or down the screen covers fewer pixels than the same distance across it. [EV-GJS-SEERANGE, EV-IESDP-OP262]

- pixels across = 32 × units, or 16 × feet
- pixels up or down = 24 × units, or 12 × feet

The first form is IESDP's, the second GemRB's (ten feet are 160 or 120 pixels). Together they make one unit equal to 2 feet.

| Range | Across | Up or down |
| --- | --- | --- |
| Usual sight, 14 units | 448 pixels | 336 pixels |
| Fog limit, 23 units | 736 pixels | 552 pixels |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-SEEHIDDEN | E2 | One kind of script test for sight ignores hidden creatures. Another kind can find invisible ones. |
| EV-GJS-SEEMEMORY | E2 | A creature remembers the last creature it saw, and scripts can refer to it later. |
| EV-GJS-SEERANGE | E2 | To see a creature it must be in the same area, within sight range and in clear line of sight. Range is measured on the ground, so ten feet are 160 pixels across and 120 pixels up or down. |
| EV-GJS-SEEWALLS | E2 | A door, region or area that looks for creatures is not blocked by walls, only by distance. |
| EV-GJS-SELSEEN | E2 | A creature that searches for a target finds only those it can see. Unseen creatures, those out of sight range and those behind walls are left out. |
| EV-IESDP-OP193 | E1 | An effect lets a creature's scripts attack invisible creatures, and lets it aim spells at creatures with improved invisibility. |
| EV-IESDP-OP262 | E1 | The usual sight range is 14 units, and one unit is 32 pixels across or 24 pixels up or down. Effects can change it. Fog is cleared to at most 23 units. |
| EV-IESDP-OP69 | E1 | Non-detection protects against the effects that reveal invisible creatures, but not against removal of illusions. |

## Unresolved questions

- How is range measured on a diagonal, and does the size of a creature count?
- Does an effect that raises sight above 23 units let a creature see farther than fog is cleared?
- Which script tests ignore hidden creatures and which find invisible ones?
- When does a creature forget the last creature it saw?
- Do doors, regions and areas in BG2:EE also ignore walls?

## Omitted sections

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
- **Synthetic examples**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
