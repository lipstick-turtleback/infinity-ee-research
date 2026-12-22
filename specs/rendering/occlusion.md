# Occlusion

## Metadata

- Specification ID: SPEC-RENDERING-OCCLUSION
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-DRAWHEIGHT, EV-GJS-WALLBIRD, EV-GJS-WALLFRONT, EV-GJS-WALLHIDE

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers when a creature is hidden by walls or by tall scenery. Details of walls are in [wall-covering](wall-covering.md). The full drawing order is in [sprite-depth-order](sprite-depth-order.md).

## Terminology

- **Wall**: an outlined shape stored with an area. It hides things and need not look like a wall.
- **Ordering position**: how far down the area an object counts as standing when drawing order is decided.

## Functional rules

All of these rules are known only from GemRB.

1. A creature behind a wall is hidden where the wall's shape covers it. The rest of the creature stays visible. [EV-GJS-WALLHIDE]
2. Each wall is judged separately. A creature can be behind one wall and in front of another, and only the walls it is behind hide it. [EV-GJS-WALLFRONT]
3. Walls never hide birds. [EV-GJS-WALLBIRD]
4. A scenery animation may carry a height. The height is added to its position to give its ordering position, so it can cover a creature that stands south of it. [EV-GJS-DRAWHEIGHT]

## Decision tables

| Creature | Behind wall A | Behind wall B | Hidden by |
| --- | --- | --- | --- |
| Not a bird | Yes | No | A, where A's shape covers it [EV-GJS-WALLFRONT] |
| Not a bird | Yes | Yes | Both, where either shape covers it [EV-GJS-WALLHIDE] |
| Not a bird | No | No | Neither [EV-GJS-WALLFRONT] |
| Bird | Any | Any | Neither [EV-GJS-WALLBIRD] |

## Synthetic examples

All positions are made up, in pixels down from the top of the area.

- A tree top at 500 has a height of 60, so its ordering position is 560. A creature at 540 stands south of the tree but is covered where the pictures overlap. A creature at 580 is not. [EV-GJS-DRAWHEIGHT]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-DRAWHEIGHT | E2 | A scenery animation can carry a height that is added to its position for ordering. A tree top can therefore cover a creature that stands south of it. |
| EV-GJS-WALLBIRD | E2 | Birds are never hidden by walls. |
| EV-GJS-WALLFRONT | E2 | One creature can stand behind one wall and in front of another. Only the walls it is behind hide it. |
| EV-GJS-WALLHIDE | E2 | Walls are outlined shapes stored with an area. A creature standing behind such a shape is hidden where the shape covers it. |

## Unresolved questions

- How is it decided that a creature is behind a wall?
- Which point of the creature is used for that decision?
- Do walls hide flying creatures other than birds?
- Which creatures count as birds?
- Does a scenery animation that covers a creature show it in any other way, such as an outline?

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
