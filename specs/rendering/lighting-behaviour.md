# Lighting behaviour

## Metadata

- Specification ID: SPEC-RENDERING-LIGHTING-BEHAVIOUR
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-LIGHTGROUND, EV-GJS-LIGHTLEVEL, EV-GJS-LIGHTMAP, EV-GJS-LIGHTNIGHT, EV-GJS-LIGHTNIGHTART, EV-IESDP-OP63

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how the light of an area colours creatures and scenery, how night changes the view, and how brightness is measured. Sources disagree about who must be selected for infravision.

## Terminology

- **Light picture**: a picture stored with an area that gives a light colour for each cell.
- **Brightness**: a number from 0 (black) to 100 (white).

## Functional rules

### Rules known only from GemRB

1. Each area has a light picture. A creature is tinted with the colour of the one cell at its position. Neighbouring cells are not blended in. [EV-GJS-LIGHTMAP]
2. The light picture does not tint the ground, because light is already painted into the ground pictures. [EV-GJS-LIGHTGROUND]
3. The light picture tints a scenery animation only if the animation is marked for it. [EV-GJS-LIGHTGROUND]
4. An outdoor area with a day cycle gets a tint over the whole view: reddish at dusk and dawn, bluish at night. [EV-GJS-LIGHTNIGHT]
5. Some areas have their own night ground pictures and night light picture. The common night tint is not used there. [EV-GJS-LIGHTNIGHTART]
6. Dream areas have a light brown tint. [EV-GJS-LIGHTNIGHT]
7. Green counts most towards brightness, then blue, then red. The night tint lowers brightness. [EV-GJS-LIGHTLEVEL]
8. Hiding is the only rule known to use brightness. Its reference value is 43. [EV-GJS-LIGHTLEVEL]

### Infravision

9. According to IESDP, while a creature with infravision is selected, visible warm-blooded creatures in dark parts of the area have a red tint. Darkness is read from the area's light picture. [EV-IESDP-OP63]
   - Who must be selected is disputed. See [CON-018](../../research/contradictions/CON-018.md).

## Boundary conditions

- Since only one cell is read, a creature's tint can change abruptly when it crosses into another cell. [EV-GJS-LIGHTMAP]

## Decision tables

What tints each thing in GemRB:

| Thing | Light picture | Common night tint, ordinary outdoor area | Common night tint, area with night pictures |
| --- | --- | --- | --- |
| Creature | Yes [EV-GJS-LIGHTMAP] | Yes [EV-GJS-LIGHTNIGHT] | No [EV-GJS-LIGHTNIGHTART] |
| Ground | No [EV-GJS-LIGHTGROUND] | Yes [EV-GJS-LIGHTNIGHT] | No [EV-GJS-LIGHTNIGHTART] |
| Marked scenery animation | Yes [EV-GJS-LIGHTGROUND] | Yes [EV-GJS-LIGHTNIGHT] | No [EV-GJS-LIGHTNIGHTART] |
| Unmarked scenery animation | No [EV-GJS-LIGHTGROUND] | Yes [EV-GJS-LIGHTNIGHT] | No [EV-GJS-LIGHTNIGHTART] |

## Experiment scenarios

- [RENDERING-INFRA-001](../../scenarios/rendering/RENDERING-INFRA-001.json) asks who must be selected for infravision to show. It has not been executed. It separates three answers: one selected character with infravision is enough; every selected character must have it; or one party member with it is enough, selected or not.

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-LIGHTGROUND | E2 | The ground is not tinted by the light picture, since its light is already painted in. Scenery animations are tinted by it only when they are marked for that. |
| EV-GJS-LIGHTLEVEL | E2 | Brightness at a point runs from 0 for black to 100 for white. Green counts most, then blue, then red. The night tint lowers it. Hiding is the only rule known to use it, with 43 as its reference value. |
| EV-GJS-LIGHTMAP | E2 | Each area has a light picture. A creature takes the colour found at its position and is tinted with it. The colour is read from one cell and is not blended with neighbouring cells. |
| EV-GJS-LIGHTNIGHT | E2 | Outdoor areas with a day cycle get a tint over the whole view: reddish at dusk and dawn, bluish at night. Dream areas have a light brown tint. |
| EV-GJS-LIGHTNIGHTART | E2 | Some areas have a separate set of ground pictures and a separate light picture for the night. The common night tint is not used there. |
| EV-IESDP-OP63 | E1 | While a creature with infravision is selected, visible warm-blooded creatures in dark parts of the area are shown with a red tint. Darkness is read from the area's light picture. |

## Unresolved questions

- Who must be selected for infravision to show? See CON-018.
- How dark must a place be for infravision to show there, and does the night tint count?
- How much exactly do green, blue and red each count towards brightness?
- How does hiding use the value 43?
- At what times do the dusk, night and dawn tints start and end, and do they fade in?
- How large is one cell of the light picture?

## Omitted sections

- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
- **State transitions**: the facts collected so far do not cover it.
- **Mathematical formulas**: the facts collected so far do not cover it.
- **Evaluation order**: the facts collected so far do not cover it.
- **Timing behaviour**: the facts collected so far do not cover it.
- **Special cases**: the facts collected so far do not cover it.
- **Known quirks**: the facts collected so far do not cover it.
- **Synthetic examples**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
