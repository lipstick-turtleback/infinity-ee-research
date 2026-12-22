# Spellcasting quirks

## Metadata

- Specification ID: SPEC-QUIRKS-SPELLCASTING-QUIRKS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-MAGICRES, EV-GJS-AURA, EV-GJS-CONTFAR, EV-GJS-LEARN, EV-GJS-SURGELEVEL, EV-GJS-SURGEROLL, EV-IESDP-PROB

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Collects spellcasting behaviour that goes against what one would expect, mostly about which dice are shared and what happens when an order cannot be carried out.

## Functional rules

### Shared dice

1. According to IESDP, the probability of effects appears to be rolled once for each kind of target, not once per effect. Effects of one spell are therefore not independent. [EV-IESDP-PROB]
   - Caveat: the source itself only says "appears to".
2. In GemRB, the roll that decides effect probability also decides magic resistance. It runs from 0 to 99, and resistance succeeds if it is below the resistance value. Self-cast and equipped effects are not resisted. [EV-GEMRB-MAGICRES]

### Known only from GemRB

3. After starting a spell, a caster must wait 100 ticks, about 6.7 seconds, before starting the next. An order given earlier is kept and waits. [EV-GJS-AURA]
4. Learning a spell from a scroll can fail. A d100 roll must not exceed a chance set by intelligence. On the easier difficulty settings it always succeeds. [EV-GJS-LEARN]
5. In GemRB, a specialist adds 15 to that roll for the specialist's own school and subtracts 15 for other schools. As a low roll is good, the own school is harder to learn. [EV-GJS-LEARN]
   - Caveat: this is the opposite of what one would expect and may be a mistake in GemRB. Do not copy it without a test in BG2:EE.
6. A wild surge does not roll again for its outcome. The outcome number is the d100 result that caused the surge, plus the wild magic modifier, plus caster level. At 100 or more, or at 0 or less, the spell works normally. [EV-GJS-SURGEROLL]
7. Higher-level casters therefore surge less often, although no rule says so directly. An ordinary surge has a roll of 1 to 5. With a modifier of 5, a caster of level 93 surges only on a roll of 1, and from level 94 never. [EV-GJS-SURGELEVEL]
   - Caveat: this follows from the reported formula and needs confirming.
8. A contingency that answers a hit checks whether the attacker is within the range of its spell. If not, the spell fails with a message. [EV-GJS-CONTFAR]

## Mathematical formulas

- surge outcome = causing roll + wild magic modifier + caster level [EV-GJS-SURGEROLL]
- a spell is learnt if d100 + school adjustment ≤ chance, where the adjustment for a specialist is +15 for the own school and -15 for others [EV-GJS-LEARN]

## Synthetic examples

The inputs are made up. All use GemRB rules.

- Caster level 12, modifier 0, causing roll 3: the outcome is 3 + 0 + 12 = 15. [EV-GJS-SURGEROLL]
- Caster level 93, modifier 5: a roll of 1 gives 99, a surge. A roll of 2 gives 100, a normal spell. [EV-GJS-SURGEROLL, EV-GJS-SURGELEVEL]
- Learning chance 85, roll 75. A specialist fails for the own school, as 75 + 15 = 90. For another school the total is 60, a success. [EV-GJS-LEARN]
- One roll of 30 against 40% magic resistance: 30 is below 40, so the spell's effects are resisted. The same 30 is used for effect probability. [EV-GEMRB-MAGICRES]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-MAGICRES | E2 | Magic resistance succeeds when a 0-99 roll is below the resistance value. It is the same roll that decides effect probability. Self-cast and equipped effects are not resisted. |
| EV-GJS-AURA | E2 | After starting a spell, a caster must wait 100 ticks, about 6.7 seconds, before starting another. An order given sooner waits and is not lost. |
| EV-GJS-CONTFAR | E2 | A contingency that answers a hit checks that the attacker is within the spell's range. A spell out of range fails with a message. |
| EV-GJS-LEARN | E2 | Learning a spell from a scroll can fail. A d100 roll must not exceed a chance set by intelligence. In GemRB, specialists add 15 to the roll for their own school and subtract 15 for others. On the easier difficulty settings learning always succeeds. |
| EV-GJS-SURGELEVEL | E2 | Because an ordinary surge has a roll of 1 to 5 and caster level is added, higher-level casters surge less often. With a modifier of 5, a level 93 caster surges only on a roll of 1, and from level 94 never. |
| EV-GJS-SURGEROLL | E2 | The outcome number is the d100 result that caused the surge, plus the wild magic modifier, plus caster level. There is no second roll. At 100 or more, or at 0 or less, the spell works normally. |
| EV-IESDP-PROB | E1 | Effect probability appears to be rolled once for each kind of target, not once per effect. |

## Unresolved questions

- Does BG2:EE use one roll for both effect probability and magic resistance?
- What are the kinds of target that each get their own probability roll?
- Is a specialist's own school easier or harder to learn in BG2:EE?
- Do high-level casters really stop surging in BG2:EE?
- Is a contingency used up when its spell fails because the attacker is too far away?
- If several orders arrive during the wait after a spell, are all of them kept?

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
