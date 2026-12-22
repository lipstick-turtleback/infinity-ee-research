# Effect stacking quirks

## Metadata

- Specification ID: SPEC-QUIRKS-EFFECT-STACKING-QUIRKS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-EQUIPTWICE, EV-GJS-STATMODES, EV-IESDP-OP1, EV-IESDP-OP126, EV-IESDP-OP178, EV-IESDP-OP190, EV-IESDP-OP321

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Collects cases where two effects of the same kind do not combine as one might guess. There is no single stacking rule: each kind of effect has its own.

## Functional rules

1. Bonuses to hit or damage against one creature type do not add up. The oldest match is used, and equipped effects are considered first. A later, larger bonus is therefore ignored. [EV-IESDP-OP178] This is disputed: [CON-006](../../research/contradictions/CON-006.md).
2. The bonus that is used applies to all attacks of its owner, not only those made with the weapon that carries it. Critical hits multiply the damage part. [EV-IESDP-OP178]
3. Physical speed effects do the opposite: the last one applied wins. Attack speed runs from 0, the best, to 10, the worst. [EV-IESDP-OP190] How speed bonuses combine with haste is disputed: [CON-009](../../research/contradictions/CON-009.md).
4. Attack-rate effects do stack in the Enhanced Editions: their numbers of attacks are added. Original BG2 instead adds encoded key values. Only the Enhanced Editions have a mode that fixes the final value. [EV-IESDP-OP1]
5. Movement effects can add to the speed, set it, or change it by a percentage. The Enhanced Editions have two percentage forms. One does not stack. The other multiplies. [EV-IESDP-OP126]
6. In GemRB, a statistic can be changed by adding, by setting, or by setting it to a percentage of its base value. The percentage form replaces the current value, so earlier changes are lost. [EV-GJS-STATMODES]
7. In GemRB, wearing two copies of one item applies the effects of both. [EV-GJS-EQUIPTWICE]
8. A spell can prevent stacking with itself by removing every effect left by an earlier casting. This works only if the removal is the first effect of the spell. [EV-IESDP-OP321]

## Decision tables

| Kind of effect | Two at once | Evidence |
| --- | --- | --- |
| Bonus against a creature type | oldest counts, equipped first (disputed) | EV-IESDP-OP178 |
| Physical speed | last applied counts | EV-IESDP-OP190 |
| Number of attacks, Enhanced Editions | both add up | EV-IESDP-OP1 |
| Movement, multiplying percentage | percentages multiply | EV-IESDP-OP126 |
| Movement, other percentage | does not stack | EV-IESDP-OP126 |

## Synthetic examples

All inputs are made up.

- Two unequipped bonuses against the same creature type: an older +1 and a newer +4. The result is +1, not +5 or +4. [EV-IESDP-OP178]
- Speed 12 with two multiplying movement effects of 50%: 12 × 0.5 × 0.5 = 3. [EV-IESDP-OP126]
- In GemRB, a base of 10 is raised by 6 to 16. An effect then sets it to 50% of the base. The result is 5, not 8 or 11. [EV-GJS-STATMODES]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-EQUIPTWICE | E2 | Two worn copies of the same item both apply their effects. |
| EV-GJS-STATMODES | E2 | A statistic-changing effect can add to the value, set it, or set it to a percentage of the base value. The percentage form replaces the current value rather than adding to it. |
| EV-IESDP-OP1 | E1 | In the Enhanced Editions, stacked attack-rate effects add their numbers of attacks. In original BG2 they add encoded key values instead. A final-value mode exists only in the Enhanced Editions. |
| EV-IESDP-OP126 | E1 | Movement effects can add to the speed, set it, or change it by a percentage. The Enhanced Editions have two percentage forms: one does not stack, and the other multiplies, so two halvings leave a quarter. |
| EV-IESDP-OP178 | E1 | Several to-hit or damage bonuses against the same creature type do not add up: the oldest match is used, with equipped effects first. The damage bonus is multiplied by critical hits. Both bonuses affect all of the attacker's attacks, not only those with the weapon that carries them. |
| EV-IESDP-OP190 | E1 | Physical speed effects do not add up; the last one applied wins. Attack speed ranges from 0 (best) to 10 (worst). |
| EV-IESDP-OP321 | E1 | A spell can stop itself from stacking by first removing all effects that came from an earlier casting of the same spell. This removal has to be the first effect of the spell. |

## Unresolved questions

- Do bonuses against a creature type stack in BG2:EE?
- Two worn copies of an item both apply, but only one bonus against a creature type counts. Does a second copy that carries such a bonus add anything?
- When two movement effects do not stack, which one counts?
- In what order are adding, setting and percentage effects combined when all are present?
- What happens to a spell's own new effects if its removal effect is not the first?
- In what order are speed bonuses and haste applied?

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
- **Known quirks**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
