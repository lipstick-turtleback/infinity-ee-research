# Casting time

## Metadata

- Specification ID: SPEC-MAGIC-CASTING-TIME
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-AURA, EV-GJS-CASTCAP, EV-GJS-CASTLEVEL, EV-GJS-CASTMOD, EV-GJS-CASTTIME, EV-IESDP-OP40

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how long a spell takes to cast, what changes that time, and how soon the next spell can start. Sources disagree about slow.

## Terminology

- **Unit**: one tenth of a round. In GemRB it lasts 9 ticks, or 0.6 seconds. [EV-GJS-CASTTIME]
- **Recovery wait**: the pause between starting one spell and starting the next.

## Functional rules

### Rules known only from GemRB

1. Casting time is counted in units. The result, once modifiers are applied, is never below 0 or above 10. [EV-GJS-CASTTIME]
2. The starting value comes from the version of the spell that the caster's level selects. That is the highest version whose required level has been reached. [EV-GJS-CASTLEVEL]
3. A casting speed bonus shortens the time by its value. A penalty lengthens it by its value. [EV-GJS-CASTMOD]
4. An effect may set an upper limit on casting time instead. While it does, casting speed bonuses have no effect. [EV-GJS-CASTCAP]
   - Caveat: the spells and items of BG2:EE reportedly never use this.
5. The recovery wait is 100 ticks, about 6.7 seconds, counted from the start of a spell. [EV-GJS-AURA]
6. An order to cast during the wait is held until the wait ends. It is not discarded. [EV-GJS-AURA]

### Slow and haste

7. Sources conflict on slow. IESDP says that it doubles casting time. In GemRB it adds 2 units. This is open as [CON-013](../../research/contradictions/CON-013.md). [EV-IESDP-OP40, EV-GJS-CASTMOD]
8. According to IESDP, slow and haste cancel each other. [EV-IESDP-OP40]

## Mathematical formulas

GemRB, without an upper-limit effect [EV-GJS-CASTTIME, EV-GJS-CASTMOD]:

- slow addition = 2 if slowed, otherwise 0
- casting time = max(0, min(10, base - bonus + penalty + slow addition))
- ticks = 9 × casting time
- seconds = 0.6 × casting time

IESDP, slowed caster [EV-IESDP-OP40]:

- casting time = 2 × base. How this combines with other modifiers or a limit is not stated.

## Boundary conditions

- The longest casting time is 10 units, which is 90 ticks or 6 seconds. That is 10 ticks shorter than the recovery wait. [EV-GJS-CASTTIME, EV-GJS-AURA]

## Decision tables

Effect of slow alone, in units:

| Base | GemRB: add 2, limit 10 [EV-GJS-CASTMOD, EV-GJS-CASTTIME] | IESDP: double, no limit applied [EV-IESDP-OP40] |
| --- | --- | --- |
| 1 | 3 | 2 |
| 2 | 4 | 4 |
| 5 | 7 | 10 |
| 9 | 10 | 18 |

A base of 2 cannot tell the two rules apart. A base of 5 can.

## Synthetic examples

The spells and values are made up. All use the GemRB rules.

- Base 4 with a bonus of 1 gives 3 units: 27 ticks, or 1.8 seconds. [EV-GJS-CASTMOD, EV-GJS-CASTTIME]
- Base 2 with a bonus of 5 would give -3, so it becomes 0. [EV-GJS-CASTMOD, EV-GJS-CASTTIME]
- A spell starts at tick 0. An order for another arrives at tick 40. It waits a further 60 ticks and can start at tick 100. [EV-GJS-AURA]

## Experiment scenarios

- [MAGIC-CASTTIME-001](../../scenarios/magic/MAGIC-CASTTIME-001.json) asks whether slow doubles casting time or adds 2 units. It has not been executed. Its third possible answer, that slow changes nothing, has no support in the cited facts. For a made-up spell of base 5 the three answers give 10, 7 and 5 units. [EV-IESDP-OP40, EV-GJS-CASTMOD]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-AURA | E2 | After starting a spell, a caster must wait 100 ticks, about 6.7 seconds, before starting another. An order given sooner waits and is not lost. |
| EV-GJS-CASTCAP | E2 | An effect can instead limit casting time to a maximum value. Casting speed bonuses are then not applied. |
| EV-GJS-CASTLEVEL | E2 | A spell can have different versions for different caster levels, each with its own casting time. The highest version the caster's level has reached is used. |
| EV-GJS-CASTMOD | E2 | A casting speed bonus is subtracted from casting time and a penalty is added. Slowed casters take longer by 2. |
| EV-GJS-CASTTIME | E2 | Casting time is in tenths of a round. After modifiers it is limited to the range 0 to 10. One unit is 9 ticks, or 0.6 seconds. |
| EV-IESDP-OP40 | E1 | Slow and haste cancel each other. Slow doubles casting time. |

## Unresolved questions

- Does slow double casting time, add 2 units, or change nothing in BG2:EE?
- If slow doubles the time, is that done before or after bonuses, and does the limit of 10 still apply?
- Does haste on its own change casting time?
- With an upper-limit effect active, do penalties and slow still count?
- Can anything shorten or remove the recovery wait?
- If several orders arrive during the wait, are all kept or only the last?

## Omitted sections

- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
- **State transitions**: the facts collected so far do not cover it.
- **Evaluation order**: the facts collected so far do not cover it.
- **Timing behaviour**: the facts collected so far do not cover it.
- **Special cases**: the facts collected so far do not cover it.
- **Known quirks**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
