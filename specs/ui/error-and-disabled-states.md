# Error and disabled states

## Metadata

- Specification ID: SPEC-UI-ERROR-AND-DISABLED-STATES
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-BARDISABLED, EV-GJS-CURSORGREY, EV-GJS-SAVEREFUSE, EV-GJS-TARGETGREY, EV-IESDP-OP144, EV-IESDP-OP279

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how the interface shows that something is not possible: grey pointers, unavailable buttons and refused saving.

## Functional rules

### Pointer, known only from GemRB

1. A grey pointer means that the action cannot be done here. [EV-GJS-CURSORGREY]
2. Talking to a creature that is stunned, petrified or dead gives a grey pointer. Talking to one that is asleep does not. [EV-GJS-CURSORGREY]
3. While a spell target is being chosen, ground that cannot be walked on gives a grey pointer. If the spell needs a creature, so does empty ground. [EV-GJS-TARGETGREY]

### Action bar buttons

4. In GemRB, a button for a skill that the character does not have appears as unavailable. [EV-GJS-BARDISABLED]
5. In GemRB's account of BG2, class levels decide this. A character with an inactive class therefore has the buttons of both classes. [EV-GJS-BARDISABLED]
6. According to IESDP, an effect can disable a single button. Examples are stealth, thieving, spells, turn undead, talk, items and innate abilities. [EV-IESDP-OP144]
7. According to IESDP, the Enhanced Editions add bard song and the inventory to what such an effect can disable. [EV-IESDP-OP144]
8. According to IESDP, one button can be disabled for several separate reasons. Removing the matching effect makes the button work again. [EV-IESDP-OP279]

### Saving, known only from GemRB

9. Saving is refused while any of these is true [EV-GJS-SAVEREFUSE]:
   - a cutscene, a conversation or combat is going on, or a shop is open;
   - an area spell is active, or an enemy is in sight;
   - the area is marked against saving;
   - a party member is in another area, or is confused or otherwise out of control.

## Decision tables

Pointer while choosing a spell target [EV-GJS-TARGETGREY]:

| Place | Spell needs a creature | Spell does not need one |
| --- | --- | --- |
| Empty ground, can be walked on | grey | not grey for this reason |
| Empty ground, cannot be walked on | grey | grey |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-BARDISABLED | E2 | A button whose skill the character lacks is shown as unavailable. In BG2 this depends on class levels, so a character with an inactive class keeps the buttons of both classes. |
| EV-GJS-CURSORGREY | E2 | A pointer drawn in grey means the action is not possible here. Talking to a stunned, petrified or dead creature is grey. Talking to a sleeping one is not. |
| EV-GJS-SAVEREFUSE | E2 | Saving is refused in a cutscene, in a shop, in a conversation, in combat, while an area spell is active, in areas marked against saving, when a party member is confused or otherwise out of control or in another area, and when an enemy is in sight. |
| EV-GJS-TARGETGREY | E2 | While choosing a spell target, the pointer is grey over ground that cannot be walked on. For a spell that needs a creature it is also grey over empty ground. |
| EV-IESDP-OP144 | E1 | Effects can disable single action bar buttons, such as stealth, thieving, spells, turn undead, talk, items or innate abilities. In the Enhanced Editions they can also disable bard song and the inventory. |
| EV-IESDP-OP279 | E1 | A disabled button works again when the matching effect is removed. Several separate reasons can disable the same button. |

## Unresolved questions

- If two reasons disable a button and only one is removed, does the button stay disabled? The facts do not say so outright. [EV-IESDP-OP279]
- Is a disabled button drawn differently from one whose skill is lacking?
- What happens when the player clicks while the pointer is grey?
- Does pressing an unavailable button give a message or a sound?
- How far away can an enemy be and still prevent saving?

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
- **Synthetic examples**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
