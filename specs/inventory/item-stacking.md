# Item stacking

## Metadata

- Specification ID: SPEC-INVENTORY-ITEM-STACKING
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-STACKMERGE, EV-GJS-STACKONE, EV-GJS-STACKSPLIT, EV-GJS-STACKSWAP

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers merging, swapping and splitting stacks of the same item.

## Functional rules

All rules here are known only from GemRB. They are not confirmed BG2:EE behaviour.

1. Dropping an item on another of the same kind moves as many units as fit. The rest stays with the player. [EV-GJS-STACKMERGE]
2. Dropping an item on a full stack merges nothing. The two change places. [EV-GJS-STACKSWAP]
3. A stack of two or more can be split. The player chooses how many units to take. [EV-GJS-STACKSPLIT]
4. An item whose data allows no stacking can be neither merged nor split. [EV-GJS-STACKONE]

## Mathematical formulas

For a target stack that is not full [EV-GJS-STACKMERGE]:

- units moved = min(units dropped, stack limit - units in the target)
- units left with the player = units dropped - units moved

## Synthetic examples

The stack limit of 20 and the counts are made up.

| Dropped | In the target | Target afterwards | Left with the player | Evidence |
| --- | --- | --- | --- | --- |
| 5 | 10 | 15 | 0 | EV-GJS-STACKMERGE |
| 15 | 12 | 20 | 7 | EV-GJS-STACKMERGE |
| 8 | 20 | 8 | 20, by a swap | EV-GJS-STACKSWAP |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-STACKMERGE | E2 | Dropping an item on the same kind of item moves as many units as fit. What is left over stays with the player. |
| EV-GJS-STACKONE | E2 | Items whose data allows no stacking cannot be split or merged. |
| EV-GJS-STACKSPLIT | E2 | A stack of two or more can be split. The player chooses the number. |
| EV-GJS-STACKSWAP | E2 | Dropping an item on a full stack swaps the two instead of merging. |

## Unresolved questions

- What sets the stack limit, and does it differ between a backpack slot and an equipped slot?
- Do an identified and an unidentified item of the same kind merge?
- Does a difference in charges, or being stolen, prevent a merge?
- Can the player split off the whole stack or none of it?
- Where do the units that were split off go if the backpack is full?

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
