# Area lifecycle

## Metadata

- Specification ID: SPEC-WORLD-AREA-LIFECYCLE
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-AREAIDLE, EV-GJS-AREAKEEP, EV-GJS-AREAONE, EV-GJS-AREAORDER, EV-GJS-AREARETURN

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers when an area is loaded, updated, kept and unloaded. All rules are known only from GemRB, and some are its own choices about memory.

## Terminology

- **Needed area**: one that holds a creature from the list in rule 2, so it is not unloaded.

## Functional rules

### Keeping and unloading

1. In GemRB, one area stays in memory apart from those still needed. Others are written to the saved state and read again on return. [EV-GJS-AREAONE]
   - Caveat: the limit of one area is GemRB's.
2. In GemRB, an area is not unloaded while it holds any of these [EV-GJS-AREAKEEP]:
   - a party member or a familiar;
   - a creature following the party through an exit;
   - a creature chasing a party member;
   - the creature that carries out a cutscene.

### Updating

3. In GemRB, an area without a party member is not updated. Areas that the game's data lists as main areas are an exception: their queued actions continue. [EV-GJS-AREAIDLE]

### Loading and returning

4. In GemRB, loading an area follows a fixed order (see "Evaluation order"). [EV-GJS-AREAORDER]
5. In GemRB, returning to an area still in memory does not start its creatures again. [EV-GJS-AREARETURN]

## Evaluation order

When an area is loaded in GemRB [EV-GJS-AREAORDER]:

1. Party members are placed.
2. Travelling companions who belong there are placed.
3. The area's own creatures start.

## Decision tables

An area that the last party member has left, in GemRB:

| Holds a creature listed in rule 2 | Unloading | Evidence |
| --- | --- | --- |
| Yes | Not unloaded | [EV-GJS-AREAKEEP] |
| No | Stays in memory only if it is the one extra area; otherwise saved and unloaded | [EV-GJS-AREAONE] |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-AREAIDLE | E2 | An area without a party member is not updated, except for areas listed in the game's data as main areas, whose queued actions continue. |
| EV-GJS-AREAKEEP | E2 | An area is not unloaded while it holds a party member, a familiar, a creature that is following the party through an exit, a creature chasing a party member, or the creature that carries out a cutscene. |
| EV-GJS-AREAONE | E2 | GemRB keeps one area in memory apart from areas that are still needed. Others are written to the saved state and read again on return. |
| EV-GJS-AREAORDER | E2 | When an area is loaded, party members are placed first, then travelling companions who belong there, and then the area's own creatures start. |
| EV-GJS-AREARETURN | E2 | Returning to an area still in memory does not start its creatures again. |

## Unresolved questions

- Which areas does the data of BG2:EE list as main areas, and does anything besides their queued actions continue?
- How many areas does BG2:EE keep in memory, and can a player notice the difference?
- Which area is kept when several could be the one extra area?
- Does an area catch up on time that passed while it was not updated, for example for bodies, timers and effects?
- How does a creature chasing the party act in an area that is not updated?
- When an unloaded area is read again, do its creatures repeat the actions of their first start?

## Omitted sections

- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
- **State transitions**: the facts collected so far do not cover it.
- **Mathematical formulas**: the facts collected so far do not cover it.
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
