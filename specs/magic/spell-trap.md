# Spell trap

## Metadata

- Specification ID: SPEC-MAGIC-SPELL-TRAP
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-SPELLTRAP

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers the spell trap, a protection that absorbs spells and gives its owner spells back. The only fact comes from GemRB. It has not been checked in BG2:EE.

## Functional rules

The rules below describe GemRB.

1. A spell trap absorbs spells that reach its owner. Its capacity is a total number of spell levels, not a number of spells. [EV-GJS-SPELLTRAP]
2. When it absorbs a spell, its owner gets back one spent spell of the same level as the absorbed one. [EV-GJS-SPELLTRAP]

## Mathematical formulas

capacity left = starting capacity - sum of the levels of all absorbed spells

This describes the total only while it stays at zero or above. [EV-GJS-SPELLTRAP]

## Synthetic examples

A trap has a capacity of 12 levels. Its owner has spent two level 3 spells and one level 5 spell.

| Event | Capacity left | Spell restored | Evidence |
| --- | --- | --- | --- |
| Level 3 spell absorbed | 12 - 3 = 9 | One of level 3 | [EV-GJS-SPELLTRAP] |
| Level 5 spell absorbed | 9 - 5 = 4 | One of level 5 | [EV-GJS-SPELLTRAP] |

The owner still has one spent level 3 spell.

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-SPELLTRAP | E2 | A spell trap absorbs incoming spells up to a total number of spell levels and restores one spent spell of the absorbed level to its owner. |

## Unresolved questions

- Does BG2:EE behave as GemRB does on these rules?
- What happens when an incoming spell has a higher level than the capacity left?
- What happens if the owner has no spent spell of the absorbed level?
- Which spent spell is restored when several of that level qualify?
- How does the restoration work for a caster who does not memorize spells?
- Which spells, if any, pass through a spell trap?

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
