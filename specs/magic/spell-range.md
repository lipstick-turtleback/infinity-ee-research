# Spell range

## Metadata

- Specification ID: SPEC-MAGIC-SPELL-RANGE
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-SPELLRANGE

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how far away a spell can be cast.

## Functional rules

Both rules are known only from GemRB.

1. In GemRB, casting range is the range the spell gives for the caster's level, but never more than the caster's sight range. [EV-GEMRB-SPELLRANGE]
2. In GemRB, a spell aimed at the dead has no range limit. [EV-GEMRB-SPELLRANGE]

## Mathematical formulas

Unless the spell is aimed at the dead [EV-GEMRB-SPELLRANGE]:

- casting range = min(range for caster level, sight range)

## Synthetic examples

The numbers are made up, and both ranges are in the same unit. [EV-GEMRB-SPELLRANGE]

| Range for caster level | Sight range | Casting range |
| --- | --- | --- |
| 10 | 14 | 10 |
| 30 | 14 | 14 |
| 30 | 5 | 5 |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-SPELLRANGE | E2 | A spell's casting range is the range given for the caster's level, but never more than the caster's sight range. Spells aimed at the dead have no limit. |

## Unresolved questions

- What unit does a spell's range use, and how does it compare with the unit for sight?
- Is range measured from the centre or the edge of caster and target?
- If the target is too far away, does the caster walk closer or is the order refused?
- Is range tested again when casting ends?
- Must a target among the dead be in the same area?
- Does BG2:EE also limit range by sight?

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
