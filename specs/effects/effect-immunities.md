# Effect immunities

## Metadata

- Specification ID: SPEC-EFFECTS-EFFECT-IMMUNITIES
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-WEAPIMM, EV-GJS-IMMEFFECT, EV-GJS-IMMMESSAGE, EV-GJS-IMMSPELL

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers what each kind of immunity blocks: a weapon, a whole spell, one kind of
effect, or only a message.

## Functional rules

All of these rules are known only from GemRB. None is confirmed for BG2:EE.

1. Immunity to weapons is decided by the weapon. Either its enchantment or its item properties
   are compared with what the immunity protects against. [EV-GEMRB-WEAPIMM]
2. Immunity to a named spell covers the whole spell. None of its effects acts on the creature.
   [EV-GJS-IMMSPELL]
3. Immunity to a kind of effect is narrower. It stops effects of that kind, while the rest of the
   same spell works normally. [EV-GJS-IMMEFFECT]
4. A chosen message can be suppressed on its own. The effect that would have shown the message
   still acts. This is not an immunity to that effect. [EV-GJS-IMMMESSAGE]

## Decision tables

A spell carries three effects of different kinds, P, Q and R. Effect Q shows a message.

| Protection on the target | P | Q | R | Message from Q | Evidence |
| --- | --- | --- | --- | --- | --- |
| Immune to this spell | Blocked | Blocked | Blocked | Not stated | EV-GJS-IMMSPELL |
| Immune to kind Q | Applies | Blocked | Applies | Not stated | EV-GJS-IMMEFFECT |
| Message silenced | Applies | Applies | Applies | Hidden | EV-GJS-IMMMESSAGE |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-WEAPIMM | E2 | Weapon immunity compares the weapon's enchantment or item properties with those protected against. |
| EV-GJS-IMMEFFECT | E2 | Immunity to one kind of effect blocks only that kind. Other effects of the same spell still apply. |
| EV-GJS-IMMMESSAGE | E2 | An effect can silence one chosen message without blocking the effect that causes it. |
| EV-GJS-IMMSPELL | E2 | A creature can be immune to one named spell. All effects of that spell are then ignored. |

## Unresolved questions

- Does weapon immunity cover every weapon up to an enchantment level, or only an exact level?
- Which item properties can a weapon immunity test?
- Does weapon immunity stop only the damage, or also the extra effects of a hit?
- Does a new immunity end matching effects that are already active on the creature?
- Does immunity to a spell also cover other spells that it casts or triggers?
- Is a message shown to the player when an immunity blocks something?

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
