# Fatigue

## Metadata

- Specification ID: SPEC-CHARACTERS-FATIGUE
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-FATIGUE4H, EV-GJS-FATIGUECOMPLAIN, EV-GJS-FATIGUECON, EV-GJS-FATIGUEJUMP, EV-GJS-LUCKSOURCE

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how party members become tired, how constitution softens this, and what tiredness does to them.

## Terminology

- **Raw fatigue**: the points gathered through time without rest.
- **Effective fatigue**: raw fatigue after the constitution adjustment.

## Functional rules

All rules here are known only from GemRB. None is confirmed for BG2:EE.

1. A party member who does not rest gains 1 point of fatigue per four game hours. [EV-GJS-FATIGUE4H]
2. Time spent in dialogue or in a cutscene adds none. [EV-GJS-FATIGUE4H]
3. Time that a script skips by moving the clock forward adds none either. [EV-GJS-FATIGUEJUMP]
4. High constitution reduces effective fatigue, but not below zero. Very low constitution increases it. [EV-GJS-FATIGUECON]
5. Fatigue lowers luck. Intoxication does so too. [EV-GJS-LUCKSOURCE]
6. From the point where fatigue lowers luck, the character carries a fatigue icon and complains from time to time. [EV-GJS-FATIGUECOMPLAIN]
7. The party is never forced to rest, however tired it is. [EV-GJS-FATIGUECOMPLAIN]

## Mathematical formulas

For constitution 7 to 20 [EV-GJS-FATIGUECON]:

- effective fatigue = max(0, raw fatigue - constitution reduction)

## Decision tables

Reported constitution reductions [EV-GJS-FATIGUECON]:

| Constitution | Reduction |
| --- | --- |
| Very low | Fatigue is increased; the amount is not recorded |
| 7 to 14 | 0 |
| 15 to 16 | 1 |
| 17 to 18 | 2 |
| 19 to 20 | 3 |

## Synthetic examples

Each character starts with no fatigue.

- After 12 counted hours, raw fatigue is 3. Effective fatigue is 3 with constitution 10, 2 with constitution 16 and 0 with constitution 19. [EV-GJS-FATIGUE4H, EV-GJS-FATIGUECON]
- After 4 counted hours, raw fatigue is 1. With constitution 18 the result would be -1, so effective fatigue is 0. [EV-GJS-FATIGUE4H, EV-GJS-FATIGUECON]
- A party travels for 4 hours, then a script moves the clock on by 8. Only the first 4 hours count, so raw fatigue is 1. [EV-GJS-FATIGUE4H, EV-GJS-FATIGUEJUMP]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-FATIGUE4H | E2 | Party members gain one point of fatigue for every four game hours without rest. Dialogue and cutscenes do not add fatigue. |
| EV-GJS-FATIGUECOMPLAIN | E2 | Once fatigue lowers luck, the character shows a fatigue icon and complains at intervals. There is no point at which the party is forced to rest. |
| EV-GJS-FATIGUECON | E2 | High constitution lowers effective fatigue, never below zero. Reported adjustments are none for 7 to 14, 1 for 15 to 16, 2 for 17 to 18 and 3 for 19 to 20. Very low constitution raises it. |
| EV-GJS-FATIGUEJUMP | E2 | When a script moves the clock forward, that skipped time does not count toward fatigue. |
| EV-GJS-LUCKSOURCE | E2 | Fatigue and intoxication lower luck. |

## Unresolved questions

- How much luck is lost at each level of fatigue, and at what value does the loss begin?
- How much does resting remove, and does an interrupted rest remove any?
- What are the adjustments for constitution below 7 and above 20?
- How often does a tired character complain?
- Does travel between areas add fatigue at the normal rate?
- How does the luck loss from intoxication combine with the loss from fatigue?

## Omitted sections

- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
- **State transitions**: the facts collected so far do not cover it.
- **Evaluation order**: the facts collected so far do not cover it.
- **Timing behaviour**: the facts collected so far do not cover it.
- **Boundary conditions**: the facts collected so far do not cover it.
- **Special cases**: the facts collected so far do not cover it.
- **Known quirks**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
