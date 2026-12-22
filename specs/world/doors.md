# Doors

## Metadata

- Specification ID: SPEC-WORLD-DOORS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRBDOC-DOORS, EV-GJS-BASH, EV-GJS-DOORAUTO, EV-GJS-DOORCLOSEBLOCKED, EV-GJS-DOORKEYUSED, EV-GJS-DOOROPENPUSH, EV-GJS-DOOROPENUNLOCK, EV-GJS-DOORPICKOPEN, EV-GJS-DOORPRIORITY, EV-GJS-DOORSECRET, EV-GJS-DOORUSE, EV-GJS-KEYPARTY, EV-GJS-LOCKPICK, EV-GJS-MOVEDOOR

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification describes how doors open, close, lock and hide, and how they affect creatures around them.

## Terminology

- **Lock difficulty**: the number that an attempt to pick or force the lock is compared with.
- **Forcing bonus**: the character's strength bonus for forcing doors.
- **Secret door**: a door that must be found before it can be used.

## Functional rules

All rules below are known only from GemRB. None has been checked in BG2:EE.

### Make-up of a door

1. A door has one shape for open and one for closed, areas that it blocks, and two approach points. It can have a lock, a trap, a key and secret status. [EV-GEMRBDOC-DOORS]
2. The door's script runs whenever the door changes state. [EV-GEMRBDOC-DOORS]
3. While closed, a door blocks any route through it. [EV-GJS-MOVEDOOR]
4. A door never closes by itself. It changes only through a creature, the player or a script. [EV-GJS-DOORAUTO]

### Using a door

5. The user must be close to the door. A character who is too far away first walks to it. [EV-GJS-DOORUSE]
6. Using a door ends stealth and other active modes. Caveat: this was reported for script actions, so it may not hold for a player's click. [EV-GJS-DOORUSE]
7. A creature standing where the door opens is moved out of the way. [EV-GJS-DOOROPENPUSH]
8. A creature standing in the way stops the door from closing. Two exceptions exist: sliding doors, and doors that a script forces. [EV-GJS-DOORCLOSEBLOCKED]

### Locks

9. Picking has no random part. It succeeds when the open-locks skill equals or exceeds the lock difficulty. [EV-GJS-LOCKPICK]
10. Forcing succeeds when 1d10 plus the forcing bonus equals or exceeds the lock difficulty. [EV-GJS-BASH]
11. A lock of difficulty 100 can be neither picked nor forced. [EV-GJS-LOCKPICK, EV-GJS-BASH]
12. Picking the lock of an open door has no effect. [EV-GJS-DOORPICKOPEN]
13. Any party member may carry the matching key for the whole party. A creature outside the party must carry it itself. [EV-GJS-KEYPARTY]
14. Some doors use up the key; others leave it. [EV-GJS-DOORKEYUSED]
15. Once a locked door has been opened, it is also unlocked. [EV-GJS-DOOROPENUNLOCK]

### Secret doors and the pointer

16. Until it is found, a secret door can be neither selected nor used, and the pointer does not detect anything that lies under it. [EV-GJS-DOORSECRET]
17. A searcher finds the door when the searcher's skill is greater than the door's difficulty. Equal is not enough. [EV-GJS-DOORSECRET]
18. Where objects overlap under the pointer, a creature is chosen before a door, and a door before an exit or a pile. [EV-GJS-DOORPRIORITY]

## Mathematical formulas

For a lock difficulty other than 100, the chance to force it in one attempt is:

    chance = min(10, max(0, 11 - (lock difficulty - forcing bonus))) / 10

[EV-GJS-BASH]

## Decision tables

Closing a door. [EV-GJS-DOORCLOSEBLOCKED]

| Creature in the way | Sliding door | Forced by a script | Door closes |
| --- | --- | --- | --- |
| no | either | either | yes |
| yes | no | no | no |
| yes | yes | either | yes |
| yes | no | yes | yes |

## Synthetic examples

- Lock difficulty 60: skill 60 always picks it and skill 59 never does. [EV-GJS-LOCKPICK]
- Lock difficulty 9, forcing bonus 3: a roll of 6 or more succeeds, which is 5 faces of 10, or 50%. [EV-GJS-BASH]
- Secret door of difficulty 25: skill 26 finds it, skill 25 does not. [EV-GJS-DOORSECRET]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRBDOC-DOORS | E2 | Doors have open and closed shapes, blocking areas, locks, traps, keys, secret status and two approach points. Changing state runs the door's script. |
| EV-GJS-BASH | E2 | Forcing a lock succeeds when 1d10 plus the character's strength bonus for forcing doors is at least the lock's difficulty. A difficulty of 100 can never be forced. |
| EV-GJS-DOORAUTO | E2 | Doors do not close by themselves. Only a creature, the player or a script changes them. |
| EV-GJS-DOORCLOSEBLOCKED | E2 | A door does not close while a creature stands in the way, except sliding doors and doors forced by a script. |
| EV-GJS-DOORKEYUSED | E2 | Some doors use up their key when it is used. |
| EV-GJS-DOOROPENPUSH | E2 | Creatures standing where a door opens are moved aside. |
| EV-GJS-DOOROPENUNLOCK | E2 | Opening a locked door also unlocks it. |
| EV-GJS-DOORPICKOPEN | E2 | Trying to pick the lock of a door that is already open does nothing. |
| EV-GJS-DOORPRIORITY | E2 | When a door and another object share a place under the pointer, creatures come first and doors come before exits and piles. |
| EV-GJS-DOORSECRET | E2 | An undiscovered secret door cannot be selected or used, and hides whatever lies under it from the pointer. It is found when the searcher's skill is greater than its difficulty. |
| EV-GJS-DOORUSE | E2 | A character must be close to a door to use it and walks there first when farther away. Using a door ends stealth and other modes. |
| EV-GJS-KEYPARTY | E2 | A key carried by any party member opens a matching lock. Creatures outside the party must carry the key themselves. |
| EV-GJS-LOCKPICK | E2 | Picking a lock succeeds when the open-locks skill is at least the lock's difficulty. There is no random part. A difficulty of 100 can never be picked. |
| EV-GJS-MOVEDOOR | E2 | A closed door blocks a route until it opens. |

## Unresolved questions

- How close is "close" when a character uses a door, and which approach point is chosen?
- Which skill finds a secret door, how often is it tested, and from what distance?
- When does a door's trap go off: on opening, on a failed lock attempt, or both?
- What happens to a creature in the way of a sliding or script-forced door that closes?
- Does picking or forcing a lock also open the door, or only unlock it?
- Which modes besides stealth end when a player uses a door directly?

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
