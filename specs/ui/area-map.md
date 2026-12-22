# Area map

## Metadata

- Specification ID: SPEC-UI-AREA-MAP
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-MAPNOTE

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers the notes that a player can put on the area map.

## Functional rules

Both rules are known only from GemRB.

1. The player can attach a note to a point on the area map. The note has a text and a colour chosen from nine. [EV-GJS-MAPNOTE]
2. One point holds one note. Placing another there replaces the first. [EV-GJS-MAPNOTE]

## Synthetic examples

A player marks a point with the text "camp". Later the player places a note reading "shop" at the same point. Only "shop" remains. [EV-GJS-MAPNOTE]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-MAPNOTE | E2 | The player can place a note at a point on the area map with a text and one of nine colours. A new note at the same point replaces the old one. |

## Unresolved questions

- How close must two notes be to count as the same point?
- How is a note removed, and does an empty text remove it?
- Which nine colours are offered, and which is chosen first?
- How long may a text be?
- Can notes that come with the area be changed or replaced by the player?
- Can a note be placed on an unexplored part of the map?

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
- **Decision tables**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
