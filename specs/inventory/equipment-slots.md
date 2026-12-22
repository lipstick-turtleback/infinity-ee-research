# Equipment slots

## Metadata

- Specification ID: SPEC-INVENTORY-EQUIPMENT-SLOTS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRBDOC-SLOTTYPE, EV-GJS-AMMO, EV-GJS-EQUIPEFFECTS, EV-GJS-EQUIPLEVEL, EV-GJS-EQUIPREMOVE, EV-GJS-EQUIPTWICE, EV-GJS-MAGICWEAPON, EV-GJS-TWOHAND, EV-IESDP-ITMEXT

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification describes what a slot accepts, how weapons share the hands, and when the effects of worn items start and stop.

## Functional rules

### Slots

1. In GemRB, each slot has a set of item types that it accepts. It also defines whether an item in it is active and whether that item can be stolen. [EV-GEMRBDOC-SLOTTYPE]

### Weapons and ammunition

2. IESDP records that a weapon's ability supplies its to-hit bonus, damage dice, damage bonus, speed and damage type. Where the damage type is mixed, the target's resistance decides which type is used. It also says that helpless and time-stopped targets are always hit. Whether an attack on a helpless target can still miss is disputed, see [CON-014](../../research/contradictions/CON-014.md). [EV-IESDP-ITMEXT]
3. In GemRB, a two-handed weapon can be used only when the off hand is empty, and the off hand never accepts one. [EV-GJS-TWOHAND]
4. In GemRB, a weapon made by a spell stands in for the wielded weapon until the spell weapon is gone. [EV-GJS-MAGICWEAPON]
5. In GemRB, a launcher draws on ammunition of the matching type in the quiver. [EV-GJS-AMMO]

### Effects of worn items

These rules are known only from GemRB.

6. An item's worn effects start when it is equipped and stop when it is taken off. [EV-GJS-EQUIPEFFECTS]
7. Two copies of one item, both worn, each contribute their effects. [EV-GJS-EQUIPTWICE]
8. Taking off an item stops only the effects belonging to its slot. A second copy elsewhere keeps working. [EV-GJS-EQUIPREMOVE, EV-GJS-EQUIPTWICE]
9. Wherever an effect depends on level, a worn item counts as level 10. [EV-GJS-EQUIPLEVEL]

## Decision tables

Hand combinations in GemRB: [EV-GJS-TWOHAND]

| Main hand | Off hand | Main weapon usable |
| --- | --- | --- |
| Two-handed weapon | empty | yes |
| Two-handed weapon | occupied | no |
| any | two-handed weapon | arrangement not possible |

## Synthetic examples

A character wears two copies of a ring that each add 1 to a value. The total gain is 2. After one ring is removed the gain is 1. This assumes that the effect itself adds up. [EV-GJS-EQUIPTWICE, EV-GJS-EQUIPREMOVE]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRBDOC-SLOTTYPE | E2 | Each equipment slot accepts a set of item types and defines whether items in it are active and whether they can be stolen. |
| EV-GJS-AMMO | E2 | A launcher uses ammunition from the quiver that matches its type. |
| EV-GJS-EQUIPEFFECTS | E2 | Effects of worn items begin when the item is equipped and end when it is removed. |
| EV-GJS-EQUIPLEVEL | E2 | Effects of worn items count as cast at level 10 where a level matters. |
| EV-GJS-EQUIPREMOVE | E2 | Taking off an item ends only the effects that came from that item's slot. |
| EV-GJS-EQUIPTWICE | E2 | Two worn copies of the same item both apply their effects. |
| EV-GJS-MAGICWEAPON | E2 | A weapon created by a spell takes the place of the wielded weapon while it lasts. |
| EV-GJS-TWOHAND | E2 | A two-handed weapon cannot be used while the off hand is occupied, and cannot go into the off hand. |
| EV-IESDP-ITMEXT | E1 | Weapon abilities define to-hit bonus, dice, damage bonus, speed and damage type. Mixed damage types choose a type by the target's resistance. Helpless and time-stopped targets are always hit. |

## Unresolved questions

- Can an attack on a helpless target miss in BG2:EE? See CON-014.
- Which item types does each slot accept, and which slots are active or open to theft?
- Which damage type wins when a target resists both types of a mixed weapon equally?
- Does placing an item in the off hand get refused while a two-handed weapon is held, or does it only make the weapon unusable?
- Do the effects of the wielded weapon continue while a spell weapon replaces it?
- Which stack is used when several in the quiver match the launcher, and what happens when none does?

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
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
