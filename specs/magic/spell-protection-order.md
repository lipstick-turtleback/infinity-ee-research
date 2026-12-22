# Spell protection order

## Metadata

- Specification ID: SPEC-MAGIC-SPELL-PROTECTION-ORDER
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-STONESKIN, EV-GJS-GLOBEDRAIN, EV-GJS-GLOBEOWN, EV-GJS-GLOBEPIERCE, EV-GJS-IMMORDER

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers which protection acts first when a creature has several, and how protections that absorb spell levels are used up. All facts here come from GemRB. None has been checked in BG2:EE.

## Terminology

- **Limited-level protection**: a protection that absorbs spells until a stated number of spell levels is used up.
- **Whole-spell check**: a check that accepts or blocks a spell once, with all its effects.

## Functional rules

The rules below describe GemRB.

1. Immunity to a spell is a whole-spell check, and it comes first. Magic resistance and saving throws are checked later, separately for each effect. [EV-GJS-IMMORDER]
2. Protection from spell levels does not stop spells cast by the creature it protects. [EV-GJS-GLOBEOWN]
3. A spell made to strip magical protections is not stopped by a limited-level protection. A minor globe does stop it. [EV-GJS-GLOBEPIERCE]
4. When a spell is absorbed, its level is subtracted from all limited-level protections on the creature. This includes those that did not match the spell. [EV-GJS-GLOBEDRAIN]
5. For physical hits, stoneskin comes before resistance. While a layer remains, it absorbs the entire hit and one layer is lost. [EV-GEMRB-STONESKIN]

## Mathematical formulas

For every limited-level protection on the creature, after one spell is absorbed:

levels left = levels before - level of the absorbed spell

This holds while the result is zero or more. The facts do not cover a result below zero. [EV-GJS-GLOBEDRAIN]

## Evaluation order

| Incoming | First | Then | Evidence |
| --- | --- | --- | --- |
| Spell | Immunity, once for the spell | Magic resistance and saves, for each effect | [EV-GJS-IMMORDER] |
| Physical hit | Stoneskin, if a layer remains | Resistance, if the hit was not absorbed | [EV-GEMRB-STONESKIN] |

The facts do not place magic resistance and saving throws in order relative to each other.

## Synthetic examples

- A creature has two limited-level protections with 10 and 6 levels left. One of them absorbs a level 4 spell. They now have 10 - 4 = 6 and 6 - 4 = 2 levels left. [EV-GJS-GLOBEDRAIN]
- A creature with 3 stoneskin layers takes 2 physical hits. Both are absorbed, resistance is not used, and 3 - 2 = 1 layer remains. [EV-GEMRB-STONESKIN]
- A creature is immune to a spell that has three effects. All three are blocked together, with no magic resistance or save checks. [EV-GJS-IMMORDER]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-STONESKIN | E2 | A remaining stoneskin absorbs a whole physical hit and loses one layer, before resistance is considered. |
| EV-GJS-GLOBEDRAIN | E2 | Absorbing a spell subtracts its level from every limited-level protection on the creature, not only from the one that matched. |
| EV-GJS-GLOBEOWN | E2 | Protection from spell levels never blocks the protected creature's own spells. |
| EV-GJS-GLOBEPIERCE | E2 | Spells made to strip magical protections pass through protections with a limited number of levels, but not through a minor globe. |
| EV-GJS-IMMORDER | E2 | Immunity to a spell is decided for the spell as a whole, before magic resistance and saves are checked for each effect. |

## Unresolved questions

- Does BG2:EE behave as GemRB does on each of these rules?
- What happens when the spell's level is greater than the levels a protection has left?
- Where do reflection and spell trap effects fall in this order?
- Does the caster's own spell reduce a limited-level protection, or leave it untouched?
- Which protections other than a minor globe stop a spell made to strip protections?
- Is magic resistance checked before or after the saving throw?

## Omitted sections

- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
- **State transitions**: the facts collected so far do not cover it.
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
