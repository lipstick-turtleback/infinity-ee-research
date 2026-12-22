# Armour class

## Metadata

- Specification ID: SPEC-COMBAT-ARMOR-CLASS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-FORUM-INVIS, EV-GEMRB-DEFENSE, EV-GJS-ACBYPASS, EV-GJS-ACSTYLE, EV-GJS-ACUNSEEN, EV-IESDP-ABILITY, EV-IESDP-ITMEXT, EV-IESDP-OP0, EV-IESDP-OP20, EV-IESDP-STYLBONU

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes what makes up a creature's armour class (AC), and which attacks ignore part of it.

## Terminology

- **Descending AC**: a lower number protects better, so a higher value is worse for the defender. [EV-GEMRB-DEFENSE]
- **Overall AC**: the part that counts against every attack.
- **Type modifier**: a part that counts against only one of the four physical damage types. [EV-IESDP-OP0]

## Functional rules

### Building the value

1. An AC modifier applies either to overall AC or to one of four physical damage types. [EV-IESDP-OP0]
2. A single modifier cannot be larger than 20 in either direction. [EV-IESDP-OP0]
3. An effect can instead set base AC. It does so only when the new base is better than the current one. [EV-IESDP-OP0]
4. Dexterity changes AC. [EV-IESDP-ABILITY]
5. Weapon styles can change AC. They do nothing for ranged weapons. With fists, only two-weapon style counts. [EV-IESDP-STYLBONU]
6. In GemRB, the defence used against an attack is overall AC, the modifier for the incoming damage type and the style's AC taken together. [EV-GEMRB-DEFENSE]
7. A weapon ability defines its damage type. When it has a mixed type, the target's resistance decides which type is used. [EV-IESDP-ITMEXT]

### Style bonuses in GemRB

8. In GemRB, single-weapon style improves AC against all attacks by 1 or 2. The off hand must be empty. [EV-GJS-ACSTYLE]
9. In GemRB, sword-and-shield style improves AC by 2 or 4, against missiles only. [EV-GJS-ACSTYLE]

### Attacks that ignore part of AC

10. Dexterity gives no AC against an unseen, non-ranged attacker whose backstab multiplier is at least 2. [EV-IESDP-OP20] GemRB does the same for unseen melee attackers with a multiplier above 1. [EV-GJS-ACUNSEEN]
11. In GemRB, some attacks bypass part of AC. Under second-edition rules it drops the magical deflection part and keeps armour and shield. Caveat: this looks inverted compared with the purpose of such attacks. [EV-GJS-ACBYPASS]
12. AC does not matter for helpless or time-stopped targets, which are always hit according to IESDP. Whether such an attack can still miss is open: see [CON-014](../../research/contradictions/CON-014.md). [EV-IESDP-ITMEXT]

### Invisible defenders

13. The facts disagree about whether invisibility protects the defender: see [CON-010](../../research/contradictions/CON-010.md).
    - In GemRB, an invisible defender's AC value changes by +4. With descending AC that makes the defender easier to hit, so the direction looks wrong. [EV-GEMRB-DEFENSE]
    - A player with heavy bad luck saw a strong enemy miss far more often once the player became improved-invisible. This suggests protection, but it is one anecdote and luck confuses it. [EV-FORUM-INVIS]
    - IESDP lists +4 to melee attacks for normal invisibility, and +4 to saves for improved invisibility in the Enhanced Editions. It states no AC change. [EV-IESDP-OP20]

## Synthetic examples

These use descending AC.

| Situation | Working | Result |
| --- | --- | --- |
| Base AC 6, an effect sets base 4 | 4 is better than 6 | Base becomes 4 [EV-IESDP-OP0] |
| Base AC 3, an effect sets base 4 | 4 is worse than 3 | Base stays 3 [EV-IESDP-OP0] |
| Overall AC 4, type modifier improves by 2, style improves by 1 | 4 - 2 - 1 | Defence 1 in GemRB [EV-GEMRB-DEFENSE] |
| Defence 1, defender invisible | 1 + 4 | Value 5 in GemRB, disputed [EV-GEMRB-DEFENSE] |

## Experiment scenarios

[COMBAT-INVIS-001](../../scenarios/combat/COMBAT-INVIS-001.json) tests how invisibility
changes attacks. It has not been executed.

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-FORUM-INVIS | E1 | A player under heavy bad luck reported that becoming improved-invisible made a strong enemy miss far more often, consistent with invisibility improving the defender's position. |
| EV-GEMRB-DEFENSE | E2 | Defence combines overall AC with the modifier for the incoming damage type and weapon-style AC. An invisible defender's AC value is changed by +4. |
| EV-GJS-ACBYPASS | E2 | Some attacks ignore part of armor class. In second-edition rules GemRB ignores the magical deflection part and keeps armor and shield. |
| EV-GJS-ACSTYLE | E2 | Single-weapon style improves armor class against everything by 1 or 2. Sword-and-shield style improves it only against missiles, by 2 or 4. Single-weapon style needs an empty off hand. |
| EV-GJS-ACUNSEEN | E2 | A target loses its dexterity bonus to armor class against an unseen melee attacker whose backstab multiplier is above 1. |
| EV-IESDP-ABILITY | E1 | Strength changes melee to-hit and damage; dexterity changes missile to-hit and AC. |
| EV-IESDP-ITMEXT | E1 | Weapon abilities define to-hit bonus, dice, damage bonus, speed and damage type. Mixed damage types choose a type by the target's resistance. Helpless and time-stopped targets are always hit. |
| EV-IESDP-OP0 | E1 | AC modifiers can target overall AC or one of four physical damage types. A separate mode sets base AC, but only if that improves it. Single modifiers are limited to 20 in either direction. |
| EV-IESDP-OP20 | E1 | Normal invisibility gives +4 to melee attacks. An unseen non-ranged attacker with a backstab multiplier of at least 2 ignores the target's dexterity AC. Improved invisibility gives +4 to saves in the Enhanced Editions. |
| EV-IESDP-STYLBONU | E1 | Weapon styles modify damage, to-hit, AC, speed and critical range. Styles ignore ranged weapons, and all but two-weapon style ignore fists. |

## Unresolved questions

- Does invisibility make a defender harder to hit, easier to hit, or neither?
- Which parts of AC should a bypassing attack ignore in BG2:EE?
- Does the limit of 20 apply only to each modifier, or also to the total?
- What selects the smaller or larger style bonus, and how much AC does each dexterity score give?
- Can an attack on a helpless target ever miss?
- For a mixed damage type, does the target's lower or higher resistance win?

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
