# Spell turning

## Metadata

- Specification ID: SPEC-MAGIC-SPELL-TURNING
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-BOUNCE, EV-GJS-BOUNCEKIND

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers effects that reflect a spell back at its caster. Both facts come from GemRB. Neither has been checked in BG2:EE.

## Functional rules

The rules below describe GemRB.

1. A reflected spell returns to the creature that cast it. It affects that creature in place of the original target. [EV-GJS-BOUNCE]
2. Some reflection effects are narrow: each covers a single named kind of projectile and does not reflect other kinds. [EV-GJS-BOUNCEKIND]

## Synthetic examples

Creature A casts a spell at creature B. The spell uses projectile kind K. The table takes B's reflection effect to be a narrow one.

| Kind covered by B's effect | Reflected | Affected creature | Evidence |
| --- | --- | --- | --- |
| K | Yes | A | [EV-GJS-BOUNCE, EV-GJS-BOUNCEKIND] |
| A different kind | No | B, unless something else stops the spell | [EV-GJS-BOUNCEKIND] |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-BOUNCE | E2 | A reflected spell goes back to its caster and affects that caster instead. |
| EV-GJS-BOUNCEKIND | E2 | Some reflection effects cover only one named kind of projectile. |

## Unresolved questions

- Does BG2:EE behave as GemRB does on these rules?
- What happens when the original caster also has a reflection effect?
- Is reflection limited by a number of spells or spell levels, or only by duration?
- Do the caster's own magic resistance, saving throws and protections apply to the returned spell?
- How are spells that affect an area treated?
- What do the other reflection effects, those not tied to one kind of projectile, select by?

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
- **Decision tables**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
