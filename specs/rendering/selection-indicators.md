# Selection indicators

## Metadata

- Specification ID: SPEC-RENDERING-SELECTION-INDICATORS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-CIRCLECOLOUR, EV-GJS-CIRCLEHIDE, EV-GJS-CIRCLESIZE, EV-IESDP-OP342

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers the circle on the ground under a creature: its size, its colour and when it is left out.

## Terminology

- **Creature size**: a whole number that sets the size of the ground circle.
- **Occupied space**: the space a creature takes up for the rules, for example for reach.

## Functional rules

### Rules known only from GemRB

1. The ground circle is an ellipse, wider than it is high. Its radii depend on creature size. [EV-GJS-CIRCLESIZE]
2. A creature of size 0 has no circle. [EV-GJS-CIRCLESIZE]
3. The colour of the circle shows how the creature relates to the player, or its present condition. See the colour table. [EV-GJS-CIRCLECOLOUR]
   - If several colours apply, magenta wins, then yellow, then white. Allegiance decides only when none of these applies. [EV-GJS-CIRCLECOLOUR]
4. Dead creatures, unseen enemies and creatures marked to have no circle do not get one. [EV-GJS-CIRCLEHIDE]
5. During a cutscene only the speaker has a circle. [EV-GJS-CIRCLEHIDE]

### Occupied space

6. According to IESDP, an effect can change a creature's occupied space without changing its circle. The circle is then no guide to reach. [EV-IESDP-OP342]
7. If that effect sets the occupied space to zero, the creature has unlimited reach, and others have unlimited reach against it. [EV-IESDP-OP342]

## Mathematical formulas

Radii in pixels [EV-GJS-CIRCLESIZE]:

- size 1: horizontal radius = 12, vertical radius = 9
- size 2 or more: horizontal radius = 16 × (size - 1), vertical radius = 12 × (size - 1)

## Decision tables

Circle radii for the first sizes, from the formulas [EV-GJS-CIRCLESIZE]:

| Size | Horizontal radius | Vertical radius |
| --- | --- | --- |
| 0 | no circle | no circle |
| 1 | 12 | 9 |
| 2 | 16 | 12 |
| 3 | 32 | 24 |
| 4 | 48 | 36 |
| 5 | 64 | 48 |

Circle colours. The first row that applies decides [EV-GJS-CIRCLECOLOUR]:

| Priority | Creature | Colour |
| --- | --- | --- |
| 1 | Cannot be selected | Magenta |
| 2 | Panicked | Yellow |
| 3 | Being talked to | White |
| 4, by allegiance | Party member, ally or charmed creature | Green |
| 4, by allegiance | Enemy | Red |
| 4, by allegiance | Any other | Cyan |

## Synthetic examples

These situations are made up.

- A panicked enemy has a yellow circle, not a red one. [EV-GJS-CIRCLECOLOUR]
- A party member being talked to has a white circle. If the same party member also panics, it turns yellow. [EV-GJS-CIRCLECOLOUR]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-CIRCLECOLOUR | E2 | Circle colours are green for the party, allies and charmed creatures, red for enemies, yellow for panicked creatures, white for the creature being talked to, magenta for a creature that cannot be selected, and cyan for the rest. If several apply, magenta wins, then yellow, then white, and only then the allegiance. |
| EV-GJS-CIRCLEHIDE | E2 | No circle is drawn for dead creatures, unseen enemies or creatures marked to have none. During a cutscene only the speaker has one. |
| EV-GJS-CIRCLESIZE | E2 | The ground circle is an ellipse, wider than it is high. For creature size 1 the radii are 12 by 9 pixels. For larger sizes they are 16 by 12 multiplied by the size minus one, so size 3 has 32 by 24. Size 0 has no circle. |
| EV-IESDP-OP342 | E1 | An effect can change the space a creature takes up for the rules without changing the size of its circle. Setting it to zero gives the creature unlimited reach, and others unlimited reach against it. |

## Unresolved questions

- How does the circle of a selected creature differ from that of an unselected one?
- When is the circle of an unselected creature shown at all?
- Does zoom scale the radii?
- Do BG2:EE circles have the same sizes and colours?

## Omitted sections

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
