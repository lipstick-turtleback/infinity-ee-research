# Area of effect

## Metadata

- Specification ID: SPEC-MAGIC-AREA-OF-EFFECT
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRBDOC-AREAPRO, EV-GJS-PROJGROUP, EV-GJS-PROJLINE, EV-GJS-PROJREPEAT, EV-GJS-PROJTRAP

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers which creatures an area projectile reaches, when it reaches them and how often. Every rule below is known only from GemRB. None is confirmed for BG2:EE.

## Terminology

- **Trigger distance**: how close a creature must come to set off a waiting projectile.
- **Fallback spell**: a spell used when the area finds no victim.
- **Substitute spell**: a different spell given to creatures outside the intended kind.

## Functional rules

### Shape and spread

1. An area may cover its whole extent at once or spread outwards. It may also be tiled. [EV-GEMRBDOC-AREAPRO]
2. A line-shaped projectile affects each creature on its path, not only the one at the end. [EV-GJS-PROJLINE]

### Start and repetition

3. Some projectiles arrive and then lie in wait. They take effect once a creature is within the trigger distance. [EV-GJS-PROJTRAP]
4. An area can take effect more than once, with the same pause between one time and the next. [EV-GJS-PROJREPEAT, EV-GEMRBDOC-AREAPRO]
5. A lasting area, such as a wall, goes on repeating until its duration runs out. [EV-GJS-PROJREPEAT]
6. A line-shaped projectile can affect the same creature a second time, but only after a pause. [EV-GJS-PROJLINE]

### Choice of victims

7. An area can have a budget of hit dice that limits how many creatures it affects in total. [EV-GEMRBDOC-AREAPRO]
8. A projectile can be restricted to one kind of creature. It may give a substitute spell to creatures that do not match. [EV-GJS-PROJGROUP]
9. If nobody is hit, an area can set off a fallback spell. [EV-GEMRBDOC-AREAPRO]

## Special cases

The substitute spell and the fallback spell answer different situations. The first needs a creature of the wrong kind. The second needs no victim at all. [EV-GJS-PROJGROUP, EV-GEMRBDOC-AREAPRO]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRBDOC-AREAPRO | E2 | Area projectiles can spread or fill at once, tile, repeat, limit victims by total hit dice, or trigger a fallback spell when nobody is hit. |
| EV-GJS-PROJGROUP | E2 | A projectile can be limited to creatures of a given kind, and can apply a different spell to creatures that do not match. |
| EV-GJS-PROJLINE | E2 | Line-shaped projectiles affect every creature they pass along the way, and one creature can be affected again after a pause. |
| EV-GJS-PROJREPEAT | E2 | An area can take effect several times with a fixed pause between. Lasting areas such as walls repeat until their time ends. |
| EV-GJS-PROJTRAP | E2 | Some projectiles wait at their destination until a creature comes within a trigger distance, and then take effect. |

## Unresolved questions

- With a hit dice budget, which creatures are chosen first, and what happens to a creature whose hit dice exceed what is left?
- How long is the pause before a line-shaped projectile can affect the same creature again?
- Does a repeating area look for victims afresh each time, so that a creature entering late is affected?
- Does a creature that receives a substitute spell count as hit when deciding on the fallback spell?
- Is distance measured to a creature's centre or to its edge, and do walls block the area?
- What does tiling change for the creatures inside the area, if anything?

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
- **Known quirks**: the facts collected so far do not cover it.
- **Decision tables**: the facts collected so far do not cover it.
- **Synthetic examples**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
