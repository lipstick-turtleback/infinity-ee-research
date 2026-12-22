# Ammunition

## Metadata

- Specification ID: SPEC-COMBAT-AMMUNITION
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-RANGEDMISS

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Says when a ranged attack spends ammunition, and when its result is settled.

## Functional rules

The only evidence comes from GemRB. None of it is confirmed for BG2:EE.

1. In GemRB, a shot spends ammunition whether it hits or misses. [EV-GJS-RANGEDMISS]
2. In GemRB, a missed shot still shows its projectile. The player sees something fly in both cases. [EV-GJS-RANGEDMISS]
3. In GemRB, the hit or miss is settled at the moment of firing. The projectile's arrival does not settle it again. [EV-GJS-RANGEDMISS]

## Timing behaviour

Because of rule 3, a change to the target's defences while the projectile is in the air
cannot turn a hit into a miss, or a miss into a hit. [EV-GJS-RANGEDMISS]

## Synthetic examples

An archer has 20 arrows and fires 5 times. Two shots hit and three miss. With one arrow per
shot, 15 arrows remain, the same as if all five had hit. [EV-GJS-RANGEDMISS]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-RANGEDMISS | E2 | A ranged attack that misses still uses ammunition and shows the projectile. Hit or miss is decided when the shot is fired, not when it lands. |

## Unresolved questions

- Does BG2:EE behave the same way on all three points?
- Is exactly one unit spent per shot, and at which moment does the count drop?
- What happens when the last unit is spent while an attack order is still active?
- How do launcher and ammunition bonuses combine?
- How do launchers that need no ammunition behave?
- Is damage also rolled at firing, or only when the projectile lands?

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
- **Decision tables**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
