# Spell projectiles

## Metadata

- Specification ID: SPEC-MAGIC-SPELL-PROJECTILES
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRBDOC-PROJECTILE, EV-GJS-PROJALL, EV-GJS-PROJFOLLOW, EV-GJS-PROJLOST, EV-GJS-PROJSELF, EV-GJS-PROJSTATIC

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how the effects of a spell get from the caster to the target, and when they start. All facts here come from GemRB. None has been checked in BG2:EE.

## Functional rules

The rules below describe GemRB.

1. Every spell uses a projectile to deliver its effects, including spells that show nothing in flight. [EV-GJS-PROJALL]
2. The effects start when the projectile arrives. The end of casting only launches it. [EV-GJS-PROJALL]
3. Rule 2 has an exception. When casters target themselves, nothing travels, and the effects start as soon as casting ends. [EV-GJS-PROJSELF]
4. A projectile aimed at a creature tracks that creature's movement. [EV-GJS-PROJFOLLOW]
5. If the targeted creature has ceased to exist before arrival, the projectile vanishes and none of its effects are applied. [EV-GJS-PROJLOST]
6. A spell that must touch its target, or be aimed to hit, needs a to-hit roll. The roll ignores armour and shield, and a natural 1 is a miss. [EV-GJS-PROJSTATIC]

## Timing behaviour

For a spell aimed at another creature, the delay from the start of casting to the effects is:

effect delay = casting time + travel time

For a spell aimed at its own caster, travel time is zero. [EV-GJS-PROJALL, EV-GJS-PROJSELF]

## Decision tables

| Aimed at | Target exists on arrival | Result | Evidence |
| --- | --- | --- | --- |
| The caster | Not applicable | Effects start when casting ends | [EV-GJS-PROJSELF] |
| Another creature | Yes, same place | Effects start on arrival | [EV-GJS-PROJALL] |
| Another creature | Yes, but it moved | The projectile follows, and effects start on arrival | [EV-GJS-PROJFOLLOW, EV-GJS-PROJALL] |
| Another creature | No | Projectile and effects are lost | [EV-GJS-PROJLOST] |

A spell covered by rule 6 must also pass its to-hit roll.

## Synthetic examples

- Casting ends at second 3 and the projectile needs 2 seconds to arrive. The effects start at 3 + 2 = 5 seconds. The same casting aimed at the caster takes effect at second 3. [EV-GJS-PROJALL, EV-GJS-PROJSELF]
- In the first case the target is removed from the game at second 4. The projectile disappears and nothing is applied. [EV-GJS-PROJLOST]

## Comparison with GemRB

GemRB's documentation lists further projectile behaviours: bouncing, curved travel, no travel, falling paths, lines, walls and repeated launches. These are GemRB extensions, so the list is not evidence that BG2:EE has them. [EV-GEMRBDOC-PROJECTILE]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRBDOC-PROJECTILE | E2 | Lists extended projectile behaviours such as bouncing, curved or absent travel, falling paths, lines, walls and repeated launches. |
| EV-GJS-PROJALL | E2 | Every spell is delivered by a projectile, even when nothing is shown. Effects reach the target on arrival, not when casting ends. |
| EV-GJS-PROJFOLLOW | E2 | A projectile aimed at a creature follows it as it moves. |
| EV-GJS-PROJLOST | E2 | If the target creature no longer exists before arrival, the projectile disappears and its effects are lost. |
| EV-GJS-PROJSELF | E2 | Effects of a spell aimed at its own caster do not travel. They take effect as soon as casting ends. |
| EV-GJS-PROJSTATIC | E2 | Spells that need a touch or an aimed hit make a to-hit roll. A natural 1 misses, and armor and shield are ignored. |

## Unresolved questions

- Does BG2:EE behave as GemRB does on each of these rules?
- Does a dead target whose body remains count as still existing?
- What is the rest of the to-hit roll in rule 6: the attack value, the target number, and the treatment of a natural 20?
- Is that roll made when the projectile is launched or when it arrives?
- How fast do projectiles travel, and does a spell with no visible projectile have a travel time?
- What happens to a projectile aimed at a point rather than a creature?

## Omitted sections

- **Terminology**: the facts collected so far do not cover it.
- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
- **State transitions**: the facts collected so far do not cover it.
- **Mathematical formulas**: the facts collected so far do not cover it.
- **Evaluation order**: the facts collected so far do not cover it.
- **Boundary conditions**: the facts collected so far do not cover it.
- **Special cases**: the facts collected so far do not cover it.
- **Known quirks**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
