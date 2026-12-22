# Equipment screen

## Metadata

- Specification ID: SPEC-UI-EQUIPMENT-SCREEN
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-BARQUICKSHIELD, EV-GJS-DRAGCURSED, EV-GJS-NAMESHORT, EV-IESDP-OP111

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers limits on changing equipped items: weapon and off-hand pairs, cursed weapons and created weapons.

## Functional rules

### Rules known only from GemRB

1. The inventory screen shows a character's short name, as do the record, spellbook and shop screens. The information page and the portrait hint show the long one. [EV-GJS-NAMESHORT]
2. Every quick weapon has an off-hand slot that belongs to it. When the weapon is changed, the off-hand item changes as well. [EV-GJS-BARQUICKSHIELD]
3. If the weapon change fails, the off-hand item stays as it was. A cursed weapon in hand makes the change fail. [EV-GJS-BARQUICKSHIELD]
4. A cursed weapon in hand cannot be taken off. [EV-GJS-DRAGCURSED]
5. Moving an item from one place in the backpack to another involves no check for weight or for a curse. [EV-GJS-DRAGCURSED]

### Rule from IESDP

6. A magical weapon created by an effect is held in a slot of its own. While it is there, its special abilities cannot be used. [EV-IESDP-OP111]

## Synthetic examples

The items are made up. Quick weapon 1 is a sword paired with a shield. Quick weapon 2 is an axe paired with a dagger. Changing from 1 to 2 puts the axe and dagger in use. If the sword is cursed and in hand, the sword and shield both stay. [EV-GJS-BARQUICKSHIELD]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-BARQUICKSHIELD | E2 | Each quick weapon is paired with an off-hand slot. Changing the weapon also changes the off-hand item, but only if the weapon change worked. A cursed weapon in hand prevents it. |
| EV-GJS-DRAGCURSED | E2 | Items can be moved within the backpack without checks for weight or curse. A cursed weapon in hand cannot be taken off. |
| EV-GJS-NAMESHORT | E2 | The record, inventory, spellbook and shop screens show a character's short name. The information page and the portrait hint show the long name. |
| EV-IESDP-OP111 | E1 | A created magical weapon goes into a slot of its own. Its special abilities cannot be used from there. |

## Unresolved questions

- Do cursed items other than weapons also refuse to come off?
- What happens to the off-hand item when the new weapon needs both hands?
- Can the player change weapons while a created magical weapon is held?
- Which checks apply when an item goes from the backpack to an equipment slot?
- Can armour be changed during combat?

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
- **Decision tables**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
