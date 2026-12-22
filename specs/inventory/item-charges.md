# Item charges

## Metadata

- Specification ID: SPEC-INVENTORY-ITEM-CHARGES
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-CHARGES, EV-GJS-RECHARGE, EV-GJS-TIMEDITEM

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers what happens when an item runs out of charges, which items recharge, and items that exist for a limited time.

## Functional rules

All rules here are known only from GemRB.

1. An item's own data decides its fate when the last charge is spent. It may stay, vanish silently, vanish with a sound, or stay without charges until rest restores them. [EV-GJS-CHARGES]
2. Rest recharges only the items that are marked for it. [EV-GJS-RECHARGE]
3. Some items last for a set number of days. They then either disappear or become another item. The game looks for expired items at each change of the hour. [EV-GJS-TIMEDITEM]

## Boundary conditions

- An item whose time ends partway through an hour stays until the next hour begins, because that is when the check is made. [EV-GJS-TIMEDITEM]

## Decision tables

Fate of an item with one charge left, after that charge is used:

| Setting of the item | Right after use | After rest | Evidence |
| --- | --- | --- | --- |
| Kept | present, no charges | present, not recharged unless marked for it | EV-GJS-CHARGES, EV-GJS-RECHARGE |
| Destroyed | gone, with or without a sound | gone | EV-GJS-CHARGES |
| Recharges by rest | present, no charges | present, usable again | EV-GJS-CHARGES, EV-GJS-RECHARGE |

## Synthetic examples

An item's time runs out at 14:20. It is still there at 14:40 and is removed or replaced when the clock reaches 15:00. [EV-GJS-TIMEDITEM]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-CHARGES | E2 | When its last charge is used, an item is kept, destroyed with or without a sound, or kept until recharged by rest, as its own data says. |
| EV-GJS-RECHARGE | E2 | Only items marked for it recharge during rest. |
| EV-GJS-TIMEDITEM | E2 | Some items exist for a limited number of days and then disappear or turn into another item. This is checked when the hour changes. |

## Unresolved questions

- Does rest restore all charges or only some?
- Does an item with several abilities count each ability's charges separately, and which one decides that the item is spent?
- How does losing the last charge affect a stack of such items?
- Are expired items also removed from containers, shops and characters outside the party?
- When does the count of days begin?
- Can an item kept without charges still be equipped or sold?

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
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
