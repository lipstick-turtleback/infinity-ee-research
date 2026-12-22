# Combat interruptions

## Metadata

- Specification ID: SPEC-COMBAT-COMBAT-INTERRUPTIONS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-DISRUPT, EV-GJS-IMMOBILE

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes what stops a creature from acting in combat, and what breaks a spell being cast.

## Functional rules

These rules come from GemRB evidence and are not confirmed by a run of BG2:EE.

1. In GemRB, damage taken during casting can interrupt the spell. [EV-GJS-DISRUPT]
2. In GemRB, creatures that are stunned, held, frozen, petrified or time-stopped cannot move or act. [EV-GJS-IMMOBILE]
3. In GemRB, attacks hit those creatures automatically. [EV-GJS-IMMOBILE]
4. In GemRB, attacks also hit sleeping creatures automatically. The fact does not list sleep among the states that prevent action. [EV-GJS-IMMOBILE]
5. Whether an attack on a helpless target can still miss is disputed and open as [CON-014](../../research/contradictions/CON-014.md). The fact behind rules 3 and 4 names no exception. No fact cited here gives the other side. [EV-GJS-IMMOBILE]

## Decision tables

| State of the creature | Can move or act | Hit automatically (disputed, CON-014) |
| --- | --- | --- |
| Stunned, held, frozen, petrified or time-stopped | No | Yes |
| Asleep | Not stated | Yes |

[EV-GJS-IMMOBILE]

## Version differences

| Game | Damage during casting |
| --- | --- |
| Original BG2 | Any damage interrupts the spell |
| Enhanced Editions | Game data selects: always, or one of several kinds of check |

[EV-GJS-DISRUPT]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-DISRUPT | E2 | Damage taken while casting can interrupt the spell. In original BG2 any damage does. The Enhanced Editions let game data choose between always and several kinds of check. |
| EV-GJS-IMMOBILE | E2 | Stunned, held, frozen, petrified and time-stopped creatures cannot move or act and are hit automatically. Sleeping creatures are also hit automatically. |

## Unresolved questions

- Can an attack on a helpless target miss in BG2:EE, for example on a very low roll?
- Which option does BG2:EE's own game data select?
- What are the kinds of check, and what do they roll against?
- Does damage reduced to zero, for example by resistance, still interrupt casting?
- Is an interrupted spell lost from memory?
- Does becoming unable to act during casting also break the spell?
- Can a sleeping creature act in any way before it wakes?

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
- **Implementation considerations**: the facts collected so far do not cover it.
