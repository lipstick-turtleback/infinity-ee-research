# Spell deflection

## Metadata

- Specification ID: SPEC-MAGIC-SPELL-DEFLECTION
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-BOUNCE, EV-GJS-BOUNCEKIND, EV-GJS-GLOBEDRAIN, EV-GJS-GLOBEPIERCE

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers protections that send a spell back or absorb it, and what absorption costs. All rules here are known only from GemRB and are not confirmed for BG2:EE.

## Terminology

- **Reflection**: the spell returns to its caster.
- **Absorption**: a protection takes in the spell and pays for it in spell levels.
- **Limited-level protection**: a protection that can deal with only a limited total of spell levels.

## Functional rules

### Reflection

1. A reflected spell travels back and affects its original caster in place of the intended target. [EV-GJS-BOUNCE]
2. A reflection effect may work against a single named kind of projectile only. Other projectiles are then outside its scope. [EV-GJS-BOUNCEKIND]

### Absorption

3. Each absorbed spell costs its own level. [EV-GJS-GLOBEDRAIN]
4. The cost is taken from every limited-level protection on the creature, including those that did not match the spell. [EV-GJS-GLOBEDRAIN]

### Spells that strip protections

5. A spell made to strip magical protections is not stopped by limited-level protections. A minor globe does stop it. [EV-GJS-GLOBEPIERCE]
   - The fact does not explain why the minor globe differs, or how other globes behave.

## Decision tables

| Incoming spell | Defence | Result |
| --- | --- | --- |
| Named projectile kind | Reflection for that kind | Returns to the caster [EV-GJS-BOUNCEKIND, EV-GJS-BOUNCE] |
| Other projectile kind | Reflection for a different kind | Not reflected by it [EV-GJS-BOUNCEKIND] |
| Strips protections | Limited-level protection | Passes through [EV-GJS-GLOBEPIERCE] |
| Strips protections | Minor globe | Stopped [EV-GJS-GLOBEPIERCE] |

## Synthetic examples

A creature has two limited-level protections, with 9 and 5 levels left. Each spell below is absorbed. [EV-GJS-GLOBEDRAIN]

| Event | First protection | Second protection |
| --- | --- | --- |
| Start | 9 | 5 |
| Level 3 spell absorbed | 6 | 2 |
| Level 2 spell absorbed | 4 | 0 |

One pool of 14 levels would last longer: 9 levels would be left after the same two spells. Holding two protections at once is therefore not the same as adding them together. [EV-GJS-GLOBEDRAIN]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-BOUNCE | E2 | A reflected spell goes back to its caster and affects that caster instead. |
| EV-GJS-BOUNCEKIND | E2 | Some reflection effects cover only one named kind of projectile. |
| EV-GJS-GLOBEDRAIN | E2 | Absorbing a spell subtracts its level from every limited-level protection on the creature, not only from the one that matched. |
| EV-GJS-GLOBEPIERCE | E2 | Spells made to strip magical protections pass through protections with a limited number of levels, but not through a minor globe. |

## Unresolved questions

- What happens when a spell's level is higher than the levels a protection has left?
- Does a protection end as soon as it reaches 0?
- Does reflection also cost levels, or only absorption?
- If the original caster also has reflection, can the spell bounce again?
- Against the caster, does a reflected spell still allow magic resistance and a saving throw?
- When a creature has both reflection and absorption, which acts first?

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
- **Known quirks**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
