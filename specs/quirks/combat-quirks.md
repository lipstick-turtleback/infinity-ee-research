# Combat quirks

## Metadata

- Specification ID: SPEC-QUIRKS-COMBAT-QUIRKS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-RESIST, EV-IESDP-OP120, EV-IESDP-OP178, EV-IESDP-OP301, EV-IESDP-WSPECIAL

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Collects combat behaviour that a player or engine author would probably not expect. Each entry gives
the surprise and what is known about it. None has been tested in BG2:EE.

## Functional rules

1. An area projectile tests weapon immunity once, on the creature it was aimed at. That result holds for
   everyone in the area. [EV-IESDP-OP120]
2. A hit that weapon immunity blocks deals no weapon damage and no on-hit effects. It also leaves
   mirror images and stoneskins untouched. [EV-IESDP-OP120]
3. A to-hit or damage bonus against a creature type applies to all of its owner's attacks, whichever
   weapon grants it. A critical hit multiplies the damage bonus. [EV-IESDP-OP178]
4. Several such bonuses against the same creature type do not add up. The oldest match counts, with
   equipped effects first. [EV-IESDP-OP178] This is disputed:
   [CON-006](../../research/contradictions/CON-006.md).
5. The proficiency table grants to-hit and damage bonuses by rank. It also lists faster speed for
   ranks 4 and 5, but the game does not use those entries. [EV-IESDP-WSPECIAL] This is disputed:
   [CON-003](../../research/contradictions/CON-003.md).
6. Effects can widen the ranges for critical hits and critical misses. If a roll falls in both, it is
   a hit. [EV-IESDP-OP301] This is disputed:
   [CON-007](../../research/contradictions/CON-007.md).
7. In GemRB, a target with 100% resistance or more may be healed by damage. A per-game setting
   controls this and is on for BG2:EE. The resisted share is rounded toward zero, so weak hits can
   pass a high resistance unreduced. [EV-GEMRB-RESIST]

## Known quirks

The same rules, set against what one might expect:

| Quirk | Plain expectation | Documented behaviour |
| --- | --- | --- |
| Area projectile and immunity | Each creature is checked | One check decides for all |
| Bonus on one weapon | Helps that weapon | Helps all attacks |
| Two bonuses against one creature type | They add up | The oldest wins |
| Speed listed for high proficiency | It works | It is ignored |
| Overlapping critical ranges | Unclear | The hit wins |
| Very high resistance | Damage is zero | The target may heal |

[EV-IESDP-OP120, EV-IESDP-OP178, EV-IESDP-WSPECIAL, EV-IESDP-OP301, EV-GEMRB-RESIST]

## Synthetic examples

- One effect widens the critical hit range by 1 and a later one by 2. Up to version 2.3 the range is
  2 wider. From version 2.5 it is 3 wider. [EV-IESDP-OP301]
- A creature has two bonuses against the same creature type, neither from equipment: an older +1 and
  a newer +3. By rule 4 only +1 counts. [EV-IESDP-OP178]
- In GemRB, 1 point of damage against 90% resistance: the resisted share is trunc(0.9) = 0, so the
  full point gets through. [EV-GEMRB-RESIST]

## Version differences

| Version | Several effects that widen a critical range |
| --- | --- |
| Up to 2.3 | Only the latest counts |
| From 2.5 | They stack |

[EV-IESDP-OP301]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-RESIST | E2 | The resisted share is computed as a percentage, rounded toward zero, and subtracted. At or above 100% resistance the damage may become healing, depending on a per-game setting that is on for BG2:EE. |
| EV-IESDP-OP120 | E1 | Weapon immunity blocks weapon damage and on-hit effects. A blocked hit does not use up mirror images or stoneskins. For an area projectile the check is made once, against the creature aimed at, and its outcome counts for everyone in the area. |
| EV-IESDP-OP178 | E1 | Several to-hit or damage bonuses against the same creature type do not add up: the oldest match is used, with equipped effects first. The damage bonus is multiplied by critical hits. Both bonuses affect all of the attacker's attacks, not only those with the weapon that carries them. |
| EV-IESDP-OP301 | E1 | Effects can widen the critical hit and critical miss ranges. When the ranges overlap, the hit wins. Up to version 2.3 only the latest such effect applies; from version 2.5 they stack. |
| EV-IESDP-WSPECIAL | E1 | Weapon proficiency rank grants to-hit and damage bonuses. The table also lists speed improvements for ranks 4 and 5, but the engine ignores them. |

## Unresolved questions

- Which of the disputed entries (rules 4, 5 and 6) hold in BG2:EE?
- When critical ranges overlap, does a natural 1 still miss?
- Does the area projectile rule also cover ordinary spell areas, or only weapon attacks?
- How much does a target heal when its resistance passes 100%?
- How do several effects on critical ranges behave between versions 2.3 and 2.5?

## Omitted sections

- **Terminology**: the facts collected so far do not cover it.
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
- **Decision tables**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
