# Sequencers

## Metadata

- Specification ID: SPEC-MAGIC-SEQUENCERS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-AURASCRIPT, EV-GJS-CONTCAST, EV-GJS-CONTMAX, EV-GJS-CONTSPEND, EV-GJS-SEQONE

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers sequencers, which store several spells and release them together. All rules here are known only from GemRB and are not confirmed for BG2:EE.

## Terminology

- **Ready sequencer**: one that has been set up and still holds its spells.
- **Casting wait**: the pause a caster must normally leave between starting one spell and the next. See [Casting time](casting-time.md).

## Functional rules

### Setup

1. Placing a memorised spell in a sequencer spends that memorised copy straight away. Contingencies work the same way. [EV-GJS-CONTSPEND]
2. A creature may have one ready sequencer of each kind. An attempt to make another of that kind is refused. [EV-GJS-SEQONE]
3. The data format can hold up to four stored spells. [EV-GJS-CONTMAX]
   - Caveat: the limit of each named spell is set in the game's data and was not recorded.

### Release

4. The stored spells all come out at the same moment, with no casting time. [EV-GJS-CONTCAST, EV-GJS-AURASCRIPT]
5. Because nothing is being cast, the release cannot be interrupted. [EV-GJS-CONTCAST]
6. The released spells do not begin a casting wait. Spells released by scripts and by other effects share this exemption. [EV-GJS-AURASCRIPT]

## Boundary conditions

- The limit in rule 2 is per kind. The facts do not forbid ready sequencers of different kinds at once. [EV-GJS-SEQONE]

## Synthetic examples

- A caster stores three memorised spells. All three copies are spent at setup. The later release spends no further copies of them. [EV-GJS-CONTSPEND]
- A caster with a ready sequencer tries to make a second of the same kind. The attempt is refused. [EV-GJS-SEQONE]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-AURASCRIPT | E2 | Spells released by scripts, sequencers or other effects need no casting time and do not start the wait. |
| EV-GJS-CONTCAST | E2 | Stored spells are released together, at once and without casting time. They cannot be interrupted. |
| EV-GJS-CONTMAX | E2 | The data format has room for four stored spells. |
| EV-GJS-CONTSPEND | E2 | Memorized spells placed in a contingency or sequencer are spent when it is set up. |
| EV-GJS-SEQONE | E2 | A creature can have only one sequencer of a kind ready at a time. Making another is refused. |

## Unresolved questions

- How many spells, and up to which level, can each named sequencer hold?
- When a second sequencer is refused, are the setup spell and the chosen spells still spent?
- Can a sequencer be released during a casting wait that an earlier spell began?
- How is the target chosen, and do all stored spells share it?
- What happens to a stored spell whose range is too short for the target?
- Does a ready sequencer survive resting, or the death of its owner?

## Omitted sections

- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
- **State transitions**: the facts collected so far do not cover it.
- **Mathematical formulas**: the facts collected so far do not cover it.
- **Evaluation order**: the facts collected so far do not cover it.
- **Timing behaviour**: the facts collected so far do not cover it.
- **Special cases**: the facts collected so far do not cover it.
- **Known quirks**: the facts collected so far do not cover it.
- **Decision tables**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
