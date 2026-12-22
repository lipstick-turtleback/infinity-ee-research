# Visual effects

## Metadata

- Specification ID: SPEC-RENDERING-VISUAL-EFFECTS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-DRAWPARTS, EV-GJS-GREYTIME, EV-IESDP-OP291, EV-IESDP-OP50, EV-IESDP-OP63, EV-IESDP-OP65

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers changes to how creatures and the view are coloured, and pictures added to a creature by spells. Sources disagree about who must be selected for infravision.

## Functional rules

### Rules from IESDP

1. While a creature with infravision is selected, visible warm-blooded creatures in dark parts of the area have a red tint. The area's light picture decides what is dark. [EV-IESDP-OP63]
   - Who must be selected is disputed. See [CON-018](../../research/contradictions/CON-018.md).
2. Blur shows shifted copies of a creature. Their distance from each other depends on how fast the creature moves. [EV-IESDP-OP65]
3. An effect can make a creature glow briefly in a chosen colour. One setting, the speed of the glow, also decides how long it lasts. [EV-IESDP-OP50]
4. The pictures shown for spell protections can be switched off for a creature. [EV-IESDP-OP291]

### Rules known only from GemRB

5. During Time Stop everything is grey, except the caster and creatures immune to Time Stop. [EV-GJS-GREYTIME]
6. Dream areas are shown in brown tones. [EV-GJS-GREYTIME]
7. Effects may be placed under or over a creature. Copies of the creature may be behind or in front of it. See the table. [EV-GJS-DRAWPARTS]

## Decision tables

Order in which one creature is drawn [EV-GJS-DRAWPARTS]:

| Position | Part |
| --- | --- |
| Bottom | Effects placed under the creature |
| 2 | Ground circle |
| 3 | Mirror images and blur copies behind it |
| 4 | Shadow |
| 5 | Body and gear |
| 6 | Copies in front |
| Top | Effects placed over the creature |

Colour during Time Stop [EV-GJS-GREYTIME]:

| Thing | Shown |
| --- | --- |
| Caster | Normal colours |
| Creature immune to Time Stop | Normal colours |
| Any other creature, and the surroundings | Grey |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-DRAWPARTS | E2 | One creature is drawn from bottom to top as: effects placed under it, its ground circle, mirror images and blur copies behind it, its shadow, its body and gear, copies in front, and effects placed over it. |
| EV-GJS-GREYTIME | E2 | During Time Stop everything turns grey except the caster and creatures immune to it. Dream areas are shown in brown tones. |
| EV-IESDP-OP291 | E1 | The pictures shown for spell protections can be switched off for a creature. |
| EV-IESDP-OP50 | E1 | An effect can make a creature glow for a short time in a chosen colour. The speed of the glow also sets how long it lasts. |
| EV-IESDP-OP63 | E1 | While a creature with infravision is selected, visible warm-blooded creatures in dark parts of the area are shown with a red tint. Darkness is read from the area's light picture. |
| EV-IESDP-OP65 | E1 | Blur shows shifted copies of a creature. The distance between them depends on how fast it moves. |

## Unresolved questions

- Who must be selected for infravision to show? See CON-018.
- Does a faster glow last a shorter or a longer time, and by how much?
- How many blur copies are shown, and how far apart are they at a given speed?
- What decides whether a copy is behind or in front of the creature?
- Which tint is shown when several apply, such as a glow during Time Stop?
- Does switching off protection pictures affect ones already showing?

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
