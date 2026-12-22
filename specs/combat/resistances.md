# Damage resistance

## Metadata

- Specification ID: SPEC-COMBAT-RESISTANCES
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-RESIST, EV-GEMRB-STONESKIN, EV-GJS-RESISTIMMUNE

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes how a percentage resistance reduces damage, how rounding works, and what happens at 100%
and above. Everything here is known only from GemRB. None of it is confirmed for BG2:EE.

## Functional rules

In GemRB:

1. Stoneskin comes before resistance. If the target has a layer left, a physical hit is absorbed
   entirely and one layer is lost. Resistance then has nothing to reduce. [EV-GEMRB-STONESKIN]
2. Otherwise the resisted share is a percentage of the damage, rounded toward zero. It is taken away
   from the damage. [EV-GEMRB-RESIST]
3. At 100% resistance or more, damage may turn into healing. Each game has a setting for this, and
   it is on for BG2:EE. [EV-GEMRB-RESIST]
4. If resistance brings the damage to zero or lower, the player is told that the target is immune.
   [EV-GJS-RESISTIMMUNE]
5. Some damage types, stunning among them, have no resistance of their own. They are never reduced.
   [EV-GJS-RESISTIMMUNE]

## Mathematical formulas

- resisted = trunc(damage × resistance ÷ 100)
- result = damage − resisted

[EV-GEMRB-RESIST]

## Boundary conditions

- Rounding favours the attacker. A small hit can pass through a high resistance unreduced, because
  a resisted share below 1 becomes 0. [EV-GEMRB-RESIST]
- At exactly 100% the result is 0. Above 100% it is negative once the resisted share exceeds the
  damage by a whole point. [EV-GEMRB-RESIST]

## Synthetic examples

| Damage | Resistance | Resisted | Result | Feedback |
| --- | --- | --- | --- | --- |
| 17 | 25% | trunc(4.25) = 4 | 13 | ordinary damage |
| 3 | 30% | trunc(0.9) = 0 | 3 | ordinary damage |
| 1 | 99% | trunc(0.99) = 0 | 1 | ordinary damage |
| 10 | 100% | 10 | 0 | immune |
| 10 | 120% | 12 | −2 | immune, or healing if the setting applies |

[EV-GEMRB-RESIST, EV-GJS-RESISTIMMUNE]

A physical hit of 17 on a target with one stoneskin and 25% resistance deals 0 and removes the skin.
[EV-GEMRB-STONESKIN]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-RESIST | E2 | The resisted share is computed as a percentage, rounded toward zero, and subtracted. At or above 100% resistance the damage may become healing, depending on a per-game setting that is on for BG2:EE. |
| EV-GEMRB-STONESKIN | E2 | A remaining stoneskin absorbs a whole physical hit and loses one layer, before resistance is considered. |
| EV-GJS-RESISTIMMUNE | E2 | When resistance reduces damage to zero or below, feedback reports immunity. Damage types with no matching resistance, such as stunning, are never reduced. |

## Unresolved questions

- Does BG2:EE round the resisted share in the same way?
- How much does a target heal above 100%, and does anything happen at exactly 100%?
- When damage becomes healing, does the player see healing or the immunity message?
- Can a resistance be negative and increase damage?
- Is there a highest resistance a creature can have?
- Which damage types besides stunning have no resistance?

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
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
