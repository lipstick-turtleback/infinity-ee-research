# Haste and slow

## Metadata

- Specification ID: SPEC-COMBAT-HASTE-AND-SLOW
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-HASTE, EV-GJS-HASTECAP, EV-GJS-HASTEMOVE, EV-GJS-HASTERANK, EV-GJS-HASTESLOW, EV-IESDP-OP16, EV-IESDP-OP40

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes how the kinds of haste, and slow, change attacks per round, movement, speed and casting,
and what happens when haste and slow meet.

## Terminology

- **Base rate**: attacks per round before haste. It can include a half attack.
- **Normal**, **improved** and **weak** haste: three kinds with different attack bonuses.

## Functional rules

1. Normal haste gives one more attack and drops any remaining half. [EV-IESDP-OP16, EV-GEMRB-HASTE]
2. Improved haste doubles the base rate. [EV-IESDP-OP16, EV-GEMRB-HASTE]
3. Weak haste only turns a half attack into a whole one. [EV-IESDP-OP16, EV-GEMRB-HASTE]
4. The limit under haste is disputed. See [CON-004](../../research/contradictions/CON-004.md).
   - IESDP gives a cap for each kind: 6 for normal, 10 for improved, 5 for weak. [EV-IESDP-OP16]
   - GemRB sets no cap at this step. [EV-GEMRB-HASTE] It applies haste after every other change to
     the rate, and the result may pass the usual limit of 5. [EV-GJS-HASTECAP]
5. How haste makes attacks come sooner is disputed. See
   [CON-019](../../research/contradictions/CON-019.md).
   - IESDP: haste halves the round timer that attacks use. [EV-IESDP-OP16]
   - GemRB: normal and improved haste make attacks faster by 2 speed points. [EV-GEMRB-HASTE]
6. Haste and slow cancel each other. [EV-IESDP-OP40] In GemRB, haste on a slowed creature ends the
   slow. Slow on a hasted creature ends the haste, and the slow itself starts a moment later.
   [EV-GJS-HASTESLOW]
7. Slow doubles casting time. [EV-IESDP-OP40] The amount is disputed:
   [CON-013](../../research/contradictions/CON-013.md).

The next rules are known only from GemRB:

8. Every kind of haste doubles movement rate. Slow halves both movement rate and attacks per round.
   [EV-GJS-HASTEMOVE, EV-GEMRB-HASTE]
9. When several kinds of haste are active, the strongest sets the attack bonus. The order is
   improved, normal, movement-only. [EV-GJS-HASTERANK]
10. The 2 speed points of rule 5 may or may not combine with other speed bonuses. [EV-GEMRB-HASTE]
    This is disputed: [CON-009](../../research/contradictions/CON-009.md).

## Mathematical formulas

| Kind | Rate without a cap | Rate with the IESDP cap |
| --- | --- | --- |
| Normal | floor(base + 1) | min(6, floor(base + 1)) |
| Improved | base × 2 | min(10, base × 2) |
| Weak | base with a half rounded up | the same, at most 5 |

[EV-IESDP-OP16, EV-GEMRB-HASTE]

## Synthetic examples

| Base rate | Normal | Improved | Weak |
| --- | --- | --- | --- |
| 1 | 2 | 2 | 1 |
| 1.5 | 2 | 3 | 2 |
| 3.5 | 4 | 7 | 4 |
| 5 | 6 | 10 | 5 |

[EV-IESDP-OP16, EV-GEMRB-HASTE]

These results are the same with and without the caps. The caps matter only for a base rate above 5.
At a base rate of 6, for example, normal haste gives 7 without a cap and 6 with it.

## Experiment scenarios

- [COMBAT-APR-002](../../scenarios/combat/COMBAT-APR-002.json): which caps apply to attacks per
  round. Not executed.
- [COMBAT-HASTESPEED-001](../../scenarios/combat/COMBAT-HASTESPEED-001.json): how haste makes attacks
  come sooner. Not executed. It compares two answers. Either haste halves the time in which attacks
  are made, meaning the first delay, the gaps between attacks, or both. Or it shortens the delay by
  the same 2 speed points for every weapon.

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-HASTE | E2 | Normal haste adds one attack and drops a half, improved haste doubles, weak haste rounds up. No cap is applied at this point. Normal and improved haste make attacks faster by 2 speed points; slow halves attacks. |
| EV-GJS-HASTECAP | E2 | The attack bonus from haste is applied after every other change to attacks per round and may exceed the usual limit of 5. |
| EV-GJS-HASTEMOVE | E2 | All kinds of haste double movement rate. Slow halves movement rate and attacks per round. |
| EV-GJS-HASTERANK | E2 | When several kinds of haste are active, the strongest decides the attack bonus: improved, then normal, then movement-only. |
| EV-GJS-HASTESLOW | E2 | Haste applied to a slowed creature ends the slow. Slow applied to a hasted creature ends the haste, and the slow then takes hold a moment later. |
| EV-IESDP-OP16 | E1 | Normal haste adds one attack, rounded down, up to 6. Improved haste doubles attacks up to 10. Weak haste rounds a half attack up, up to 5. Haste halves the round timer used by attacks. |
| EV-IESDP-OP40 | E1 | Slow and haste cancel each other. Slow doubles casting time. |

## Unresolved questions

- Can the rate that enters haste be above 5 in BG2:EE? If not, the disputed caps cannot be told apart.
- Is "weak" haste the same thing as "movement-only" haste? The facts use both names.
- Does haste halve the attack timer or take off 2 speed points in BG2:EE?
- When haste and slow cancel, does the newer one keep working, or do both end?
- How does slow treat a half attack that is left after halving?
- Does weak haste make attacks faster at all? The GemRB fact gives the 2 points only to normal and
  improved haste.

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
- **Decision tables**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
