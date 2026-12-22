# Enemy AI

## Metadata

- Specification ID: SPEC-AI-ENEMY-AI
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-SCRIPTNEUTRAL, EV-GJS-ACTORWAKE, EV-GJS-SCRIPTTICK, EV-IESDP-OP293

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers when creatures outside the party run their scripts: how often, and what changes when they are off screen. It does not cover what those scripts decide.

## Functional rules

1. In GemRB, each creature evaluates its scripts once every 16 ticks, a little over a second. Creatures take turns, so they do not all do it on the same tick. [EV-GJS-SCRIPTTICK]
2. In GemRB, an inactive creature starts to act when it comes into the player's view. [EV-GJS-ACTORWAKE]
3. According to IESDP, in the Enhanced Editions a creature that is off screen and out of combat runs its scripts at about a third or a quarter of the usual rate. An effect can switch this off. [EV-IESDP-OP293]
   - Caveat: the source says that such creatures also seem to move at half speed. It is not certain of this.
4. In GemRB, a creature that is neither with the party nor hostile runs no scripts while it is off screen or in unexplored ground, unless it is marked to do so. [EV-GEMRB-SCRIPTNEUTRAL]
5. Rules 3 and 4 disagree about neutral creatures: IESDP describes a slower rate, GemRB none at all. This is open as [CON-017](../../research/contradictions/CON-017.md). [EV-IESDP-OP293, EV-GEMRB-SCRIPTNEUTRAL]

## Timing behaviour

If the usual rate is the one in GemRB, the IESDP reduction gives these approximate intervals. This joins facts from two sources, so it is an estimate. [EV-GJS-SCRIPTTICK, EV-IESDP-OP293]

| Rate | Ticks between evaluations |
| --- | --- |
| Usual | 16 |
| One third | 48 |
| One quarter | 64 |

## Decision tables

A neutral creature that is out of combat, with no effect or mark that changes the rule:

| Position | IESDP [EV-IESDP-OP293] | GemRB [EV-GEMRB-SCRIPTNEUTRAL, EV-GJS-SCRIPTTICK] |
| --- | --- | --- |
| On screen, explored ground | Usual rate | Every 16 ticks |
| Off screen | A third or a quarter of the usual rate | No scripts |

## Experiment scenarios

- [AI-OFFSCREEN-001](../../scenarios/ai/AI-OFFSCREEN-001.json) asks whether neutral creatures run scripts off screen. The competing answers are: slower for every allegiance, not at all for neutral creatures, or at the usual rate. It has not been executed.

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-SCRIPTNEUTRAL | E2 | In GemRB, creatures that are neither with the party nor hostile do not run scripts while off screen or in unexplored ground, unless marked to do so. |
| EV-GJS-ACTORWAKE | E2 | A creature that is not active starts to act when it comes into the player's view. |
| EV-GJS-SCRIPTTICK | E2 | Each creature evaluates its scripts once every 16 ticks, a little over a second. Creatures take turns, so they do not all do it on the same tick. |
| EV-IESDP-OP293 | E1 | In the Enhanced Editions, creatures off screen and out of combat run their scripts at about a third or a quarter of the usual rate. They also seem to move at half speed. An effect can switch this off. |

## Unresolved questions

- Do neutral creatures run scripts off screen in BG2:EE?
- Is the reduced rate a third or a quarter, and what decides between them?
- Do off-screen creatures really move at half speed?
- What makes a creature inactive, and does it become inactive again when it leaves view?
- Does a hostile creature off screen and out of combat also run slowly in GemRB?

## Omitted sections

- **Terminology**: the facts collected so far do not cover it.
- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
- **State transitions**: the facts collected so far do not cover it.
- **Mathematical formulas**: the facts collected so far do not cover it.
- **Evaluation order**: the facts collected so far do not cover it.
- **Boundary conditions**: the facts collected so far do not cover it.
- **Special cases**: the facts collected so far do not cover it.
- **Known quirks**: the facts collected so far do not cover it.
- **Synthetic examples**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
