# Critical misses

## Metadata

- Specification ID: SPEC-COMBAT-CRITICAL-MISSES
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-FORUM-LUCKCRIT, EV-GEMRB-ATTACK, EV-GEMRB-CRITMISS, EV-GJS-CRITMISSLATE, EV-GJS-WEAPONBREAK, EV-IESDP-OP301, EV-IESDP-OP361

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes which attack rolls are critical misses, and what a critical miss causes.

## Functional rules

### When it happens

1. In GemRB, a natural 1 misses. [EV-GEMRB-ATTACK]
2. In GemRB, this holds even against a helpless target, who would otherwise be hit automatically. Whether attacks on helpless targets can miss is an open question: see [CON-014](../../research/contradictions/CON-014.md). [EV-GJS-CRITMISSLATE]
3. Effects can widen the critical miss range. [EV-IESDP-OP301]
4. If a roll is in both critical ranges, the sources disagree: see [CON-007](../../research/contradictions/CON-007.md). IESDP says the hit wins. [EV-IESDP-OP301] In GemRB the miss wins. [EV-GEMRB-CRITMISS]
5. Player tests indicate that luck changes the effective roll, within 1 to 20, but not which natural rolls are critical misses. The question is tracked in [CON-002](../../research/contradictions/CON-002.md). [EV-FORUM-LUCKCRIT]

A miss that comes from the ordinary comparison of roll and AC is not a critical miss. In GemRB
a tie in that comparison misses, which is disputed: see
[CON-001](../../research/contradictions/CON-001.md). [EV-GEMRB-ATTACK]

### What it causes

6. An effect can cast a spell when its owner suffers a critical miss, or scores a critical hit. It may be limited to one weapon or one attack type. [EV-IESDP-OP361]
7. In GemRB, a party member's breakable melee weapon breaks on one critical miss in ten. Caveat: this applies only where the game enables breakable weapons. [EV-GJS-WEAPONBREAK]

## Decision tables

| Roll | IESDP | GemRB |
| --- | --- | --- |
| Only in the critical miss range | Critical miss | Critical miss |
| In both ranges | Critical hit | Critical miss |
| Only in the critical hit range | Critical hit | Critical hit |

[EV-IESDP-OP301, EV-GEMRB-CRITMISS, EV-GEMRB-ATTACK]

## Synthetic examples

- Suppose effects make 1 to 10 critical misses and 10 to 20 critical hits. Only a 10 is in both ranges. It hits by IESDP's rule and misses in GemRB. [EV-IESDP-OP301, EV-GEMRB-CRITMISS]
- With only a natural 1 as a critical miss, a d20 gives one in 20 attacks. A breakable weapon then breaks on 1/20 x 1/10 = 1 attack in 200 on average, in GemRB. [EV-GEMRB-ATTACK, EV-GJS-WEAPONBREAK]

## Experiment scenarios

[COMBAT-CRIT-002](../../scenarios/combat/COMBAT-CRIT-002.json) tests which range wins when they
overlap. It has not been executed.

## Version differences

Up to version 2.3, only the latest range-widening effect applies. From version 2.5 they stack.
[EV-IESDP-OP301] GemRB considers one critical-miss modifier only. [EV-GEMRB-CRITMISS]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-FORUM-LUCKCRIT | E1 | Player tests with screenshots indicate that luck changes the effective attack roll within 1 to 20, but not which natural rolls count as critical hits or misses. |
| EV-GEMRB-ATTACK | E2 | A natural 1 misses, the critical range hits, helpless targets are hit unless a critical decides first, and otherwise roll plus AC must strictly exceed the to-hit value. |
| EV-GEMRB-CRITMISS | E2 | When the critical hit and critical miss ranges overlap, the miss wins. Only one critical-miss modifier is considered. |
| EV-GJS-CRITMISSLATE | E2 | A natural 1 against a helpless target is still a critical miss, although the target would otherwise be hit automatically. |
| EV-GJS-WEAPONBREAK | E2 | If the attacker is a party member with a breakable melee weapon, a critical miss breaks it one time in ten. |
| EV-IESDP-OP301 | E1 | Effects can widen the critical hit and critical miss ranges. When the ranges overlap, the hit wins. Up to version 2.3 only the latest such effect applies; from version 2.5 they stack. |
| EV-IESDP-OP361 | E1 | Effects can cast a spell when their owner scores a critical hit or suffers a critical miss, optionally for one weapon or attack type only. |

## Unresolved questions

- Which critical range wins in BG2:EE, and does this depend on the version?
- Does a natural 1 miss a helpless target in BG2:EE?
- Does BG2:EE enable breakable weapons at all?
- Does a critical miss delay or cancel the attacker's remaining attacks?
- Does a spell triggered by a critical miss affect the attacker or the target?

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
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
