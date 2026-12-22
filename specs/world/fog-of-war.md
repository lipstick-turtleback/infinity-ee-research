# Fog of war

## Metadata

- Specification ID: SPEC-WORLD-FOG-OF-WAR
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-FOGCELL, EV-GJS-FOGCREATURE, EV-GJS-FOGRANGE, EV-GJS-FOGSTATES

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification describes how an area is hidden and revealed, and what the player sees in each case.

## Terminology

- **Fog square**: the smallest piece of an area that is hidden or revealed as a whole.
- **Sight range**: how far a character reveals the area, in GemRB's own distance units. The facts do not give their size in pixels.

## Functional rules

All rules are known only from GemRB. The square size and range values may be choices of that engine.

1. Every part of an area is unexplored, explored but out of sight, or in sight. Saved games keep what has been explored. [EV-GJS-FOGSTATES]
2. A fog square measures 32 by 32 pixels. [EV-GJS-FOGCELL]
3. Each party member reveals the surroundings up to that member's own sight range. A wall that blocks the view stops this. [EV-GJS-FOGRANGE]
4. The usual sight range is 28 units. Blindness reduces it to 2. [EV-GJS-FOGRANGE]
5. Terrain that was seen earlier stays visible after it goes out of sight, but creatures there are not shown. [EV-GJS-FOGCREATURE]

## Decision tables

What the player is shown. [EV-GJS-FOGSTATES, EV-GJS-FOGCREATURE]

| State of the square | Terrain | Creatures |
| --- | --- | --- |
| Unexplored | not yet revealed | not shown |
| Explored, out of sight | remembered | not shown |
| In sight | shown | may be shown |

## Synthetic examples

- An area of 640 by 480 pixels divides into 20 by 15 fog squares, or 300 in all. [EV-GJS-FOGCELL]
- Six members with normal sight each have a range of 28. If one is blinded, that member's range falls to 2, one fourteenth of normal. The other five are not affected. [EV-GJS-FOGRANGE]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-FOGCELL | E2 | Fog is tracked in squares of 32 by 32 pixels. |
| EV-GJS-FOGCREATURE | E2 | Creatures outside current sight are not shown, although remembered terrain is. |
| EV-GJS-FOGRANGE | E2 | Each party member reveals the area around itself up to its sight range, usually 28 in GemRB units, unless walls block the view. Blindness lowers this to 2. |
| EV-GJS-FOGSTATES | E2 | Each part of an area is unexplored, explored but not currently seen, or currently seen. Exploration is remembered in saved games. |

## Unresolved questions

- How long is one unit of sight range in pixels, and is the revealed area a circle or an ellipse?
- What happens at an area's edge when its size is not a multiple of 32 pixels?
- Which effects other than blindness change the sight range?
- Do summoned creatures and other allies reveal the area?
- How often is sight recalculated while a character walks?
- Are the edges of the fog softened on screen in BG2:EE?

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
