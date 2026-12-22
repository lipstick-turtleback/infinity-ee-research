# Target selection in combat

## Metadata

- Specification ID: SPEC-COMBAT-TARGET-SELECTION
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-ATTACKNEEDS, EV-GJS-ATTACKPERSIST, EV-GJS-CLICKACTOR, EV-GJS-SELKEEP

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how the player's click chooses a target to attack, and how long the attack on it lasts.

## Preconditions

In GemRB, an attack needs attacker and target in the same area, a clear line of sight, and a target the attacker can see. If any of these is missing, the attacker walks closer first. [EV-GJS-ATTACKNEEDS]

## Functional rules

All rules are known only from GemRB.

1. In GemRB, a left click on a hostile creature orders every selected character to attack it. [EV-GJS-CLICKACTOR]
2. In GemRB, a click on a creature that can talk sends only one character, the speaker. [EV-GJS-CLICKACTOR]
3. In GemRB, an attack goes on until the target dies, is lost, or another order replaces it. [EV-GJS-ATTACKPERSIST]
4. In GemRB, repeating the order on the same target has no extra effect. [EV-GJS-ATTACKPERSIST]
5. In GemRB, the target does not change by itself. If it becomes invalid, the attack ends and no new target is chosen. [EV-GJS-SELKEEP]

## Decision tables

An attack is under way in GemRB:

| Event | Result | Evidence |
| --- | --- | --- |
| The target dies or is lost | The attack ends; no new target | [EV-GJS-ATTACKPERSIST, EV-GJS-SELKEEP] |
| The same order is given again | No change | [EV-GJS-ATTACKPERSIST] |
| A different order is given | It replaces the attack | [EV-GJS-ATTACKPERSIST] |
| The line of sight is blocked | The attacker walks closer | [EV-GJS-ATTACKNEEDS] |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-ATTACKNEEDS | E2 | An attack needs the attacker and target in the same area, a clear line of sight and a target the attacker can see. Otherwise the attacker walks closer first. |
| EV-GJS-ATTACKPERSIST | E2 | An attack order continues until the target dies, is lost or another order replaces it. Repeating the order on the same target has no extra effect. |
| EV-GJS-CLICKACTOR | E2 | A left click on a hostile creature orders every selected character to attack it. A click on a creature that can talk sends only one character, the speaker. |
| EV-GJS-SELKEEP | E2 | A creature chosen as the target of a lasting action stays the target. If it becomes invalid, the action ends and no new target is chosen. |

## Unresolved questions

- When does an unseen target count as lost, so that the attack ends, rather than as one to walk towards?
- Does an attacker follow a target into another area?
- What does a click do on a hostile creature that can also talk?
- After an attack ends, may a script choose the next target at once?
- Does a change of allegiance make a target invalid?

## Omitted sections

- **Terminology**: the facts collected so far do not cover it.
- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **State transitions**: the facts collected so far do not cover it.
- **Mathematical formulas**: the facts collected so far do not cover it.
- **Evaluation order**: the facts collected so far do not cover it.
- **Timing behaviour**: the facts collected so far do not cover it.
- **Boundary conditions**: the facts collected so far do not cover it.
- **Special cases**: the facts collected so far do not cover it.
- **Known quirks**: the facts collected so far do not cover it.
- **Synthetic examples**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
