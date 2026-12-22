# Formations

## Metadata

- Specification ID: SPEC-SIMULATION-FORMATIONS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-FORMATION, EV-GJS-FORMATIONBLOCK

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes how a move order to a group is turned into one destination for each member. All evidence comes from GemRB.

## Inputs

- The chosen formation. [EV-GJS-FORMATION]
- The members that receive the order. [EV-GJS-FORMATION]
- The direction of travel. [EV-GJS-FORMATION]

## Outputs

- One destination for each member. [EV-GJS-FORMATION, EV-GJS-FORMATIONBLOCK]

## Functional rules

These rules describe GemRB and are not confirmed for BG2:EE.

1. The player has five formations ready to pick from. [EV-GJS-FORMATION]
2. When a group is ordered to move, each member is given its own place in the chosen formation. [EV-GJS-FORMATION]
3. The whole pattern is turned to match the direction of travel. [EV-GJS-FORMATION]
4. If a member cannot reach its place, it is given a reachable place nearby instead. [EV-GJS-FORMATIONBLOCK]

## Synthetic examples

- Four members are sent north. One member's place lies inside a building it cannot enter. That member goes to a reachable point near its place. The evidence describes no change for the other three. [EV-GJS-FORMATION, EV-GJS-FORMATIONBLOCK]
- The same group is then sent east. The pattern is now turned to face east. [EV-GJS-FORMATION]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-FORMATION | E2 | A group order gives each member a place in the chosen formation, turned toward the direction of travel. The player keeps five formations ready to pick from. |
| EV-GJS-FORMATIONBLOCK | E2 | If a member's formation place cannot be reached, a nearby reachable place is used. |

## Unresolved questions

- What are the formation shapes and the spacing between places?
- How is a member matched to a place: by party order, by selection order or in another way?
- Which point of the formation sits on the point the player chose?
- How is the direction of travel measured when members start in different places?
- How is the substitute place chosen, and can two members be given the same one?
- Does the group keep one speed so that it stays together?

## Omitted sections

- **Terminology**: the facts collected so far do not cover it.
- **Observable behaviour**: the facts collected so far do not cover it.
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
