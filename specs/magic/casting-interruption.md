# Casting interruption

## Metadata

- Specification ID: SPEC-MAGIC-CASTING-INTERRUPTION
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-CASTDEADTARGET, EV-GJS-DISRUPT, EV-GJS-DISRUPTCHECKS, EV-GJS-DISRUPTMSG, EV-GJS-DISRUPTSLOT

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how a spell can be lost between the start and the end of casting, and what the caster loses with it. All rules here are known only from GemRB and are not confirmed for BG2:EE.

## Functional rules

### Damage

1. Damage suffered during casting can interrupt the spell. [EV-GJS-DISRUPT]
2. In original BG2, any damage does so. In the Enhanced Editions, game data selects either certain interruption or one of several checks. [EV-GJS-DISRUPT]
3. The Enhanced Edition checks roll 1d20 and subtract 1. Some variants add a constitution bonus. The spell is lost if the result is lower than a threshold. [EV-GJS-DISRUPTCHECKS]
4. The threshold is the spell's level plus a second number. Depending on the variant, that number is the damage taken or a fixed 15. [EV-GJS-DISRUPTCHECKS]
   - Caveat: the variant that BG2:EE uses by default is not established.

### Death of the target

5. If the target creature dies before casting ends, the spell fails. Spells meant for corpses are exempt. [EV-GJS-CASTDEADTARGET]

### Consequences

6. The memorised copy is spent when casting begins, so an interruption does not give it back. [EV-GJS-DISRUPTSLOT]
7. The message for an interrupted party caster says "disrupted". For any other caster it says "failed". [EV-GJS-DISRUPTMSG]

## Mathematical formulas

All from [EV-GJS-DISRUPTCHECKS]:

- check = (1d20 - 1) + constitution bonus, where the bonus is 0 in variants that ignore it
- damage threshold = spell level + damage taken
- fixed threshold = spell level + 15
- The spell is lost when check < threshold.

## Boundary conditions

- A check equal to the threshold keeps the spell. [EV-GJS-DISRUPTCHECKS]
- Without a constitution bonus the check ranges from 0 to 19. A threshold of 20 or more therefore always loses the spell. [EV-GJS-DISRUPTCHECKS]
- With the fixed threshold and no bonus, that point is reached at spell level 5. [EV-GJS-DISRUPTCHECKS]

## Synthetic examples

No constitution bonus. [EV-GJS-DISRUPTCHECKS]

| Spell level | Damage | Variant | Threshold | Losing checks | Chance of loss |
| --- | --- | --- | --- | --- | --- |
| 3 | 8 | Damage | 11 | 0 to 10 | 55% |
| 1 | 2 | Damage | 3 | 0 to 2 | 15% |
| 6 | 14 | Damage | 20 | 0 to 19 | 100% |
| 3 | 8 | Fixed | 18 | 0 to 17 | 90% |
| 5 | 1 | Fixed | 20 | 0 to 19 | 100% |

## Version differences

Original BG2 has one outcome, interruption by any damage. The Enhanced Editions make the rule a matter of game data. [EV-GJS-DISRUPT]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-CASTDEADTARGET | E2 | A spell aimed at a creature that dies during casting fails, unless the spell is meant for corpses. |
| EV-GJS-DISRUPT | E2 | Damage taken while casting can interrupt the spell. In original BG2 any damage does. The Enhanced Editions let game data choose between always and several kinds of check. |
| EV-GJS-DISRUPTCHECKS | E2 | The Enhanced Edition checks compare 1d20 minus 1, in some variants with a constitution bonus, against spell level plus either the damage taken or 15. The spell is lost when the roll is lower. |
| EV-GJS-DISRUPTMSG | E2 | An interrupted party caster gets a "disrupted" message and other casters a "failed" message. |
| EV-GJS-DISRUPTSLOT | E2 | An interrupted spell is used up. The memorized copy is spent when casting starts. |

## Unresolved questions

- Which variant does BG2:EE use by default?
- Which constitution scores give a bonus, and how large is it?
- Is "damage taken" counted before or after resistances, and does damage reduced to zero trigger a check?
- When several hits land during one casting, is each checked on its own or is the damage added up?
- Can anything other than damage or the target's death, such as stun or silence, interrupt casting?
- When exactly does the period of vulnerability begin and end?

## Omitted sections

- **Terminology**: the facts collected so far do not cover it.
- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
- **State transitions**: the facts collected so far do not cover it.
- **Evaluation order**: the facts collected so far do not cover it.
- **Timing behaviour**: the facts collected so far do not cover it.
- **Special cases**: the facts collected so far do not cover it.
- **Known quirks**: the facts collected so far do not cover it.
- **Decision tables**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
