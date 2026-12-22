# Fog of war rendering

## Metadata

- Specification ID: SPEC-RENDERING-FOG-OF-WAR-RENDERING
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-FOGCELL, EV-GJS-FOGSTATES

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes the states of fog over an area and the grid used to track them. The evidence comes from GemRB.

## Terminology

- **Fog square**: the smallest piece of an area that has its own fog state.

## Functional rules

These rules describe GemRB and are not confirmed for BG2:EE.

1. Each part of an area is in one of three states: unexplored, explored but not seen now, or seen now. [EV-GJS-FOGSTATES]
2. Saved games remember which parts have been explored. [EV-GJS-FOGSTATES]
3. Fog is tracked in squares of 32 by 32 pixels. [EV-GJS-FOGCELL]

## Decision tables

| Explored before | Seen now | State | Evidence |
| --- | --- | --- | --- |
| No | No | Unexplored | [EV-GJS-FOGSTATES] |
| Yes | No | Explored but not seen now | [EV-GJS-FOGSTATES] |
| Either | Yes | Seen now | [EV-GJS-FOGSTATES] |

## Synthetic examples

- A region 640 pixels wide and 320 pixels high, lined up with the grid, holds 20 by 10 fog squares, or 200 in all. [EV-GJS-FOGCELL]
- A part of an area was explored but is out of sight when the game is saved. After loading it is still explored. [EV-GJS-FOGSTATES]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-FOGCELL | E2 | Fog is tracked in squares of 32 by 32 pixels. |
| EV-GJS-FOGSTATES | E2 | Each part of an area is unexplored, explored but not currently seen, or currently seen. Exploration is remembered in saved games. |

## Unresolved questions

- How is each state drawn: how dark is it, and are the edges smoothed?
- Are creatures, items and moving scenery hidden in parts that are explored but not seen now?
- Where does the grid start, and what happens at the edge of an area whose size is not a multiple of 32?
- How far can a creature see, and what blocks its sight?
- How often is the "seen now" state updated?
- Does BG2:EE use the same square size?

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
