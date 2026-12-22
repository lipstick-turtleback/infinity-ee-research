# Hostility

## Metadata

- Specification ID: SPEC-AI-HOSTILITY
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-CHARMBREAK, EV-GJS-CHARMONE, EV-GJS-PICKPOCKETFAIL

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers two known causes of a change in allegiance: the end of a charm, and a
failed attempt to pick a pocket.

## Functional rules

All of these rules are known only from GemRB. None is confirmed for BG2:EE.

1. If the side responsible for a charm injures the charmed creature, the charm is broken.
   [EV-GJS-CHARMBREAK]
2. When a creature has been charmed more than once, the most recent charm decides and the older
   ones have no say. [EV-GJS-CHARMONE]
3. Failing to pick a pocket can have two results: the thief loses invisibility and stealth, and
   the victim becomes hostile. Game data selects which of them occur, so an engine should not
   fix this choice. [EV-GJS-PICKPOCKETFAIL]

## Synthetic examples

Side A charms a creature, and then side B charms it. Only side B's charm counts. An injury caused
by side B ends that charm. [EV-GJS-CHARMONE, EV-GJS-CHARMBREAK]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-CHARMBREAK | E2 | A charm ends when the charmed creature is hurt by the side that charmed it. |
| EV-GJS-CHARMONE | E2 | Only the newest charm on a creature counts. |
| EV-GJS-PICKPOCKETFAIL | E2 | A failed attempt ends invisibility and stealth and may turn the victim hostile. Which of these happens is set by game data. |

## Unresolved questions

- What allegiance does a creature have after its charm is broken: its original one, or hostile?
- If the newest charm ends while an older one still has time left, does the older one take over?
- Does harm without damage, such as a hostile spell that is resisted, break a charm?
- Does "side" mean everyone of the same allegiance, or only the caster and the caster's party?
- Which game data controls a failed pickpocket attempt, and what are the values in BG2:EE?
- What else makes a neutral creature hostile, and does hostility spread to its companions?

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
- **Decision tables**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
