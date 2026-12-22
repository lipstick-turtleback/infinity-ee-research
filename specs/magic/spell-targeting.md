# Spell targeting

## Metadata

- Specification ID: SPEC-MAGIC-SPELL-TARGETING
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-CASTABORT, EV-GJS-CASTDEADTARGET

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers when a spell order or a casting is lost because of its caster or target, and when the caster moves closer instead. Both facts come from GemRB. Neither has been checked in BG2:EE.

## Functional rules

The rules below describe GemRB.

1. An order to cast is dropped when the caster is unable to act. [EV-GJS-CASTABORT]
2. An order to cast is dropped when its target is invisible or hidden. [EV-GJS-CASTABORT]
3. Distance or a wall does not cancel the order. If nothing else is in the way, the caster walks closer. [EV-GJS-CASTABORT]
4. If the target creature dies while the spell is being cast, the spell fails. [EV-GJS-CASTDEADTARGET]
5. Rule 4 does not apply to spells meant for corpses. [EV-GJS-CASTDEADTARGET]

## Decision tables

Before casting starts:

| Caster can act | Target invisible or hidden | Too far, or behind a wall | Result | Evidence |
| --- | --- | --- | --- | --- |
| No | Either | Either | Order dropped | [EV-GJS-CASTABORT] |
| Yes | Yes | Either | Order dropped | [EV-GJS-CASTABORT] |
| Yes | No | Yes | Caster walks closer | [EV-GJS-CASTABORT] |
| Yes | No | No | Order is not dropped for these reasons | [EV-GJS-CASTABORT] |

When the target dies during casting:

| Spell meant for corpses | Result | Evidence |
| --- | --- | --- |
| No | Spell fails | [EV-GJS-CASTDEADTARGET] |
| Yes | The death does not make it fail | [EV-GJS-CASTDEADTARGET] |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-CASTABORT | E2 | A cast order is dropped if the caster cannot act or the target is invisible or hidden. If only distance or a wall is in the way, the caster walks closer instead. |
| EV-GJS-CASTDEADTARGET | E2 | A spell aimed at a creature that dies during casting fails, unless the spell is meant for corpses. |

## Unresolved questions

- Does BG2:EE behave as GemRB does on each of these rules?
- When are the caster's ability to act and the target's visibility checked: at the order, while walking, when casting starts, or throughout?
- Can any caster target an invisible or hidden creature, for example by detecting it?
- What happens if no path leads to a place in range with a clear view?
- Does a spell that fails because its target died still use up the memorized copy?
- What happens if the target leaves range or goes behind a wall once casting has started?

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
