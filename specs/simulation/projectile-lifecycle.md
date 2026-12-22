# Projectile lifecycle

## Metadata

- Specification ID: SPEC-SIMULATION-PROJECTILE-LIFECYCLE
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRBDOC-AREAPRO, EV-GEMRBDOC-PROJECTILE, EV-GJS-PROJALL, EV-GJS-PROJFOLLOW, EV-GJS-PROJLINE, EV-GJS-PROJLOST, EV-GJS-PROJMIN, EV-GJS-PROJSPEED, EV-GJS-PROJTRAP, EV-GJS-PROJWALL

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes a projectile from launch to the moment its effects are delivered or lost. All evidence comes from GemRB.

## State transitions

| From | Event | To | Evidence |
| --- | --- | --- | --- |
| Launched | At least one tick passes | In flight or arrived | [EV-GJS-PROJMIN] |
| In flight | Target creature moves | In flight, following it | [EV-GJS-PROJFOLLOW] |
| In flight | Target creature no longer exists | Gone, effects lost | [EV-GJS-PROJLOST] |
| In flight | Reaches the target | Effects delivered | [EV-GJS-PROJALL] |
| In flight | Waiting kind reaches its destination | Waiting | [EV-GJS-PROJTRAP] |
| Waiting | Creature enters the trigger distance | Takes effect | [EV-GJS-PROJTRAP] |

## Functional rules

These rules describe GemRB and are not confirmed for BG2:EE.

### Launch

1. Every spell uses a projectile, including spells that show nothing in flight. [EV-GJS-PROJALL]
2. Effects reach the target when the projectile arrives. The end of casting does not deliver them. [EV-GJS-PROJALL]
3. No projectile delivers effects in the tick of its launch. Even the fastest needs at least one more tick. [EV-GJS-PROJMIN]

### Flight

4. A projectile has a listed speed. It covers about half that value in each tick, and values above about 34 make it no faster. GemRB describes this factor as found by trial, so it must be measured in BG2:EE. [EV-GJS-PROJSPEED]
5. A projectile aimed at a creature follows that creature when it moves. [EV-GJS-PROJFOLLOW]
6. If the target creature stops existing before the projectile arrives, the projectile disappears. Its effects are lost. [EV-GJS-PROJLOST]
7. Walls do not stop a projectile, unless it is of a kind that bounces. [EV-GJS-PROJWALL]

## Mathematical formulas

Distance covered per tick ≈ min(listed speed, 34) ÷ 2. Both numbers are approximate, and the unit of distance is not stated. [EV-GJS-PROJSPEED]

## Special cases

These are also known only from GemRB.

- **Line shapes** affect every creature they pass, not just one at the end. After a pause, the same creature can be affected again. [EV-GJS-PROJLINE]
- **Waiting projectiles** stay at their destination. They take effect when a creature comes within a trigger distance. [EV-GJS-PROJTRAP]
- **Area projectiles** can fill their area at once or spread through it. They can also tile, repeat, or limit their victims by total hit dice. Some set off a fallback spell if they hit nobody. [EV-GEMRBDOC-AREAPRO]
- **Extended behaviours** include bouncing, curved flight, no flight, falling paths, lines, walls and repeated launches. These are extensions made by GemRB, so they may have no match in the original game. [EV-GEMRBDOC-PROJECTILE]

## Synthetic examples

The distance is 170 units to a target that stands still. The listed speeds are invented. [EV-GJS-PROJSPEED]

| Listed speed | Distance per tick | Flight time |
| --- | --- | --- |
| 10 | about 5 | about 34 ticks |
| 20 | about 10 | about 17 ticks |
| 34 | about 17 | about 10 ticks |
| 60 | about 17 | about 10 ticks |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRBDOC-AREAPRO | E2 | Area projectiles can spread or fill at once, tile, repeat, limit victims by total hit dice, or trigger a fallback spell when nobody is hit. |
| EV-GEMRBDOC-PROJECTILE | E2 | Lists extended projectile behaviours such as bouncing, curved or absent travel, falling paths, lines, walls and repeated launches. |
| EV-GJS-PROJALL | E2 | Every spell is delivered by a projectile, even when nothing is shown. Effects reach the target on arrival, not when casting ends. |
| EV-GJS-PROJFOLLOW | E2 | A projectile aimed at a creature follows it as it moves. |
| EV-GJS-PROJLINE | E2 | Line-shaped projectiles affect every creature they pass along the way, and one creature can be affected again after a pause. |
| EV-GJS-PROJLOST | E2 | If the target creature no longer exists before arrival, the projectile disappears and its effects are lost. |
| EV-GJS-PROJMIN | E2 | Even the fastest projectile needs at least one more tick after launch before it can deliver effects. |
| EV-GJS-PROJSPEED | E2 | A projectile has a travel speed. GemRB flies at about half the listed value for each tick and stops getting faster above a listed speed of about 34. |
| EV-GJS-PROJTRAP | E2 | Some projectiles wait at their destination until a creature comes within a trigger distance, and then take effect. |
| EV-GJS-PROJWALL | E2 | Projectiles pass over walls unless they are of a kind that bounces. |

## Unresolved questions

- What are the true speed factor and the true upper limit in BG2:EE, and in what unit is distance counted?
- Does a target that has died but left a body still exist for rule 6? What if it left the area?
- What happens to a bouncing projectile at a wall, and how often can it bounce?
- How long is the pause before a line shape can affect the same creature again?
- How large is the trigger distance, which creatures set it off, and does a waiting projectile ever expire?
- Are saving throws and resistance checked at launch or on arrival?

## Omitted sections

- **Terminology**: the facts collected so far do not cover it.
- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
- **Evaluation order**: the facts collected so far do not cover it.
- **Timing behaviour**: the facts collected so far do not cover it.
- **Boundary conditions**: the facts collected so far do not cover it.
- **Known quirks**: the facts collected so far do not cover it.
- **Decision tables**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
