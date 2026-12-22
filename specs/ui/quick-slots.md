# Quick slots

## Metadata

- Specification ID: SPEC-UI-QUICK-SLOTS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-BARDISABLED, EV-GJS-BARQUICK, EV-GJS-BARQUICKSHIELD, EV-GJS-BARSLOTS, EV-GJS-TARGETSELF

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers the buttons of the action bar, above all those for quick weapons.

## Functional rules

All rules here are known only from GemRB.

### The bar

1. The action bar has 12 buttons. The character's class decides how they are arranged at first. [EV-GJS-BARSLOTS]
2. If the character lacks the skill for a button, the button appears as unavailable. [EV-GJS-BARDISABLED]
3. In BG2 class levels decide which skills count. A character with an inactive class therefore still has the buttons of both classes. [EV-GJS-BARDISABLED]
4. A spell or item that affects only its user takes effect at once. The player is not asked for a target. [EV-GJS-TARGETSELF]

### Quick weapons

5. What a click on a quick weapon button does depends on the state of that weapon, as the decision table shows. [EV-GJS-BARQUICK]
6. Each quick weapon has its own off-hand slot, and the off-hand item changes with the weapon. If the weapon change fails, the off-hand item does not change. [EV-GJS-BARQUICKSHIELD]
7. The change fails if the weapon in hand is cursed. [EV-GJS-BARQUICKSHIELD]

## Decision tables

Clicks on a quick weapon button [EV-GJS-BARQUICK]:

| State before the click | Result |
| --- | --- |
| Weapon not in use | that weapon is taken in hand |
| Weapon in use, no target being chosen | choosing a target to attack begins |
| Weapon in use, target being chosen | choosing a target ends |

## Synthetic examples

The starting state is made up. Weapon 1 is in use and not cursed. The player clicks weapon 2 three times. The first click changes to weapon 2 and its off-hand item. The second starts choosing a target. The third cancels that. [EV-GJS-BARQUICK, EV-GJS-BARQUICKSHIELD]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-BARDISABLED | E2 | A button whose skill the character lacks is shown as unavailable. In BG2 this depends on class levels, so a character with an inactive class keeps the buttons of both classes. |
| EV-GJS-BARQUICK | E2 | Clicking a quick weapon button that is not in use changes to that weapon. Clicking the one in use starts choosing a target to attack. A third click cancels that. |
| EV-GJS-BARQUICKSHIELD | E2 | Each quick weapon is paired with an off-hand slot. Changing the weapon also changes the off-hand item, but only if the weapon change worked. A cursed weapon in hand prevents it. |
| EV-GJS-BARSLOTS | E2 | The action bar has 12 buttons. Their default layout depends on the character's class. |
| EV-GJS-TARGETSELF | E2 | Spells and items that only affect their user work at once, without a targeting mode. |

## Unresolved questions

- Which buttons does each class have at first, and can the player rearrange them?
- How many quick weapon, quick item and quick spell buttons can a character have?
- What does a quick spell button show when no copy of the spell is left?
- Does changing weapon take time or interrupt an attack?
- What happens on a click when the quick weapon slot is empty?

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
