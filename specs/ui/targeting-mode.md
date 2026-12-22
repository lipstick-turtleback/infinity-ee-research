# Targeting mode

## Metadata

- Specification ID: SPEC-UI-TARGETING-MODE
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-CURSORKIND, EV-GJS-TARGETCANCEL, EV-GJS-TARGETGREY, EV-GJS-TARGETMODES, EV-GJS-TARGETSELF

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers choosing a target after picking an action on the action bar.

## Functional rules

All rules here are known only from GemRB.

1. With no targeting mode active, a click does what the pointer shows, which depends on the thing beneath it. [EV-GJS-CURSORKIND]
2. Picking talk, attack, cast, defend or pick on the action bar starts a targeting mode. [EV-GJS-TARGETMODES]
3. In a targeting mode, the next click in the world counts as the picked action. What the pointer would normally show there does not matter. [EV-GJS-TARGETMODES]
4. A spell or item that affects only its user needs no target. It works at once and no targeting mode starts. [EV-GJS-TARGETSELF]
5. For a spell, the pointer is grey over ground that cannot be walked on. If the spell needs a creature, it is grey over any empty ground. [EV-GJS-TARGETGREY]
6. The player can leave a targeting mode with Escape, a right click or the cancel button. [EV-GJS-TARGETCANCEL]

## Decision tables

What a left click means:

| Target | No targeting mode [EV-GJS-CURSORKIND] | Attack mode [EV-GJS-TARGETMODES] | Talk mode [EV-GJS-TARGETMODES] |
| --- | --- | --- | --- |
| Hostile creature | attack | attack | talk |
| Neutral creature | talk | attack | talk |
| Door, container or exit | interact | attack | talk |

The table shows how the click is read. Whether the action then succeeds is not stated.

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-CURSORKIND | E2 | The pointer shows what a click will do: attack over a hostile creature, talk over a neutral one, the plain arrow over party members and creatures on their side, and an interaction pointer over doors, containers and exits. |
| EV-GJS-TARGETCANCEL | E2 | Escape, a right click or the cancel button ends a targeting mode. |
| EV-GJS-TARGETGREY | E2 | While choosing a spell target, the pointer is grey over ground that cannot be walked on. For a spell that needs a creature it is also grey over empty ground. |
| EV-GJS-TARGETMODES | E2 | Choosing talk, attack, cast, defend or pick on the action bar starts a targeting mode. The next click in the world is then read as that action, whatever the pointer would show otherwise. |
| EV-GJS-TARGETSELF | E2 | Spells and items that only affect their user work at once, without a targeting mode. |

## Unresolved questions

- Does the mode end after one click, also when the click was on an invalid target?
- What happens on a click while the pointer is grey?
- Which targets does each mode accept, for example a door in attack mode?
- Does a change of selection end the mode?
- Is a spell used up when its targeting mode is cancelled?
- Can the player pause or scroll the view while choosing a target?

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
