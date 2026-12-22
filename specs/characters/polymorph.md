# Polymorph

## Metadata

- Specification ID: SPEC-CHARACTERS-POLYMORPH
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-IESDP-OP135, EV-IESDP-OP135BUG, EV-IESDP-OP135END, EV-IESDP-OP53

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers effects that change a creature's form or only its looks, and how such changes end. All rules come from IESDP and none has been tested.

## Terminology

- **Appearance change**: an effect that changes only how a creature looks.
- **Polymorph**: an effect that gives a creature another form, in looks only or in full.

## Functional rules

### Appearance change

1. An appearance change marked as high priority wins over others, in whatever order they are applied. [EV-IESDP-OP53]
2. Applied permanently, an appearance change replaces the creature's basic look and cannot be removed. [EV-IESDP-OP53]

### Polymorph

3. A polymorph has two forms. One changes appearance only. The other also gives the statistics and resistances of the new form and prevents spell casting. [EV-IESDP-OP135]
4. A polymorph effect that names no creature removes other polymorph effects. It also removes whatever is in the magic weapon slot. [EV-IESDP-OP135END]

## Known quirks

- In the Enhanced Editions, changing directly from one unnatural form to another makes the game treat worn equipment as taken off. Its bonuses are lost. [EV-IESDP-OP135BUG]

## Decision tables

| Effect | Looks | Statistics and resistances | Spell casting | Evidence |
| --- | --- | --- | --- | --- |
| Appearance change | change | no change | not affected | [EV-IESDP-OP53] |
| Polymorph, appearance only | change | no change | not affected | [EV-IESDP-OP135] |
| Polymorph, full | change | those of the new form | prevented | [EV-IESDP-OP135] |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-IESDP-OP135 | E1 | Polymorph either changes appearance only, or also gives the statistics and resistances of the new form and prevents spell casting. |
| EV-IESDP-OP135BUG | E1 | In the Enhanced Editions, changing directly from one unnatural form to another makes the game treat worn equipment as taken off, so its bonuses are lost. |
| EV-IESDP-OP135END | E1 | A polymorph effect that names no creature removes other polymorph effects. It also removes whatever is in the magic weapon slot. |
| EV-IESDP-OP53 | E1 | One effect changes only how a creature looks. A change marked as high priority wins over others, whatever the order. If applied permanently it replaces the creature's basic look and cannot be removed. |

## Unresolved questions

- Which statistics does a full polymorph replace, and what happens to current and maximum hit points?
- Which looks win when two appearance changes are both high priority, or neither is?
- Does a second polymorph replace the first or wait beneath it?
- When are the bonuses lost through the quirk above restored?
- What counts as an unnatural form?
- Does a high-priority appearance change also win over a polymorph?

## Omitted sections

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
- **Synthetic examples**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
