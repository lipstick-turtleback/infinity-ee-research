# Dual wielding

## Metadata

- Specification ID: SPEC-COMBAT-DUAL-WIELDING
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-FORUM-OFFHAND, EV-GEMRB-OFFHAND, EV-GJS-TWOHAND, EV-IESDP-OP178, EV-IESDP-OP54, EV-IESDP-STYLBONU

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes how a creature with a weapon in each hand shares its attacks between them, and which
bonuses reach which hand. The sources disagree on the first point.

## Terminology

- **Main hand** and **off hand**: the two hands that can hold a weapon.
- **Weapon style**: a way of fighting, such as two-weapon style, that brings its own modifiers.

## Functional rules

1. How often the off hand attacks is disputed. See
   [CON-011](../../research/contradictions/CON-011.md).
   - A player report says once per round at any proficiency, unless the off-hand weapon itself
     grants an extra attack. This was advice, given without test data. [EV-FORUM-OFFHAND]
   - In GemRB, unless third-edition rules are in use, the hands take turns throughout the round.
     [EV-GEMRB-OFFHAND]
2. A weapon style can change damage, to-hit, armour class, speed and critical range. No style
   affects ranged weapons. Two-weapon style is the only one that can affect fists.
   [EV-IESDP-STYLBONU]
3. To-hit effects exist for the main hand alone and for the off hand alone. They are distinct from
   the effect on base THAC0 and the effect on the final to-hit value. [EV-IESDP-OP54]
4. A bonus against a creature type helps every attack of its owner. It does not matter which hand
   holds the weapon that grants it. [EV-IESDP-OP178]
5. According to IESDP, two such bonuses against the same creature type do not add up. The oldest
   match counts, and equipped effects are considered first. A critical hit multiplies the damage
   bonus. [EV-IESDP-OP178] Stacking is disputed:
   [CON-006](../../research/contradictions/CON-006.md).
6. In GemRB, a two-handed weapon cannot be used while something is in the off hand, and it cannot be
   placed in the off hand. [EV-GJS-TWOHAND]

## Synthetic examples

Suppose a round holds a given number of attacks in total, and the off-hand weapon grants no extra
attack.

| Attacks in the round | Off hand, player report | Off hand, taking turns |
| --- | --- | --- |
| 2 | 1 | 1 |
| 3 | 1 | 1 or 2, depending on which hand starts |
| 4 | 1 | 2 |

[EV-FORUM-OFFHAND, EV-GEMRB-OFFHAND]

Two attacks cannot tell the two answers apart. Four can.

## Experiment scenarios

- [COMBAT-OFFHAND-001](../../scenarios/combat/COMBAT-OFFHAND-001.json): how often the off hand
  attacks. Not executed.

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-FORUM-OFFHAND | E1 | The off-hand weapon attacks once per round regardless of proficiency, unless the weapon itself grants an extra attack. |
| EV-GEMRB-OFFHAND | E2 | Outside third-edition rules, attacks alternate between main hand and off hand throughout the round. |
| EV-GJS-TWOHAND | E2 | A two-handed weapon cannot be used while the off hand is occupied, and cannot go into the off hand. |
| EV-IESDP-OP178 | E1 | Several to-hit or damage bonuses against the same creature type do not add up: the oldest match is used, with equipped effects first. The damage bonus is multiplied by critical hits. Both bonuses affect all of the attacker's attacks, not only those with the weapon that carries them. |
| EV-IESDP-OP54 | E1 | One effect changes base THAC0, another changes the final to-hit value, and two more act on the off hand or main hand only. |
| EV-IESDP-STYLBONU | E1 | Weapon styles modify damage, to-hit, AC, speed and critical range. Styles ignore ranged weapons, and all but two-weapon style ignore fists. |

## Unresolved questions

- How often does the off hand attack in BG2:EE?
- Which hand attacks first in a round?
- Does the off-hand attack come on top of the normal attacks per round, or is it one of them?
- Does holding two weapons change to-hit by itself, and by how much does two-weapon style alter it?
- If the off-hand weapon grants an extra attack, which hand makes it?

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
- **Decision tables**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
