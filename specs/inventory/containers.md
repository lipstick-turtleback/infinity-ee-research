# Containers

## Metadata

- Specification ID: SPEC-INVENTORY-CONTAINERS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-CONTPILE, EV-GJS-CONTRANDOM, EV-GJS-KEYKEEP, EV-GJS-QUICKLOOT

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers keys, items lying on the ground, random contents and the quick-loot view.

## Functional rules

All rules here are known only from GemRB. They are not confirmed BG2:EE behaviour.

1. A key opens its container without being used up. The lock itself is unchanged, so somebody without the key still finds the container locked. [EV-GJS-KEYKEEP]
2. Items on the ground lie in a pile. A pile behaves like a container that has no lock. [EV-GJS-CONTPILE]
3. Part of the contents of some containers is drawn from treasure tables at random. This is done when the area is loaded for the first time. [EV-GJS-CONTRANDOM]
4. BG2:EE offers a quick-loot view. It lists what lies in the ground piles near the selected character. [EV-GJS-QUICKLOOT]

## Decision tables

| Object | Opener holds the key | Result | Evidence |
| --- | --- | --- | --- |
| Ground pile | not relevant | opens | EV-GJS-CONTPILE |
| Locked container | yes | opens, key kept, lock remains | EV-GJS-KEYKEEP |
| Locked container | no | still locked | EV-GJS-KEYKEEP |

The last row leaves aside other ways of opening a lock, which these facts do not cover.

## Synthetic examples

A character opens a locked chest with a key and leaves. The key is still in the backpack. A companion without a key then tries the chest and finds it locked. [EV-GJS-KEYKEEP]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-CONTPILE | E2 | Items on the ground are held in a pile, which works as a container without a lock. |
| EV-GJS-CONTRANDOM | E2 | Some container contents are picked at random from treasure tables when the area is first loaded. |
| EV-GJS-KEYKEEP | E2 | Opening a container with a key does not use up the key, and the container stays locked for later attempts without it. |
| EV-GJS-QUICKLOOT | E2 | BG2:EE has a quick-loot view that lists items from ground piles near the selected character. |

## Unresolved questions

- How near must a pile be to appear in the quick-loot view?
- Does the quick-loot view include containers other than ground piles?
- Can a container or a pile become full?
- When does an empty pile disappear?
- Are random contents fixed for good after the first load, including when an earlier save is loaded?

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
