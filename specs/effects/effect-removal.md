# Effect removal

## Metadata

- Specification ID: SPEC-EFFECTS-EFFECT-REMOVAL
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-EQUIPREMOVE

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers which effects end when an item is taken off. No facts are available
about other kinds of removal.

## Functional rules

This rule is known only from GemRB. It is not confirmed for BG2:EE.

1. Effects from equipment are tied to the slot they came from. When an item is taken off, the
   effects from its slot end. Every other effect on the creature continues.
   [EV-GJS-EQUIPREMOVE]

## Synthetic examples

Identical items are worn in slots A and B. The item in slot A is taken off. The effects from
slot A end, and those from slot B stay, even though the items are the same.
[EV-GJS-EQUIPREMOVE]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-EQUIPREMOVE | E2 | Taking off an item ends only the effects that came from that item's slot. |

## Unresolved questions

- Which effects can be dispelled or removed by another effect, and which cannot?
- When a spell's effects are removed, do all of them go together?
- Does an effect that an item placed on another creature end when the item is taken off?
- Does swapping one item directly for another end the old effects before the new ones start?
- What happens to the active effects of a creature that dies?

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
