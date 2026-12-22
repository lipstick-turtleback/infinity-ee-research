# Spellcasting state machine

## Metadata

- Specification ID: SPEC-MAGIC-SPELLCASTING-STATE-MACHINE
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-AURA, EV-GJS-AURACLEAN, EV-GJS-AURASCRIPT, EV-GJS-CASTABORT, EV-GJS-CASTMODAL, EV-GJS-CASTSTAGES, EV-GJS-SPELLFAIL

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers the stages between an order to cast and the release of the spell, and the wait between two spells. All facts here come from GemRB. None has been checked in BG2:EE.

## Terminology

- **Recovery wait**: the time a caster must leave between the starts of two spells.
- **Active mode**: a continuing activity such as stealth or bard song.

## State transitions

| Stage | Leaves when | Next stage | Evidence |
| --- | --- | --- | --- |
| Approaching | In range with line of sight | Facing | [EV-GJS-CASTSTAGES] |
| Approaching | Caster cannot act, or target is invisible or hidden | Order dropped | [EV-GJS-CASTABORT] |
| Facing | Turned to the target | Waiting, or casting if no wait is left | [EV-GJS-CASTSTAGES] |
| Waiting | Recovery wait is over | Casting | [EV-GJS-CASTSTAGES, EV-GJS-AURA] |
| Casting | Casting time has passed | Released | [EV-GJS-CASTSTAGES] |

## Functional rules

The rules below describe GemRB.

1. A caster carries out an order in five stages: approach until in range with line of sight, face the target, finish any recovery wait, cast for the casting time, release the spell. [EV-GJS-CASTSTAGES]
2. The recovery wait is 100 ticks, about 6.7 seconds. It is counted from the start of the previous spell. [EV-GJS-AURA]
3. An order given during the recovery wait is kept and carried out later. [EV-GJS-AURA]
4. Improved Alacrity removes the recovery wait. [EV-GJS-AURACLEAN]
5. A spell released by a script, a sequencer or another effect has no casting time. It does not start a recovery wait. [EV-GJS-AURASCRIPT]
6. An order is dropped if the caster is unable to act, or if the target is invisible or hidden. When only distance or a wall is in the way, the order stays and the caster walks closer. [EV-GJS-CASTABORT]
7. An active mode ends when the caster starts a spell. [EV-GJS-CASTMODAL]
8. Deafness adds 50% to the chance of spell failure. [EV-GJS-SPELLFAIL]

## Mathematical formulas

In ticks, for a caster who is already in position and facing the target:

earliest start = max(time of order, start of previous spell + 100)

With Improved Alacrity, the earliest start is the time of the order. [EV-GJS-AURA, EV-GJS-AURACLEAN]

## Synthetic examples

The previous spell started at tick 0. The caster is in position.

| Order given at tick | Improved Alacrity | Wait | Casting starts at tick | Evidence |
| --- | --- | --- | --- | --- |
| 60 | No | 100 - 60 = 40 | 100 | [EV-GJS-AURA] |
| 130 | No | 0 | 130 | [EV-GJS-AURA] |
| 60 | Yes | 0 | 60 | [EV-GJS-AURACLEAN] |

If a sequencer releases a spell at tick 50, the first row does not change. [EV-GJS-AURASCRIPT]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-AURA | E2 | After starting a spell, a caster must wait 100 ticks, about 6.7 seconds, before starting another. An order given sooner waits and is not lost. |
| EV-GJS-AURACLEAN | E2 | Improved Alacrity removes the wait between spells. |
| EV-GJS-AURASCRIPT | E2 | Spells released by scripts, sequencers or other effects need no casting time and do not start the wait. |
| EV-GJS-CASTABORT | E2 | A cast order is dropped if the caster cannot act or the target is invisible or hidden. If only distance or a wall is in the way, the caster walks closer instead. |
| EV-GJS-CASTMODAL | E2 | Starting a spell ends an active mode such as stealth or bard song. |
| EV-GJS-CASTSTAGES | E2 | A caster walks into range and line of sight, faces the target, waits if a spell was cast recently, casts for the casting time, and then releases the spell. |
| EV-GJS-SPELLFAIL | E2 | Deafness adds a 50% chance of spell failure. |

## Unresolved questions

- Does BG2:EE behave as GemRB does on each of these rules?
- Can an order still be dropped in the facing, waiting or casting stages, for example when the target turns invisible? The table shows the drop only for the approach.
- At which stage is spell failure rolled, and how does the 50% combine with other sources of failure?
- Does an interrupted or failed spell still start the recovery wait?
- Does an active mode end when the order is given, or only when the casting stage begins?
- Can damage or movement interrupt casting, and under what conditions?

## Omitted sections

- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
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
