# Cursor state

## Metadata

- Specification ID: SPEC-UI-CURSOR-STATE
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-CURSORBLOCKED, EV-GJS-CURSORGREY, EV-GJS-CURSORHELD, EV-GJS-CURSORHIDDEN, EV-GJS-CURSORKIND

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers what the pointer tells the player about the thing beneath it.

## Functional rules

All rules here are known only from GemRB.

1. The pointer announces the result of a click, as listed in the decision table. [EV-GJS-CURSORKIND]
2. An unseen enemy is not revealed. The pointer over its place is the walking pointer. [EV-GJS-CURSORHIDDEN]
3. The blocked pointer appears over places that cannot be seen or cannot be reached. [EV-GJS-CURSORBLOCKED]
4. The blocked pointer also appears over an exit while no party member is selected. [EV-GJS-CURSORBLOCKED]
5. A grey pointer means that the action is not possible here. [EV-GJS-CURSORGREY]
6. The pointer changes to its pressed picture for as long as a mouse button is held. [EV-GJS-CURSORHELD]
7. An item that is being dragged takes the place of the pointer. [EV-GJS-CURSORHELD]

## Decision tables

| Beneath the pointer | Pointer |
| --- | --- |
| Hostile creature | attack [EV-GJS-CURSORKIND] |
| Neutral creature | talk [EV-GJS-CURSORKIND] |
| Party member or creature on its side | plain arrow [EV-GJS-CURSORKIND] |
| Door or container | interaction [EV-GJS-CURSORKIND] |
| Exit, with a party member selected | interaction [EV-GJS-CURSORKIND] |
| Exit, with no party member selected | blocked [EV-GJS-CURSORBLOCKED] |
| Place of an unseen enemy | walking [EV-GJS-CURSORHIDDEN] |

State of a creature the player wants to talk to [EV-GJS-CURSORGREY]:

| State | Pointer is grey |
| --- | --- |
| Stunned | yes |
| Petrified | yes |
| Dead | yes |
| Asleep | no |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-CURSORBLOCKED | E2 | A blocked pointer is shown over places that cannot be seen or reached. It is also shown over an exit when no party member is selected. |
| EV-GJS-CURSORGREY | E2 | A pointer drawn in grey means the action is not possible here. Talking to a stunned, petrified or dead creature is grey. Talking to a sleeping one is not. |
| EV-GJS-CURSORHELD | E2 | While a mouse button is held the pointer shows its pressed picture. An item being dragged replaces the pointer. |
| EV-GJS-CURSORHIDDEN | E2 | The pointer does not give away an unseen enemy. Over the place where one stands it shows the walking pointer. |
| EV-GJS-CURSORKIND | E2 | The pointer shows what a click will do: attack over a hostile creature, talk over a neutral one, the plain arrow over party members and creatures on their side, and an interaction pointer over doors, containers and exits. |

## Unresolved questions

- Which pointer appears over an unseen enemy whose place is itself out of sight? The rules for unseen enemies and for unseen places give different answers. [EV-GJS-CURSORHIDDEN, EV-GJS-CURSORBLOCKED]
- What decides between a blocked pointer and a grey one?
- Do exits, doors and containers have different interaction pointers?
- Which pointer appears over a secret door or a trap, before and after it is found?
- Which other states of a creature make the pointer grey?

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
