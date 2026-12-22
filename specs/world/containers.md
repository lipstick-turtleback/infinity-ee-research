# Containers

## Metadata

- Specification ID: SPEC-WORLD-CONTAINERS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRBDOC-CONTAINERS, EV-GJS-BASH, EV-GJS-CONTBASH, EV-GJS-CONTLIMIT, EV-GJS-CONTPILE, EV-GJS-CONTRANDOM, EV-GJS-KEYKEEP, EV-GJS-KEYPARTY, EV-GJS-LOCKPICK, EV-GJS-TRAPOPEN

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification describes chests, ground piles and similar holders of items: how they are opened, what a lock or trap does, and what they may hold.

## Terminology

- **Pile**: the container that holds items lying on the ground.
- **Lock difficulty**: the number that an attempt to pick or force a lock is compared with.
- **Forcing bonus**: the character's strength bonus for forcing doors and locks.

## Functional rules

All rules below are known only from GemRB. None has been checked in BG2:EE.

### What a container is

1. A container records its lock, its trap, its key and a point from which characters approach it. [EV-GEMRBDOC-CONTAINERS]
2. A pile is a kind of container. It has no lock and shows the icons of the items in it. [EV-GEMRBDOC-CONTAINERS, EV-GJS-CONTPILE]
3. A container accepts any number of items of any total weight. Bags are different: they are items, and they do have a capacity. [EV-GJS-CONTLIMIT]
4. Part of a container's contents may be drawn at random from treasure tables. The draw happens when the area is loaded for the first time. [EV-GJS-CONTRANDOM]

### Getting past a lock

5. Picking has no random part. It succeeds when the open-locks skill equals or exceeds the lock difficulty. [EV-GJS-LOCKPICK]
6. Forcing uses a roll. It succeeds when 1d10 plus the forcing bonus equals or exceeds the lock difficulty. [EV-GJS-BASH, EV-GJS-CONTBASH]
7. A lock of difficulty 100 resists every attempt to pick or force it. [EV-GJS-LOCKPICK, EV-GJS-BASH, EV-GJS-CONTBASH]
8. For the party, a matching key works no matter which member carries it. A creature outside the party needs the key in its own possession. [EV-GJS-KEYPARTY]
9. A key is not used up by a container. The lock also stays in place, so a later attempt without the key meets a locked container again. [EV-GJS-KEYKEEP]

### Traps

10. Opening a container that is trapped sets off the trap. [EV-GJS-TRAPOPEN]

## Mathematical formulas

For a lock difficulty other than 100, the chance to force it in one attempt is:

    chance = min(10, max(0, 11 - (lock difficulty - forcing bonus))) / 10

This counts the faces of 1d10 that succeed. [EV-GJS-BASH, EV-GJS-CONTBASH]

## Synthetic examples

| Attempt | Lock difficulty | Character | Result |
| --- | --- | --- | --- |
| Pick | 45 | skill 45 | succeeds every time |
| Pick | 45 | skill 44 | fails every time |
| Pick | 100 | skill 120 | fails every time |
| Force | 12 | bonus 4 | needs 8 or more on 1d10: 30% |
| Force | 12 | bonus 1 | needs 11 or more: impossible |
| Force | 100 | any bonus | fails every time |

The first three rows rest on [EV-GJS-LOCKPICK], the others on [EV-GJS-BASH, EV-GJS-CONTBASH].

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRBDOC-CONTAINERS | E2 | Containers have lock, trap and key data plus an approach point. Ground piles are a container type that shows item icons. |
| EV-GJS-BASH | E2 | Forcing a lock succeeds when 1d10 plus the character's strength bonus for forcing doors is at least the lock's difficulty. A difficulty of 100 can never be forced. |
| EV-GJS-CONTBASH | E2 | Forcing a container open compares 1d10 plus a strength bonus with its lock difficulty. Difficulty 100 can never be forced. |
| EV-GJS-CONTLIMIT | E2 | Containers have no limit on the number or weight of items. |
| EV-GJS-CONTPILE | E2 | Items on the ground are held in a pile, which works as a container without a lock. |
| EV-GJS-CONTRANDOM | E2 | Some container contents are picked at random from treasure tables when the area is first loaded. |
| EV-GJS-KEYKEEP | E2 | Opening a container with a key does not use up the key, and the container stays locked for later attempts without it. |
| EV-GJS-KEYPARTY | E2 | A key carried by any party member opens a matching lock. Creatures outside the party must carry the key themselves. |
| EV-GJS-LOCKPICK | E2 | Picking a lock succeeds when the open-locks skill is at least the lock's difficulty. There is no random part. A difficulty of 100 can never be picked. |
| EV-GJS-TRAPOPEN | E2 | Opening a trapped container sets off its trap. |

## Unresolved questions

- Does a container stay unlocked after its lock is picked or forced?
- Does an attempt to pick or force the lock set off the trap, or only opening?
- Does a successful opening with a key also set off the trap?
- What value does the forcing bonus have for each strength score?
- How near to the approach point must a character stand?
- Is an empty pile removed, and when?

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
- **Decision tables**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
