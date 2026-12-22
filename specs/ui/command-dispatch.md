# Command dispatch

## Metadata

- Specification ID: SPEC-UI-COMMAND-DISPATCH
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-CLICKACTOR, EV-GJS-CLICKDOOR, EV-GJS-CLICKEXIT, EV-GJS-CLICKGROUND, EV-GJS-CLICKRANGE

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers which order a left click in the world gives, and which of the selected characters receive it.

## Functional rules

All rules here are known only from GemRB.

1. The target of a left click decides both the order and who carries it out, as shown in the decision table. [EV-GJS-CLICKACTOR, EV-GJS-CLICKEXIT, EV-GJS-CLICKGROUND, EV-GJS-CLICKDOOR]
2. If Shift is held while clicking the ground, the point is added to the route. [EV-GJS-CLICKGROUND]
3. An order to use a locked door or container is still given. The character goes there and is refused only on arrival. [EV-GJS-CLICKDOOR]
4. Distance is never a reason to refuse a click on a creature. The character walks closer first. [EV-GJS-CLICKRANGE]

## Decision tables

| Target | Who acts | Order |
| --- | --- | --- |
| Hostile creature | every selected character | attack it [EV-GJS-CLICKACTOR] |
| Creature that can talk | one character, the speaker | talk to it [EV-GJS-CLICKACTOR] |
| Door or container | the main selected character | use it [EV-GJS-CLICKDOOR] |
| Exit | every selected character | go to it [EV-GJS-CLICKEXIT] |
| Ground | every selected character | go there in formation [EV-GJS-CLICKGROUND] |

## Synthetic examples

The situation is made up. Three characters are selected. A click on a hostile creature sends all three to attack. A click on a locked chest sends only the main one, who learns that it is locked on reaching it. [EV-GJS-CLICKACTOR, EV-GJS-CLICKDOOR]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-CLICKACTOR | E2 | A left click on a hostile creature orders every selected character to attack it. A click on a creature that can talk sends only one character, the speaker. |
| EV-GJS-CLICKDOOR | E2 | A left click on a door or container sends the main selected character to use it. The order is given even if the door is locked. The refusal comes when the character arrives. |
| EV-GJS-CLICKEXIT | E2 | A left click on an exit sends every selected character there. |
| EV-GJS-CLICKGROUND | E2 | A left click on the ground sends the selected characters there in formation. With Shift held the point is added to the route. |
| EV-GJS-CLICKRANGE | E2 | Clicking on a distant creature is never refused for distance. The character walks closer first. |

## Unresolved questions

- How are the speaker and the main selected character chosen, and are they always the same person?
- What does a click do on a creature that is neither hostile nor able to talk?
- What does a click do on a creature that is both hostile and able to talk: attack it or talk to it? [EV-GJS-CLICKACTOR]
- Does a new order replace the current one at once, or wait for it to finish?
- Can orders other than walking be added to a route with Shift?
- What happens if the target cannot be reached, or moves away?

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
