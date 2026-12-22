# Time stop

## Metadata

- Specification ID: SPEC-MAGIC-TIME-STOP
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-TIMESTOP, EV-GJS-TIMESTOPCLOCK, EV-GJS-TIMESTOPHALF, EV-GJS-TIMESTOPHIT, EV-GJS-TIMESTOPREPLACE

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers who can act during a time stop, how long it lasts, and what keeps running. All facts here come from GemRB. One of them says that IESDP reports the same duration rule, but the two sources are not independent. Nothing has been checked in BG2:EE.

## Terminology

- **Owner**: the creature the current time stop belongs to.
- **Frozen**: unable to act or move because of a time stop.

## Functional rules

The rules below describe GemRB.

1. While time is stopped, the owner can act and move. So can any creature immune to time stop. All others are frozen. [EV-GJS-TIMESTOP]
2. The real length is half the duration written in the spell. A listed 36 seconds lasts 18 seconds, which is 3 rounds. [EV-GJS-TIMESTOPHALF]
3. At most one time stop is in force. A new one takes over, bringing its own owner and end time, even when it ends earlier than the old one would have. [EV-GJS-TIMESTOPREPLACE]
4. The game clock does not stop, and the durations of effects keep counting down. [EV-GJS-TIMESTOPCLOCK]
5. Ordinary projectiles in flight hang motionless. [EV-GJS-TIMESTOPCLOCK]
6. An attack on a frozen creature hits automatically. [EV-GJS-TIMESTOPHIT]
   - Whether an attack on a helpless target can still miss is disputed and open as [CON-014](../../research/contradictions/CON-014.md). The fact behind this rule names no exception. No fact cited here gives the other side.

## Mathematical formulas

real length = listed duration / 2

end time = start time of the newest time stop + its real length

[EV-GJS-TIMESTOPHALF, EV-GJS-TIMESTOPREPLACE]

## Decision tables

| Creature | Can act and move | Attacks against it | Evidence |
| --- | --- | --- | --- |
| Owner | Yes | Not covered by the facts | [EV-GJS-TIMESTOP] |
| Immune to time stop | Yes | Not covered by the facts | [EV-GJS-TIMESTOP] |
| Any other | No | Hit automatically (disputed, CON-014) | [EV-GJS-TIMESTOP, EV-GJS-TIMESTOPHIT] |

## Synthetic examples

The creatures and times are made up.

- Creature A starts a time stop at second 0 with a listed duration of 36 seconds. It is due to end at second 18. At second 4, creature B, which is immune, starts one with a listed duration of 12 seconds. B becomes the owner, and time stop ends at 4 + 6 = 10 seconds. From second 4, A is frozen unless A is also immune. [EV-GJS-TIMESTOP, EV-GJS-TIMESTOPHALF, EV-GJS-TIMESTOPREPLACE]
- A frozen creature has an effect with 25 seconds left when an 18 second time stop begins. When it ends, 25 - 18 = 7 seconds remain. [EV-GJS-TIMESTOPCLOCK]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-TIMESTOP | E2 | During time stop only the creature that owns it can act or move. Creatures with immunity to time stop also act freely. |
| EV-GJS-TIMESTOPCLOCK | E2 | The game clock and effect durations keep running during time stop. Ordinary projectiles stand still in the air. |
| EV-GJS-TIMESTOPHALF | E2 | Time stop lasts for half the duration given in the spell: a listed 36 seconds gives 18 seconds, or 3 rounds. IESDP reports the same. |
| EV-GJS-TIMESTOPHIT | E2 | Attacks against creatures frozen by time stop hit automatically. |
| EV-GJS-TIMESTOPREPLACE | E2 | Only one time stop exists at a time. A new one replaces the current owner and end time, even if that makes it shorter. |

## Unresolved questions

- Does BG2:EE behave as GemRB does on each of these rules?
- Which projectiles are not ordinary, and how do they behave while time is stopped?
- Do waiting projectiles resume their old path when time stop ends, even if the target has moved?
- Can an attack on a frozen creature miss in BG2:EE, and can it be a critical hit?
- Does time stop cover only the current area, or the whole game?
- What happens if the owner dies or leaves the area?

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
