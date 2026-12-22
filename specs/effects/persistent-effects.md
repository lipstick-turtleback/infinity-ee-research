# Persistent effects

## Metadata

- Specification ID: SPEC-EFFECTS-PERSISTENT-EFFECTS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-FEEBLE, EV-IESDP-TIMING

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers changes that outlast an ordinary duration, and the difference between a
lasting change to a creature and a lasting effect on it.

## Functional rules

1. IESDP distinguishes base from modified statistics. With timing mode 1, the base value is
   usually what changes, and the effect does not remain. [EV-IESDP-TIMING]
2. With timing mode 9, the effect itself remains on the creature, even through resurrection.
   [EV-IESDP-TIMING]
3. In GemRB, a creature under Feeblemind has an intelligence of 3. When it is cured, it has its
   former intelligence again. [EV-GJS-FEEBLE]

## Decision tables

| Case | What persists | Evidence |
| --- | --- | --- |
| Timing mode 1 | Usually the changed base value, without an effect | EV-IESDP-TIMING |
| Timing mode 9 | The attached effect | EV-IESDP-TIMING |
| Feeblemind (GemRB only) | An intelligence of 3, until cured | EV-GJS-FEEBLE |

## Synthetic examples

A creature with an intelligence of 14 is struck by Feeblemind. Its intelligence is 3. After the
cure it is 14 again. [EV-GJS-FEEBLE]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-FEEBLE | E2 | Feeblemind sets intelligence to 3 while it lasts. Curing it restores the previous value. |
| EV-IESDP-TIMING | E1 | Creatures have base and modified statistics. Timing mode 1 usually changes the base value and disappears; mode 9 stays attached and survives resurrection. |

## Unresolved questions

- Which timing mode does Feeblemind use, and does it survive death and resurrection?
- Which cures end Feeblemind?
- If intelligence changes for another reason during Feeblemind, what value does the cure restore?
- Can an effect with timing mode 9 be removed at all, and by what?
- When does timing mode 1 not change the base value?
- Which effects of a dead creature are lost, and which remain after resurrection?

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
