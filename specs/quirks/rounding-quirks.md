# Rounding quirks

## Metadata

- Specification ID: SPEC-QUIRKS-ROUNDING-QUIRKS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-HASTE, EV-GEMRB-RESIST, EV-GEMRB-SAVEPIPE, EV-GJS-MULTIXP, EV-GJS-PRICEEX, EV-GJS-XPSHARE, EV-IESDP-OP16

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Collects the places where a fraction must be rounded. The direction differs from rule to rule, so no single rounding rule will do.

## Functional rules

### Attacks per round

1. According to IESDP, normal haste adds one attack, rounds down, and stops at 6. Improved haste doubles attacks up to 10. Weak haste rounds a half attack up, up to 5. [EV-IESDP-OP16]
2. GemRB rounds the same way, but applies no cap at this point. [EV-GEMRB-HASTE] The limits are open as [CON-004](../../research/contradictions/CON-004.md).
3. The sources disagree on how haste makes attacks come sooner. IESDP says that haste halves the round timer used by attacks. In GemRB, normal and improved haste make attacks faster by 2 speed points. [EV-IESDP-OP16, EV-GEMRB-HASTE] This is open as [CON-019](../../research/contradictions/CON-019.md). How haste combines with physical speed bonuses is open as [CON-009](../../research/contradictions/CON-009.md).
4. In GemRB, slow halves attacks. How a fraction is then rounded is not stated. [EV-GEMRB-HASTE]

### Known only from GemRB

5. For resistance, the resisted share is rounded toward zero and then subtracted. It is not the remaining damage that is rounded, so the target takes the odd point. At or above 100% resistance, damage may become healing. A per-game setting controls this and is on for BG2:EE. [EV-GEMRB-RESIST]
6. A save for half damage halves the damage and rounds down. The target is spared the odd point. [EV-GEMRB-SAVEPIPE]
7. If an effect allows several types of save, success with any one is enough. Specialist mages impose -2, and receive +2, for their own school. [EV-GEMRB-SAVEPIPE]
8. Shared experience is divided equally among living party members, and each share is rounded down. Dead members receive nothing. [EV-GJS-XPSHARE]
9. A multiclass character divides one pool of experience equally among its classes to find each level. The level of the character as a whole is the average, rounded half up. [EV-GJS-MULTIXP]
10. For prices, all percentages are combined before rounding. Only the final price is rounded, and it is rounded down. [EV-GJS-PRICEEX]

## Mathematical formulas

- normal haste attacks = min(6, floor(attacks + 1)); GemRB leaves out the limit [EV-IESDP-OP16, EV-GEMRB-HASTE]
- damage taken = damage - trunc(damage × resistance ÷ 100), for resistance from 0 to 100 [EV-GEMRB-RESIST]
- damage after a save for half = floor(damage ÷ 2) [EV-GEMRB-SAVEPIPE]
- experience share = floor(award ÷ living members) [EV-GJS-XPSHARE]
- overall level = floor(average of class levels + 0.5) [EV-GJS-MULTIXP]

## Decision tables

| Quantity | Direction | Evidence |
| --- | --- | --- |
| Attacks, normal haste | down | EV-IESDP-OP16, EV-GEMRB-HASTE |
| Attacks, weak haste | up | EV-IESDP-OP16, EV-GEMRB-HASTE |
| Resisted share of damage | toward zero | EV-GEMRB-RESIST |
| Damage after a save for half | down | EV-GEMRB-SAVEPIPE |
| Experience share | down | EV-GJS-XPSHARE |
| Overall multiclass level | half up | EV-GJS-MULTIXP |
| Final price | down | EV-GJS-PRICEEX |

## Synthetic examples

All inputs are made up.

- 1.5 attacks: normal haste gives floor(2.5) = 2. Improved haste gives 3. Weak haste gives 2. [EV-IESDP-OP16, EV-GEMRB-HASTE]
- 7 damage against 50% resistance: trunc(3.5) = 3 is resisted, so 4 is taken. The same 7 damage with a save for half gives floor(3.5) = 3. Two ways to halve give two results. [EV-GEMRB-RESIST, EV-GEMRB-SAVEPIPE]
- An award of 1,000 for six living members gives 166 each. The shares add up to 996. [EV-GJS-XPSHARE]
- Class levels 7 and 8 average 7.5, so the overall level is 8. Levels 7, 7 and 8 average 7.33, so it is 7. [EV-GJS-MULTIXP]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-HASTE | E2 | Normal haste adds one attack and drops a half, improved haste doubles, weak haste rounds up. No cap is applied at this point. Normal and improved haste make attacks faster by 2 speed points; slow halves attacks. |
| EV-GEMRB-RESIST | E2 | The resisted share is computed as a percentage, rounded toward zero, and subtracted. At or above 100% resistance the damage may become healing, depending on a per-game setting that is on for BG2:EE. |
| EV-GEMRB-SAVEPIPE | E2 | If an effect allows several save types, any success is enough. Specialist mages impose -2 and receive +2 for their own school. Save-for-half halves damage, rounding down. |
| EV-GJS-MULTIXP | E2 | A multiclass character has one pool of experience, divided equally among its classes to find each level. The level used for the character as a whole is the average, rounded half up. |
| EV-GJS-PRICEEX | E2 | Percentages are combined first and the final price is rounded down. |
| EV-GJS-XPSHARE | E2 | A shared experience award is divided equally among living party members, rounding down. A total of 1,001 for three members gives 333 each. Dead members receive nothing. |
| EV-IESDP-OP16 | E1 | Normal haste adds one attack, rounded down, up to 6. Improved haste doubles attacks up to 10. Weak haste rounds a half attack up, up to 5. Haste halves the round timer used by attacks. |

## Unresolved questions

- Which of the rules known only from GemRB hold in BG2:EE?
- Do the attack limits of 6, 10 and 5 apply in BG2:EE, and at what point?
- How is a fraction rounded when slow halves an odd or half number of attacks?
- What happens to the experience left over after a shared award?
- How is a multiclass pool rounded when it does not divide evenly?
- When a save for half and resistance both apply, which comes first?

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
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
