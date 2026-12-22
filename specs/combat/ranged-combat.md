# Ranged combat

## Metadata

- Specification ID: SPEC-COMBAT-RANGED-COMBAT
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-AMMO, EV-GJS-PROJSTATIC, EV-GJS-RANGEDMISS, EV-GJS-REACH

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes reach, ammunition and the timing of the hit test for attacks made from a distance.
Everything here is known only from GemRB. None of it is confirmed for BG2:EE.

## Functional rules

In GemRB:

1. A weapon reaches 1 foot beyond its listed range. The sizes of attacker and target are added to
   that. Sight limits the result. [EV-GJS-REACH]
2. A door or container can be attacked from 10 feet farther away. [EV-GJS-REACH]
3. A launcher draws from the quiver, using ammunition that matches the launcher's type.
   [EV-GJS-AMMO]
4. Whether the shot hits is settled at the moment of firing, not when the projectile lands.
   [EV-GJS-RANGEDMISS]
5. A miss still costs ammunition and still shows a projectile. [EV-GJS-RANGEDMISS]
6. A spell that needs a touch or an aimed hit makes its own to-hit roll. Armour and shield do not
   protect against it. A natural 1 misses. [EV-GJS-PROJSTATIC]

## Mathematical formulas

- reach to a creature = listed range + 1 + attacker size + target size
- reach to a door or container = the same + 10

Distances are in feet. Sight can shorten both. [EV-GJS-REACH]

## Synthetic examples

A weapon lists a range of 30 feet. Leave sizes aside and assume sight is no limit.

- Against a creature: 30 + 1 = 31 feet.
- Against a door: 30 + 1 + 10 = 41 feet.

[EV-GJS-REACH]

An archer has 20 arrows, fires 5 and hits with 2. The archer has 15 left, because the 3 misses also
used arrows. [EV-GJS-RANGEDMISS]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-AMMO | E2 | A launcher uses ammunition from the quiver that matches its type. |
| EV-GJS-PROJSTATIC | E2 | Spells that need a touch or an aimed hit make a to-hit roll. A natural 1 misses, and armor and shield are ignored. |
| EV-GJS-RANGEDMISS | E2 | A ranged attack that misses still uses ammunition and shows the projectile. Hit or miss is decided when the shot is fired, not when it lands. |
| EV-GJS-REACH | E2 | A weapon reaches its listed range plus 1 foot, limited by sight. The sizes of attacker and target add to the distance. Doors and containers can be attacked from 10 feet farther. |

## Unresolved questions

- Does BG2:EE follow any of these rules? There is no independent source.
- What size in feet does each creature have for the reach calculation?
- Does the sight limit apply before or after sizes and the 10-foot allowance are added?
- What happens to a shot if the target dies or leaves the area while it is in flight?
- What does a launcher do when no matching ammunition is left?
- Which other rolls, if any, always hit or always miss for spells that need an aimed hit?

## Omitted sections

- **Terminology**: the facts collected so far do not cover it.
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
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
