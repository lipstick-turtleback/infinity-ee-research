# Combat feedback

## Metadata

- Specification ID: SPEC-COMBAT-COMBAT-FEEDBACK
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-DISRUPTMSG

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes messages the player sees about combat events. Only spell interruption is covered so far.

## Functional rules

This is known only from GemRB and is not confirmed for BG2:EE.

1. In GemRB, when a party member's casting is interrupted, a "disrupted" message appears. [EV-GJS-DISRUPTMSG]
2. In GemRB, when any other caster is interrupted, a "failed" message appears instead. [EV-GJS-DISRUPTMSG]

## Decision tables

| Interrupted caster | Message in GemRB |
| --- | --- |
| Party member | Disrupted |
| Anyone else | Failed |

[EV-GJS-DISRUPTMSG]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-DISRUPTMSG | E2 | An interrupted party caster gets a "disrupted" message and other casters a "failed" message. |

## Unresolved questions

- Does BG2:EE show the same two messages, split in the same way?
- Where does the message appear: over the caster, in the message log, or both?
- Which message do allied or summoned creatures outside the party get?
- What feedback is given for hits, misses, critical results and damage?
- Which player settings turn feedback on or off?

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
- **Synthetic examples**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
