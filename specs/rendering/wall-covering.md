# Wall covering

## Metadata

- Specification ID: SPEC-RENDERING-WALL-COVERING
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-DRAWLAYERS, EV-GJS-WALLANIM, EV-GJS-WALLDOOR, EV-GJS-WALLHIDE, EV-GJS-WALLSEETHROUGH, EV-GJS-WALLSOFT

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers what walls hide, how completely they hide it, and what still shows through. Which creatures count as behind a wall is in [occlusion](occlusion.md).

## Terminology

- **Wall**: an outlined shape stored with an area. [EV-GJS-WALLHIDE]
- **Soft wall**: a wall marked to cover creatures only partly. [EV-GJS-WALLSOFT]

## Functional rules

All of these rules are known only from GemRB.

1. A creature behind a wall is hidden where the wall's shape covers it. [EV-GJS-WALLHIDE]
2. A soft wall covers creatures only partly, with a dotted pattern. [EV-GJS-WALLSOFT]
3. A creature that is selected or under the pointer shows through a wall as a dotted, half-transparent picture. So does a highlighted container. [EV-GJS-WALLSEETHROUGH]
4. Walls that belong to a door are switched on and off with the state of the door. [EV-GJS-WALLDOOR]
5. A wall covers scenery animations only if the wall is marked for it. An animation can also be marked to ignore walls. [EV-GJS-WALLANIM]
6. Walls never cover particle effects. [EV-GJS-WALLANIM]
7. Weather, fog of war and the text above heads are drawn after creatures and other objects. Ground, movement markers, scenery animations marked as background, and outlines are drawn before them. All other scenery animations are ordered together with creatures. [EV-GJS-DRAWLAYERS]

## Decision tables

What a wall does to a thing behind it:

| Thing | Ordinary wall | Soft wall |
| --- | --- | --- |
| Creature, not selected or under the pointer | Hidden [EV-GJS-WALLHIDE] | Partly covered, dotted [EV-GJS-WALLSOFT] |
| Creature, selected or under the pointer | Dotted, half transparent [EV-GJS-WALLSEETHROUGH] | Not stated separately |
| Particle effect | Not covered [EV-GJS-WALLANIM] | Not covered [EV-GJS-WALLANIM] |

Scenery animations behind a wall [EV-GJS-WALLANIM]:

| Wall marked to cover animations | Animation marked to ignore walls | Covered |
| --- | --- | --- |
| No | Either | No |
| Yes | No | Yes |
| Yes | Yes | No |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-DRAWLAYERS | E2 | A frame is built from bottom to top: ground, markers for movement targets, background scenery animations, outlines of doors, containers and traps, creatures and other objects, weather, fog of war, and last the text above heads. Only scenery animations marked as background belong to that lower layer. The rest are ordered together with creatures. |
| EV-GJS-WALLANIM | E2 | Scenery animations are covered only by walls marked for it, and an animation can be marked to ignore walls. Particle effects are never covered. |
| EV-GJS-WALLDOOR | E2 | Wall shapes that belong to a door are switched on and off with the state of the door. |
| EV-GJS-WALLHIDE | E2 | Walls are outlined shapes stored with an area. A creature standing behind such a shape is hidden where the shape covers it. |
| EV-GJS-WALLSEETHROUGH | E2 | A selected creature, or one under the pointer, is visible through a wall as a dotted, half-transparent picture. Highlighted containers behave the same. |
| EV-GJS-WALLSOFT | E2 | Some walls are marked as soft. They cover creatures only partly, with a dotted pattern. |

## Unresolved questions

- Which door state switches a given wall on: open or closed?
- How does a selected creature behind a soft wall look?
- Do walls hide projectiles, spell animations, corpses and item piles?
- Do walls hide a creature's ground circle and shadow too?
- Do walls treat scenery animations marked as background differently from the rest?
- Is a creature behind two soft walls hidden more than behind one?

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
