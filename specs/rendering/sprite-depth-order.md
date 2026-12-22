# Sprite depth order

## Metadata

- Specification ID: SPEC-RENDERING-SPRITE-DEPTH-ORDER
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-DRAWDEAD, EV-GJS-DRAWDEPTH, EV-GJS-DRAWHEIGHT, EV-GJS-DRAWLAYERS, EV-GJS-DRAWPARTS, EV-GJS-DRAWTIES

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers what is drawn over what: the layers of a frame, the order of objects within a layer, and the parts of one creature.

## Terminology

- **Ordering position**: how far down the area an object counts as standing. A larger value is lower on the screen.
- **Later**: drawn on top of what came before.

## Functional rules

All of these rules are known only from GemRB.

1. A frame is built in fixed layers. See the first table. [EV-GJS-DRAWLAYERS]
2. Living creatures, scenery animations, spell animations, projectiles and particle effects share one order. An object lower on the screen is drawn later and covers those above it. [EV-GJS-DRAWDEPTH]
   - Only scenery animations marked as background are left out of this order. They have a lower layer of their own. [EV-GJS-DRAWLAYERS]
3. A creature's ordering position is the point where its feet stand. [EV-GJS-DRAWDEPTH]
4. A scenery animation may carry a height, which is added to its position for ordering. A tree top can therefore cover a creature south of it. [EV-GJS-DRAWHEIGHT]
5. Dead creatures are drawn before everything alive, wherever they lie. Item piles come next. A pile thus lies on top of a corpse and beneath the living. [EV-GJS-DRAWDEAD]
6. Objects with equal ordering positions are drawn by kind. See the second table. [EV-GJS-DRAWTIES]
7. The parts of one creature have a fixed order. See the third table. [EV-GJS-DRAWPARTS]

## Mathematical formulas

- ordering position of a creature = position of its feet [EV-GJS-DRAWDEPTH]
- ordering position of a scenery animation = its position + its height [EV-GJS-DRAWHEIGHT]

## Decision tables

Layers of a frame [EV-GJS-DRAWLAYERS]:

| Drawn | Layer |
| --- | --- |
| 1 (bottom) | Ground |
| 2 | Markers for movement targets |
| 3 | Scenery animations marked as background |
| 4 | Outlines of doors, containers and traps |
| 5 | Creatures and other objects, including all other scenery animations |
| 6 | Weather |
| 7 | Fog of war |
| 8 (top) | Text above heads |

Objects with equal ordering positions [EV-GJS-DRAWTIES]:

| Drawn | Kind |
| --- | --- |
| 1 (bottom) | Projectile |
| 2 | Particle effect |
| 3 | Scenery animation |
| 4 | Spell animation |
| 5 (top) | Creature |

Parts of one creature [EV-GJS-DRAWPARTS]:

| Drawn | Part |
| --- | --- |
| 1 (bottom) | Effects placed under it |
| 2 | Ground circle |
| 3 | Mirror images and blur copies behind it |
| 4 | Shadow |
| 5 | Body and gear |
| 6 | Copies in front |
| 7 (top) | Effects placed over it |

## Synthetic examples

All positions and heights are made up, in pixels down from the top of the area.

- Creature A stands at 300 and creature B at 320. A is drawn first, so B covers A where they overlap. [EV-GJS-DRAWDEPTH]
- A scenery animation at 280 with height 50 orders at 330. It is drawn after both A and B. [EV-GJS-DRAWHEIGHT]
- A projectile at 300 is level with A. It is drawn first, so A covers it. [EV-GJS-DRAWTIES]
- A scenery animation at 350 is marked as background. It is drawn before A and B, although it is lower on the screen. [EV-GJS-DRAWLAYERS]
- A corpse lies at 400, with an item pile on it. The order is corpse, pile, A, B, although the corpse is lowest on the screen. [EV-GJS-DRAWDEAD]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-DRAWDEAD | E2 | Dead creatures are drawn before everything that is alive. Item piles are drawn next, so a pile lies on top of a corpse and beneath the living. |
| EV-GJS-DRAWDEPTH | E2 | Living creatures, scenery animations, spell animations, projectiles and particle effects share one drawing order. Objects lower on the screen are drawn later and cover those above them. For a creature the point that counts is where its feet stand. |
| EV-GJS-DRAWHEIGHT | E2 | A scenery animation can carry a height that is added to its position for ordering. A tree top can therefore cover a creature that stands south of it. |
| EV-GJS-DRAWLAYERS | E2 | A frame is built from bottom to top: ground, markers for movement targets, background scenery animations, outlines of doors, containers and traps, creatures and other objects, weather, fog of war, and last the text above heads. Only scenery animations marked as background belong to that lower layer. The rest are ordered together with creatures. |
| EV-GJS-DRAWPARTS | E2 | One creature is drawn from bottom to top as: effects placed under it, its ground circle, mirror images and blur copies behind it, its shadow, its body and gear, copies in front, and effects placed over it. |
| EV-GJS-DRAWTIES | E2 | When positions are equal, the drawing order is projectile, particle effect, scenery animation, spell animation and then creature. |

## Unresolved questions

- Which of two creatures at the same position is drawn first?
- Are corpses and piles also drawn before all scenery animations, spell animations, projectiles and particle effects?
- In what order are several corpses or several piles drawn?
- Which point of a projectile, spell animation or particle effect counts for ordering?
- Does BG2:EE use the same order for ties?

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
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
