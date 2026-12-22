# Script priority

## Metadata

- Specification ID: SPEC-AI-SCRIPT-PRIORITY
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-SCRIPTBUSY, EV-GEMRB-SCRIPTSLOTS, EV-GJS-AREAIDLE, EV-GJS-CUTSCRIPTS, EV-GJS-SCRIPTTICK

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers the order in which a creature's scripts are checked, and the situations in which they are not checked at all.

## Preconditions

In GemRB, script evaluation is skipped in these cases:

| Situation | Exception | Actions already queued | Evidence |
| --- | --- | --- | --- |
| The creature is in the middle of an action that may not be interrupted | none given | not stated | [EV-GEMRB-SCRIPTBUSY] |
| The creature takes part in a conversation | the creature is marked to ignore this | not stated | [EV-GEMRB-SCRIPTBUSY] |
| A cutscene is running | none given | still carried out | [EV-GJS-CUTSCRIPTS] |
| The area holds no party member and is not updated | none given for scripts | continue only in areas that the game's data lists as main areas | [EV-GJS-AREAIDLE] |

## Functional rules

All rules are known only from GemRB.

1. In GemRB, a creature evaluates its scripts once every 16 ticks, a little over a second. Creatures take turns rather than all acting on the same tick. [EV-GJS-SCRIPTTICK]
2. In GemRB, a creature has up to eight scripts, checked in a fixed order (see "Evaluation order"). [EV-GEMRB-SCRIPTSLOTS]
3. In GemRB, a script can end the pass. The scripts after it are then not checked. [EV-GEMRB-SCRIPTSLOTS]
4. In GemRB, a cutscene stops ordinary scripts but does not stop time. [EV-GJS-CUTSCRIPTS]

## Evaluation order

In GemRB: 1 override, 2 area, 3 specific, 4 a spare one, 5 class, 6 race, 7 general, 8 default. [EV-GEMRB-SCRIPTSLOTS]

## Synthetic examples

The creature is made up. It has an override, a class and a default script, and no others. If the class script ends the pass, the override and class scripts have been checked and the default script has not. [EV-GEMRB-SCRIPTSLOTS]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-SCRIPTBUSY | E2 | A creature in the middle of an action that may not be interrupted does not evaluate its scripts. Nor does one that takes part in a conversation, unless it is marked to ignore that. |
| EV-GEMRB-SCRIPTSLOTS | E2 | A creature has up to eight scripts, checked in a fixed order: override, area, specific, a spare one, class, race, general and default. A script can end the pass, and then the later ones are not checked. |
| EV-GJS-AREAIDLE | E2 | An area without a party member is not updated, except for areas listed in the game's data as main areas, whose queued actions continue. |
| EV-GJS-CUTSCRIPTS | E2 | Ordinary scripts are not evaluated during a cutscene, but actions already queued are still carried out. Time does not stop. |
| EV-GJS-SCRIPTTICK | E2 | Each creature evaluates its scripts once every 16 ticks, a little over a second. Creatures take turns, so they do not all do it on the same tick. |

## Unresolved questions

- Does BG2:EE use the same order?
- What makes a script end the pass, and what lets the next script be checked?
- If a script queues an action and the pass goes on, can a later script replace that action?
- Which actions may not be interrupted?
- In a main area without a party member, do scripts run as well as queued actions?
- Which areas does the data of BG2:EE list as main areas?
- After a skipped evaluation, does the creature wait a full 16 ticks for the next one?

## Omitted sections

- **Terminology**: the facts collected so far do not cover it.
- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **State transitions**: the facts collected so far do not cover it.
- **Mathematical formulas**: the facts collected so far do not cover it.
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
