# Item restrictions

## Metadata

- Specification ID: SPEC-INVENTORY-ITEM-RESTRICTIONS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-CURSED

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers limits on using and removing items. At present only the rule for cursed items is known.

## Functional rules

1. In GemRB, a cursed item that has been equipped cannot be taken off: the game refuses the attempt. This is not confirmed for BG2:EE. [EV-GJS-CURSED]

## Boundary conditions

- The refusal depends on the item being equipped. The fact does not restrict moving a cursed item that is not equipped. [EV-GJS-CURSED]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-CURSED | E2 | The game refuses to take off a cursed item once it is equipped. |

## Unresolved questions

- How can a curse be lifted, and does the item then come off by itself?
- Does the refusal also cover swapping the cursed item for another one?
- Can the player switch to a different weapon while a cursed weapon is equipped?
- Can other causes, such as a script or an effect, remove an equipped cursed item?
- Which restrictions by class, race, alignment or ability score apply, and when are they tested?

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
- **Synthetic examples**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
