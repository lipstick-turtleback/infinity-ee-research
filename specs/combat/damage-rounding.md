# Damage rounding

## Metadata

- Specification ID: SPEC-COMBAT-DAMAGE-ROUNDING
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-DAMAGE, EV-GEMRB-RESIST, EV-GEMRB-SAVEPIPE

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes how fractions are handled when a percentage or a half is taken from damage.

## Functional rules

All rules here are known only from GemRB. They are not confirmed for BG2:EE.

1. In GemRB, resistance is applied by working out the resisted share first. The share is rounded toward zero and then taken away from the damage, so a lost fraction favours the attacker. [EV-GEMRB-RESIST]
2. In GemRB, a successful save for half leaves half the damage, rounded down. A lost fraction here favours the target. [EV-GEMRB-SAVEPIPE]
3. In GemRB, when an effect allows several save types, one success is enough. A specialist mage's own school gives -2 to those saving against it, and +2 to the specialist's own saves. [EV-GEMRB-SAVEPIPE]
4. In GemRB, bonuses against a creature type and the difficulty setting come before stoneskin and resistance. The share in rule 1 is therefore taken from the changed damage. [EV-GEMRB-DAMAGE]
5. In GemRB, a hit taken by a mirror image does not reach the creature. Damage at or past a threshold below zero hit points causes a special death, so one point of rounding can matter there. [EV-GEMRB-DAMAGE]

## Mathematical formulas

- damage dealt = damage - trunc(damage x resistance / 100) [EV-GEMRB-RESIST]
- damage after a save for half = floor(damage / 2) [EV-GEMRB-SAVEPIPE]

## Boundary conditions

- At exactly 100% resistance the share equals the damage, so nothing is dealt. [EV-GEMRB-RESIST]
- At or above 100%, damage may turn into healing. A per-game setting controls this, and it is on for BG2:EE in GemRB. [EV-GEMRB-RESIST]

## Synthetic examples

The last column shows the competing answer, in which the final damage is rounded down instead.

| Damage | Resistance | Exact share | Rounded share | Dealt (GemRB) | Final rounded down |
| --- | --- | --- | --- | --- | --- |
| 11 | 50% | 5.5 | 5 | 6 | 5 |
| 7 | 25% | 1.75 | 1 | 6 | 5 |
| 3 | 10% | 0.3 | 0 | 3 | 2 |
| 10 | 50% | 5 | 5 | 5 | 5 |

[EV-GEMRB-RESIST]

A save for half against 11 damage leaves 5, while 50% resistance to 11 leaves 6.
[EV-GEMRB-SAVEPIPE, EV-GEMRB-RESIST]

## Experiment scenarios

[COMBAT-DAMAGE-001](../../scenarios/combat/COMBAT-DAMAGE-001.json) tests rounding after
percentage resistance. It has not been executed.

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-DAMAGE | E2 | Bonuses against a creature type and the difficulty setting change damage before stoneskin and resistance do. Mirror images can take the hit instead. Damage at or beyond a threshold below zero hit points causes a special death. |
| EV-GEMRB-RESIST | E2 | The resisted share is computed as a percentage, rounded toward zero, and subtracted. At or above 100% resistance the damage may become healing, depending on a per-game setting that is on for BG2:EE. |
| EV-GEMRB-SAVEPIPE | E2 | If an effect allows several save types, any success is enough. Specialist mages impose -2 and receive +2 for their own school. Save-for-half halves damage, rounding down. |

## Unresolved questions

- Does BG2:EE round the resisted share, the final damage, or to the nearest number?
- Is there a minimum damage for a hit that is only partly resisted?
- How is a fraction handled when resistance is negative?
- When a save for half and resistance both apply, which comes first?
- How is damage rounded after the difficulty setting changes it?
- How much healing does resistance above 100% give?

## Omitted sections

- **Terminology**: the facts collected so far do not cover it.
- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
- **State transitions**: the facts collected so far do not cover it.
- **Evaluation order**: the facts collected so far do not cover it.
- **Timing behaviour**: the facts collected so far do not cover it.
- **Special cases**: the facts collected so far do not cover it.
- **Known quirks**: the facts collected so far do not cover it.
- **Decision tables**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
