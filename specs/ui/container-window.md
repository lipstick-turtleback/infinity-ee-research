# Container window

## Metadata

- Specification ID: SPEC-UI-CONTAINER-WINDOW
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-BARLOOT, EV-GJS-CONTLIMIT, EV-GJS-CONTPILE, EV-GJS-QUICKLOOT

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers piles of items on the ground, the capacity of containers, and the quick-loot view.

## Functional rules

All rules here are known only from GemRB. Rules 3 and 4 are its account of BG2:EE.

1. Items lying on the ground form a pile. A pile works as a container that has no lock. [EV-GJS-CONTPILE]
2. A container can hold any number of items of any total weight. [EV-GJS-CONTLIMIT]
   - Caveat: bags are items of a separate kind, and they do have a capacity.
3. The quick-loot view lists the items of ground piles near the selected character. [EV-GJS-QUICKLOOT]
4. A button on the action bar window opens the quick-loot view and closes it again. [EV-GJS-BARLOOT]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-BARLOOT | E2 | BG2:EE has a button on the action bar window that opens and closes the quick-loot view. |
| EV-GJS-CONTLIMIT | E2 | Containers have no limit on the number or weight of items. |
| EV-GJS-CONTPILE | E2 | Items on the ground are held in a pile, which works as a container without a lock. |
| EV-GJS-QUICKLOOT | E2 | BG2:EE has a quick-loot view that lists items from ground piles near the selected character. |

## Unresolved questions

- How near must a pile be for quick loot to list it?
- Which character's surroundings count when several are selected?
- Does quick loot also list the contents of chests or of fallen creatures?
- How does the player move items between a container and a character, and what happens when the backpack is full?
- What closes the container window: distance, an attack, or only the player?
- When is an empty pile removed?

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
- **Synthetic examples**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
