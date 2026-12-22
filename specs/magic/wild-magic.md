# Wild magic

## Metadata

- Specification ID: SPEC-MAGIC-WILD-MAGIC
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRBDOC-SPLSPEC, EV-GEMRBDOC-WILDMAG, EV-GJS-SURGECHANCE, EV-GJS-SURGEEXEMPT, EV-GJS-SURGEFAIL, EV-GJS-SURGEFORCE, EV-GJS-SURGELEVEL, EV-GJS-SURGEROLL, EV-GJS-SURGESHIELD

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers when a spell sets off a wild surge, how the outcome number is found, and what prevents a surge. All facts here come from GemRB. None has been checked in BG2:EE.

## Terminology

- **Surge roll**: the single d100 roll that decides both whether a spell surges and what the surge does.
- **Ordinary surge**: a surge caused by a surge roll of 5 or less, not by a forcing effect.
- **Forced check**: a surge check that an effect imposes on a spell.
- **Modifier**: the caster's wild magic modifier.
- **Outcome number**: the total that decides what a surge does.

## Functional rules

The rules below describe GemRB.

1. A caster with a wild magic modifier surges when the surge roll is 5 or less. [EV-GJS-SURGECHANCE]
2. A caster without a modifier never surges, unless an effect imposes a forced check. In a forced check the limit of 5 does not apply: every surge roll counts as a surge, and its outcome number is then used as usual. [EV-GJS-SURGECHANCE, EV-GJS-SURGEROLL]
3. The outcome number adds the modifier and the caster's level to the surge roll. Nothing is rolled a second time. [EV-GJS-SURGEROLL, EV-GJS-SURGECHANCE]
4. If the outcome number is 100 or more, or 0 or less, the spell works normally. [EV-GJS-SURGEROLL]
5. A high enough caster level therefore makes ordinary surges rarer, and then impossible. Caveat: this follows from the reported formula and still needs confirming. [EV-GJS-SURGELEVEL]
6. With some outcomes the spell fails and does nothing. [EV-GJS-SURGEFAIL]
7. A one-time forced surge applies to the next spell cast and is then gone. [EV-GJS-SURGEFORCE]
8. Each charge of a chaos shield prevents one surge. Protection ends when no charge is left. [EV-GJS-SURGESHIELD]
9. High-level abilities never surge. Nor do spells that set up contingencies, sequencers or familiars. [EV-GJS-SURGEEXEMPT]
10. GemRB's documentation also describes a property that keeps a spell out of wild surges. Other special properties let a spell be cast while silenced, or cast it automatically on rest. [EV-GEMRBDOC-SPLSPEC]

## Mathematical formulas

outcome number = surge roll + modifier + caster level

A surge changes the spell only when the outcome number is from 1 to 99. The surge rolls that do so run from the lowest to the highest value below. If the lowest is above the highest, there are none.

lowest = max(1, 1 - modifier - caster level)

highest = min(limit, 99 - modifier - caster level)

The limit is 5 for an ordinary surge and 100 for a forced check.

[EV-GJS-SURGECHANCE, EV-GJS-SURGEROLL]

## Boundary conditions

- A surge roll of 5 causes an ordinary surge, and 6 does not. In a forced check, 6 also counts. [EV-GJS-SURGECHANCE]
- An outcome number of 99 or 1 changes the spell. An outcome number of 100 or 0 leaves it normal. [EV-GJS-SURGEROLL]
- For an ordinary surge with a modifier of 5, all five rolls change the spell up to level 89, because 5 + 5 + 89 = 99. Level 93 is the last level at which any roll does, because 1 + 5 + 93 = 99. At level 94 the lowest total is 1 + 5 + 94 = 100, so no roll does from there on. Like rule 5, this still needs confirming. [EV-GJS-SURGEROLL, EV-GJS-SURGELEVEL]

## Synthetic examples

The table shows which surge rolls change the spell. Each d100 result is taken to be equally likely, so the number of such rolls is also the percentage chance per casting. [EV-GJS-SURGECHANCE, EV-GJS-SURGEROLL, EV-GJS-SURGELEVEL]

| Caster level | Modifier | Ordinary surge | Forced check |
| --- | --- | --- | --- |
| 1 | 5 | 1 to 5 (5%) | 1 to 93 (93%) |
| 20 | 5 | 1 to 5 (5%) | 1 to 74 (74%) |
| 90 | 5 | 1 to 4 (4%) | 1 to 4 (4%) |
| 93 | 5 | 1 (1%) | 1 (1%) |
| 94 | 5 | None (0%) | None (0%) |
| 10 | -12 | 3 to 5 (3%) | 3 to 100 (98%) |

- At level 20 with a modifier of 5, a surge roll of 40 does nothing in ordinary casting, because it is above 5. In a forced check the outcome number is 40 + 5 + 20 = 65, so the spell changes. [EV-GJS-SURGECHANCE, EV-GJS-SURGEROLL]
- A caster has a chaos shield with 2 charges. The first two surges are prevented. A third is not. [EV-GJS-SURGESHIELD]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRBDOC-SPLSPEC | E2 | Some spells have special properties: usable while silenced, excluded during wild surges, or cast automatically on rest. |
| EV-GEMRBDOC-WILDMAG | E2 | Wild surges map a d100 result to outcomes such as another spell, repeated casts, a changed target or projectile, or a save modifier. A result of 100 or more is a normal cast. |
| EV-GJS-SURGECHANCE | E2 | A caster with a wild magic modifier surges when a d100 roll is 5 or less. Casters without one never surge, unless an effect forces a surge check. A forced check ignores the limit of 5, so every roll counts. The same roll also decides the outcome. |
| EV-GJS-SURGEEXEMPT | E2 | High-level abilities and spells that set up contingencies, sequencers and familiars never surge. |
| EV-GJS-SURGEFAIL | E2 | Some surge outcomes make the spell fail without effect. |
| EV-GJS-SURGEFORCE | E2 | A one-time forced surge is used up by the next spell cast. |
| EV-GJS-SURGELEVEL | E2 | Because an ordinary surge has a roll of 1 to 5 and caster level is added, higher-level casters surge less often. With a modifier of 5, a level 93 caster surges only on a roll of 1, and from level 94 never. |
| EV-GJS-SURGEROLL | E2 | The outcome number is the d100 result that caused the surge, plus the wild magic modifier, plus caster level. There is no second roll. At 100 or more, or at 0 or less, the spell works normally. |
| EV-GJS-SURGESHIELD | E2 | A chaos shield prevents surges, one for each charge, until its charges run out. |

## Unresolved questions

- Does BG2:EE behave as GemRB does on each of these rules, and does it also use a single roll?
- What does each outcome number do? A GemRB document describes outcomes such as a different spell, repeated casts, a changed target or projectile, or a save modifier. How its table was obtained is unclear and it may rest on reverse engineering, so it supports no rule here. It should only suggest an experiment that records outcomes. [EV-GEMRBDOC-WILDMAG]
- Does a one-time forced surge work exactly like a forced check, with every roll counting? Is it used up by a spell that never surges?
- In a forced check on a caster with no wild magic modifier, is the modifier simply 0?
- Which modifier does each wild magic caster have, and what changes it?
- Does a chaos shield lose a charge when the outcome number would have given a normal spell?

## Omitted sections

- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
- **State transitions**: the facts collected so far do not cover it.
- **Evaluation order**: the facts collected so far do not cover it.
- **Timing behaviour**: the facts collected so far do not cover it.
- **Special cases**: the facts collected so far do not cover it.
- **Known quirks**: the facts collected so far do not cover it.
- **Decision tables**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
