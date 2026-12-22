# Magic resistance

## Metadata

- Specification ID: SPEC-MAGIC-MAGIC-RESISTANCE
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-FXAPPLY, EV-GEMRB-MAGICRES

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how magic resistance stops an effect, and where it stands among the other defences. All rules here are known only from GemRB and are not confirmed for BG2:EE.

## Functional rules

1. Magic resistance is tested with a roll from 0 to 99. The effect is resisted when the roll is lower than the target's resistance. [EV-GEMRB-MAGICRES]
2. That roll is not a new one. The same number also decides whether the effect passes its own probability. [EV-GEMRB-MAGICRES]
3. Resistance does not apply to effects that a creature casts on itself, or to effects of its equipment. [EV-GEMRB-MAGICRES]
4. Magic resistance is one of five things that can stop an effect. The others are its probability, a limit on the target's level, an immunity and a saving throw. [EV-GEMRB-FXAPPLY]
5. Magic resistance comes before the saving throw. An effect that is resisted needs no save. [EV-GEMRB-FXAPPLY]

## Boundary conditions

- With resistance 0, no roll is low enough, so nothing is resisted. [EV-GEMRB-MAGICRES]
- With resistance 100, every roll is low enough, so every effect open to resistance is stopped. [EV-GEMRB-MAGICRES]
- A roll equal to the resistance does not resist. [EV-GEMRB-MAGICRES]

## Synthetic examples

Each resistance is considered on its own, for an effect with no other reason to fail. [EV-GEMRB-MAGICRES]

| Resistance | Rolls that resist | Chance to resist |
| --- | --- | --- |
| 1 | 0 | 1% |
| 30 | 0 to 29 | 30% |
| 50 | 0 to 49 | 50% |
| 95 | 0 to 94 | 95% |

## Experiment scenarios

[MAGIC-RESIST-001](../../scenarios/magic/MAGIC-RESIST-001.json) asks whether probability and magic resistance share a roll or use two independent ones. It has not been executed.

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-FXAPPLY | E2 | An effect can be stopped by its probability, by a limit on the target's level, by an immunity, by magic resistance or by a saving throw. Magic resistance is checked before the saving throw. |
| EV-GEMRB-MAGICRES | E2 | Magic resistance succeeds when a 0-99 roll is below the resistance value. It is the same roll that decides effect probability. Self-cast and equipped effects are not resisted. |

## Unresolved questions

- Does BG2:EE share one roll between probability and magic resistance?
- Which rolls let an effect pass its probability: the low ones, the high ones or a chosen range?
- Do all effects of one spell use the same roll, or does each effect have its own?
- Which effects ignore magic resistance, apart from self-cast and equipped ones?
- In what order are probability, the level limit and immunity tested relative to resistance?
- What happens when resistance is below 0 or above 100?

## Implementation considerations

With a shared roll, the two outcomes are linked. The chance that an effect gets through then cannot be found by multiplying the two separate chances. Rule 2 is untested in BG2:EE, so keep this choice easy to change. [EV-GEMRB-MAGICRES]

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
- **Special cases**: the facts collected so far do not cover it.
- **Known quirks**: the facts collected so far do not cover it.
- **Decision tables**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
