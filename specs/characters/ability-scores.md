# Ability scores

## Metadata

- Specification ID: SPEC-CHARACTERS-ABILITY-SCORES
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-LEARN, EV-GJS-LOREID, EV-GJS-STR18, EV-GJS-STRHIT, EV-IESDP-ABILITY

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers what strength, dexterity, intelligence and lore do for a character: attack and damage changes, armour class, learning spells from scrolls and identifying items.

## Functional rules

Rule 1 comes from IESDP. Rules 2 to 8 are known only from GemRB and are not confirmed for BG2:EE.

1. Strength changes the to-hit value and damage of melee attacks. Dexterity changes the to-hit value of missile attacks and the character's armour class. [EV-IESDP-ABILITY]
2. In GemRB, a weapon receives the strength changes only if its data asks for them. In the Enhanced Editions, to-hit and damage are requested separately, so a weapon may use one without the other. [EV-GJS-STRHIT]
3. In GemRB, exceptional strength is an extra on top of the ordinary bonus for strength 18. With any other strength score it is ignored. [EV-GJS-STR18]
4. In GemRB, learning a spell from a scroll can fail. The character rolls d100 and succeeds if the roll is no higher than a chance set by intelligence. [EV-GJS-LEARN]
5. In GemRB, a specialist's roll goes up by 15 for a spell of the specialist's own school and down by 15 for a spell of any other school. Caveat: a higher roll is worse, so the specialist's own school is the harder one to learn. This is the opposite of what one would expect and may be a mistake in GemRB. It needs a test in BG2:EE. [EV-GJS-LEARN]
6. In GemRB, learning never fails on the easier difficulty settings. [EV-GJS-LEARN]
7. In GemRB, an item whose lore requirement is zero counts as identified for everyone. [EV-GJS-LOREID]
8. In GemRB, any other item is identified by a character who has enough lore. [EV-GJS-LOREID]

## Mathematical formulas

Percentage of successful learning rolls in GemRB, where `chance` is the value set by intelligence and the easier difficulty settings are not in use [EV-GJS-LEARN]:

- not a specialist: chance
- specialist, own school: max(0, chance - 15)
- specialist, other school: min(100, chance + 15)

## Decision tables

Damage totals reported for GemRB [EV-GJS-STR18]. The last column is worked out by subtracting the bonus for plain 18.

| Strength | Damage bonus | Difference from plain 18 |
| --- | --- | --- |
| 18 | +2 | 0 |
| 18/50 | +3 | +1 |
| 18/100 | +6 | +4 |
| 19 | +7 | +5 |
| 20 | +8 | +6 |

Which strength changes reach an attack in GemRB, for the Enhanced Editions [EV-GJS-STRHIT]:

| Weapon marked for to-hit | Weapon marked for damage | Strength affects |
| --- | --- | --- |
| Yes | Yes | Both |
| Yes | No | To-hit only |
| No | Yes | Damage only |
| No | No | Neither |

## Synthetic examples

- A character with strength 18/100 uses a weapon marked for damage only. The damage bonus is +6 and strength does not change the to-hit value. [EV-GJS-STR18, EV-GJS-STRHIT]
- A character with strength 19 also has a leftover exceptional value of 50. The damage bonus stays at +7. [EV-GJS-STR18]
- Intelligence gives a chance of 70, an invented figure. In GemRB a character who is not a specialist succeeds on rolls of 1 to 70, or 70%. A specialist succeeds on 1 to 55 for the own school, or 55%, and on 1 to 85 for another school, or 85%. The caveat in rule 5 applies. [EV-GJS-LEARN]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-LEARN | E2 | Learning a spell from a scroll can fail. A d100 roll must not exceed a chance set by intelligence. In GemRB, specialists add 15 to the roll for their own school and subtract 15 for others. On the easier difficulty settings learning always succeeds. |
| EV-GJS-LOREID | E2 | An item with a lore requirement of zero is always identified. Otherwise a character with enough lore identifies it. |
| EV-GJS-STR18 | E2 | Exceptional strength adds to the ordinary strength 18 bonus and has no meaning for other scores. Reported damage totals are +2 at 18, +3 at 18/50, +6 at 18/100, +7 at 19 and +8 at 20. |
| EV-GJS-STRHIT | E2 | Strength affects to-hit and damage only for weapons marked to use it. In the Enhanced Editions the two can be marked separately. |
| EV-IESDP-ABILITY | E1 | Strength changes melee to-hit and damage; dexterity changes missile to-hit and AC. |

## Unresolved questions

- What are the bonuses for the scores not listed above, and what are the to-hit bonuses for strength?
- In BG2:EE, is a specialist's own school easier or harder to learn than other schools, and by how much?
- What is the success chance for each intelligence score, and which difficulty settings remove the risk?
- Is a failed scroll used up?
- Does lore equal to the requirement count as enough?
- Which weapon types are marked for strength in BG2:EE data?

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
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
