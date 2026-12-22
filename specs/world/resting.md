# Resting

## Metadata

- Specification ID: SPEC-WORLD-RESTING
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRBDOC-RESTMOV, EV-GEMRBDOC-SPLSPEC, EV-GJS-RECHARGE, EV-GJS-RESTBLOCK, EV-GJS-RESTDREAM, EV-GJS-RESTHEALCAST, EV-GJS-RESTHEALFIELD, EV-GJS-RESTINT, EV-GJS-RESTINTHOUR, EV-GJS-RESTINTONCE, EV-GJS-RESTPARTIAL, EV-GJS-RESTPAYFIRST, EV-GJS-RESTRANGE, EV-GJS-RESTSPELLS, EV-IESDP-TIMERS

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification describes when the party may rest, what a full or interrupted rest restores, and how rest can be interrupted.

## Terminology

- **Full rest**: 8 hours of game time without interruption.
- **Base healing**: the hit points a full rest restores to a character, before any healing spells.

## Preconditions

In GemRB, a rest is refused if any of these is true:

| Reason | Detail | Evidence |
| --- | --- | --- |
| Enemies near | a hostile creature within 400 pixels | [EV-GJS-RESTBLOCK, EV-GJS-RESTRANGE] |
| Combat | the party is fighting | [EV-GJS-RESTRANGE] |
| Party scattered | a member more than 400 pixels from the leader | [EV-GJS-RESTBLOCK, EV-GJS-RESTRANGE] |
| Member not under control | none given | [EV-GJS-RESTBLOCK] |
| Area forbids rest | none given | [EV-GJS-RESTBLOCK] |

## Functional rules

Rules 1 to 14 are known only from GemRB, except where another source is named.

### Full rest

1. All memorised spells become ready again. Fatigue and intoxication are removed. [EV-GJS-RESTSPELLS]
2. Items that recharge daily regain their charges. Only items marked for this do so. [EV-GJS-RESTSPELLS, EV-GJS-RECHARGE]
3. Base healing outdoors is 1 hit point. [EV-GJS-RESTHEALFIELD]
4. Base healing at an inn is 1, 2, 3 or 4 hit points. The cheapest room gives 1 and the dearest gives 4. [EV-GJS-RESTHEALFIELD]
5. An inn is paid before the rest begins. [EV-GJS-RESTPAYFIRST]

### Interrupted rest

6. Spells are not restored and fatigue is not removed. [EV-GJS-RESTPARTIAL]
7. Healing is in proportion to the hours slept, but never less than 1 hit point if any time was slept. [EV-GJS-RESTPARTIAL]
8. An area can list creatures that interrupt rest, with one chance for day (07:00 to 20:59) and one for night. [EV-GJS-RESTINT]
9. How often that chance is tested is disputed; see [CON-015](../../research/contradictions/CON-015.md). GemRB tests once for each rest. [EV-GJS-RESTINTONCE] Community format documentation labels the value as a chance for each hour. [EV-GJS-RESTINTHOUR] Caveat: this second reading is second-hand. It comes from a description of labels used by IESDP and a resource editor, not from a test. [EV-GJS-RESTINTHOUR]

### Spells and events during rest

10. If the matching option is on, healing spells are cast on injured members, starting with the most injured. The party keeps resting until all are healed. [EV-GJS-RESTHEALCAST]
11. Some spells have a property that makes them cast automatically on rest. The same source lists other spell properties, for silence and wild surges, which do not concern rest. [EV-GEMRBDOC-SPLSPEC]
12. A rest can show a dream linked to the story chapter. It may grant an ability, and which one depends on reputation. [EV-GJS-RESTDREAM]
13. The rest movie depends on the type of area. [EV-GEMRBDOC-RESTMOV]
14. A day or night movie also depends on the type of area, and the change itself happens only in areas flagged for it. [EV-GEMRBDOC-RESTMOV]

## Mathematical formulas

For a rest of `hours` greater than 0 and at most 8 [EV-GJS-RESTHEALFIELD, EV-GJS-RESTPARTIAL]:

    healing = max(1, base healing * hours / 8)

How a fraction is rounded is not known.

## Timing behaviour

- Game time moves forward during a rest; real time does not. [EV-IESDP-TIMERS]
- Time is counted at 15 ticks per second. The same IESDP source gives a round as 6 seconds, which is 90 ticks, but a combat round as 100 ticks. Effects measured in rounds may therefore end at different points of a rest under each reading. See [CON-005](../../research/contradictions/CON-005.md). [EV-IESDP-TIMERS]

## Synthetic examples

Healing, with made-up numbers of hours slept. [EV-GJS-RESTHEALFIELD, EV-GJS-RESTPARTIAL]

| Place | Base healing | Hours slept | Healing | Spells restored |
| --- | --- | --- | --- | --- |
| Outdoors | 1 | 8 | 1 | yes |
| Outdoors | 1 | 3 | 1 (the minimum) | no |
| Dearest inn room | 4 | 8 | 4 | yes |
| Dearest inn room | 4 | 4 | 2 | no |
| Dearest inn room | 4 | 1 | 1 (the minimum) | no |

The last column rests on [EV-GJS-RESTSPELLS, EV-GJS-RESTPARTIAL].

Interruption at a 30% chance over 8 hours, under the two readings in [CON-015](../../research/contradictions/CON-015.md):

- One test for the rest: 30%. [EV-GJS-RESTINTONCE]
- A separate test each hour: 1 - 0.7^8, about 94%. [EV-GJS-RESTINTHOUR]

## Experiment scenarios

- [WORLD-REST-001](../../scenarios/world/WORLD-REST-001.json) asks whether one test decides if a rest is interrupted, or each hour is tested separately. It has not been executed. [EV-GJS-RESTINTONCE, EV-GJS-RESTINTHOUR]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRBDOC-RESTMOV | E2 | Rest and day/night movies depend on area type. Day/night changes occur only in areas flagged for them. |
| EV-GEMRBDOC-SPLSPEC | E2 | Some spells have special properties: usable while silenced, excluded during wild surges, or cast automatically on rest. |
| EV-GJS-RECHARGE | E2 | Only items marked for it recharge during rest. |
| EV-GJS-RESTBLOCK | E2 | Resting is refused when enemies are near, when the party is scattered, when a member is not under control, or where the area does not allow it. |
| EV-GJS-RESTDREAM | E2 | A rest can show a dream and may grant an ability that depends on reputation, tied to the story chapter. |
| EV-GJS-RESTHEALCAST | E2 | With the matching option on, healing spells are cast on injured members during rest, the most injured first, and rest repeats until everyone is healed. |
| EV-GJS-RESTHEALFIELD | E2 | Resting outdoors heals 1 hit point for 8 hours. An inn heals 1, 2, 3 or 4 points depending on the room, cheapest first. |
| EV-GJS-RESTINT | E2 | An area can define creatures that interrupt rest, with separate chances for day and night. The day chance applies from 07:00 to 20:59. |
| EV-GJS-RESTINTHOUR | E2 | Community format documentation labels the interruption chances as chances for each hour. With a separate test every hour, 30% would interrupt about 94% of 8-hour rests. |
| EV-GJS-RESTINTONCE | E2 | GemRB tests for interruption once for each rest. At a chance of 30%, a rest is interrupted 30% of the time. |
| EV-GJS-RESTPARTIAL | E2 | An interrupted rest does not restore spells or fatigue. It still heals in proportion to the hours slept, at least 1 point if any time was slept. |
| EV-GJS-RESTPAYFIRST | E2 | An inn takes payment before the rest begins. |
| EV-GJS-RESTRANGE | E2 | GemRB refuses rest if a member is more than 400 pixels from the leader or a hostile creature is within 400 pixels, and also during combat. |
| EV-GJS-RESTSPELLS | E2 | A full rest of 8 hours makes all memorized spells ready, recharges items that recharge daily, and removes fatigue and intoxication. |
| EV-IESDP-TIMERS | E1 | Time is counted at 15 ticks per second. A BG2 round is described as 6 seconds, but a combat round as 100 ticks. Game time advances during rest; real time does not. |

## Unresolved questions

- Does BG2:EE test for interruption once or every hour ([CON-015](../../research/contradictions/CON-015.md))? If once, how is the hour of interruption chosen?
- How is partial healing rounded when it is not a whole number?
- Does an interrupted rest recharge items or remove intoxication?
- Does each repeated rest under the healing option carry its own chance of interruption, and is there a limit on repeats?
- Is the inn's payment returned if the rest is refused or interrupted?
- Which conditions make a member "not under control"?

## Omitted sections

- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **State transitions**: the facts collected so far do not cover it.
- **Evaluation order**: the facts collected so far do not cover it.
- **Boundary conditions**: the facts collected so far do not cover it.
- **Special cases**: the facts collected so far do not cover it.
- **Known quirks**: the facts collected so far do not cover it.
- **Decision tables**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
