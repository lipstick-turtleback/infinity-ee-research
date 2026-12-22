# Caster level

## Metadata

- Specification ID: SPEC-MAGIC-CASTER-LEVEL
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-CASTLEVEL, EV-GJS-EQUIPLEVEL

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how a caster's level selects the version of a spell, and which level stands in when the source is a worn item. Both rules are known only from GemRB and are not confirmed for BG2:EE.

## Terminology

- **Spell version**: one variant of a spell, available from a stated caster level upwards.

## Functional rules

1. In GemRB, one spell may have several versions tied to different caster levels. The version used is the one with the highest required level that the caster has reached. [EV-GJS-CASTLEVEL]
2. In GemRB, casting time belongs to the version, not to the spell as a whole. A change of version can therefore change the casting time. [EV-GJS-CASTLEVEL]
3. In GemRB, an effect that comes from a worn item is treated as cast at level 10 wherever a level is needed. [EV-GJS-EQUIPLEVEL]

## Boundary conditions

- Reaching the required level exactly is enough to use a version. [EV-GJS-CASTLEVEL]
- For worn items the level is fixed at 10, whatever the wearer's level. [EV-GJS-EQUIPLEVEL]

## Synthetic examples

An invented spell has versions that require levels 1, 6 and 11. [EV-GJS-CASTLEVEL]

| Caster level | Version used |
| --- | --- |
| 1 | Level 1 |
| 5 | Level 1 |
| 6 | Level 6 |
| 10 | Level 6 |
| 11 | Level 11 |
| 20 | Level 11 |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-CASTLEVEL | E2 | A spell can have different versions for different caster levels, each with its own casting time. The highest version the caster's level has reached is used. |
| EV-GJS-EQUIPLEVEL | E2 | Effects of worn items count as cast at level 10 where a level matters. |

## Unresolved questions

- What happens when the caster's level is below the requirement of the lowest version?
- Which level does a multi-class or dual-class character use for a given spell?
- Which level applies to scrolls, wands and other items that are used, not worn?
- How do bonuses or penalties to caster level change the choice of version?
- Is the version chosen when casting starts or when it ends?

## Omitted sections

- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
- **State transitions**: the facts collected so far do not cover it.
- **Mathematical formulas**: the facts collected so far do not cover it.
- **Evaluation order**: the facts collected so far do not cover it.
- **Timing behaviour**: the facts collected so far do not cover it.
- **Special cases**: the facts collected so far do not cover it.
- **Known quirks**: the facts collected so far do not cover it.
- **Decision tables**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
