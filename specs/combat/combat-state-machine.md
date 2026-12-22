# Combat states

## Metadata

- Specification ID: SPEC-COMBAT-COMBAT-STATE-MACHINE
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-ATTACKNEEDS, EV-GJS-ATTACKPERSIST

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes how long an attack order lasts, and what the attacker does while it is active.

## State transitions

The state names are ours. The behaviour is GemRB's.

| State | Event | Next state |
| --- | --- | --- |
| Any | Attack order given, a requirement is missing | Approaching [EV-GJS-ATTACKNEEDS] |
| Any | Attack order given, all requirements met | Attacking [EV-GJS-ATTACKNEEDS] |
| Approaching | All requirements met | Attacking [EV-GJS-ATTACKNEEDS] |
| Attacking | Same order on the same target | Attacking, unchanged [EV-GJS-ATTACKPERSIST] |
| Approaching or attacking | Target dies or is lost | Order ended [EV-GJS-ATTACKPERSIST] |
| Approaching or attacking | A different order arrives | The new order [EV-GJS-ATTACKPERSIST] |

## Functional rules

These rules are known only from GemRB. They are not confirmed for BG2:EE.

1. In GemRB, an attack order stays active after each attack. It ends when the target dies, when the target is lost, or when a new order replaces it. [EV-GJS-ATTACKPERSIST]
2. In GemRB, giving the same order again on the same target changes nothing. [EV-GJS-ATTACKPERSIST]
3. In GemRB, the attacker can strike only when it is in the target's area, has a clear line of sight and can see the target. [EV-GJS-ATTACKNEEDS]
4. In GemRB, if one of these is missing, the attacker walks closer before attacking. [EV-GJS-ATTACKNEEDS]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-ATTACKNEEDS | E2 | An attack needs the attacker and target in the same area, a clear line of sight and a target the attacker can see. Otherwise the attacker walks closer first. |
| EV-GJS-ATTACKPERSIST | E2 | An attack order continues until the target dies, is lost or another order replaces it. Repeating the order on the same target has no extra effect. |

## Unresolved questions

- What exactly makes a target "lost": leaving the area, turning invisible, or being out of sight for some time?
- What does the attacker do after the order ends? Does it pick a new target?
- How do "walk closer" and "target lost" divide when the target enters another area?
- Does repeating the order keep the timing of the current round in BG2:EE too?
- What starts and ends combat for the party as a whole?

## Omitted sections

- **Terminology**: the facts collected so far do not cover it.
- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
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
