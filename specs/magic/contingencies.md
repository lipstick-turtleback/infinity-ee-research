# Contingencies

## Metadata

- Specification ID: SPEC-MAGIC-CONTINGENCIES
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-CONTCAST, EV-GJS-CONTCONDS, EV-GJS-CONTEDIT, EV-GJS-CONTFAR, EV-GJS-CONTMAX, EV-GJS-CONTONCE, EV-GJS-CONTROUND, EV-GJS-CONTSPEND, EV-GJS-FIREWHEN, EV-GJS-SURGEEXEMPT

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers spells stored in advance and released when a chosen condition becomes true. All rules here are known only from GemRB and are not confirmed for BG2:EE.

## Terminology

- **Setup spell**: the spell that creates the contingency.
- **Stored spell**: a spell placed inside the contingency.
- **Standing response**: an effect that answers a condition repeatedly, as Fire Shield does.

## State transitions

| State | Event | Next state |
| --- | --- | --- |
| None | Setup completed | Armed, stored spells already spent [EV-GJS-CONTEDIT, EV-GJS-CONTSPEND] |
| Armed | Condition tested and not met | Armed [EV-GJS-CONTEDIT] |
| Armed | Condition tested and met | None, stored spells released [EV-GJS-CONTEDIT, EV-GJS-CONTONCE] |

## Functional rules

### Setup

1. A contingency holds the spells chosen by its owner together with one condition. [EV-GJS-CONTEDIT]
2. One creature cannot have two contingencies made by the same setup spell. [EV-GJS-CONTEDIT]
3. The memorised copies of the stored spells are spent at setup, not at release. The same is true of sequencers. [EV-GJS-CONTSPEND]
4. The data format allows up to four stored spells. [EV-GJS-CONTMAX]
   - Caveat: each named setup spell has its own limit in the game's data. Those limits were not recorded.
5. Setting up a contingency never causes a wild surge. The same exemption covers sequencers, familiars and high-level abilities. [EV-GJS-SURGEEXEMPT]

### Trigger

6. How often the condition is tested depends on the kind of contingency. Some are tested once a round and others all the time. [EV-GJS-CONTROUND]
7. The known conditions fall into these groups [EV-GJS-CONTCONDS]:
   - combat: being attacked, being hit, taking damage
   - enemies: one is seen, or one is within a set distance
   - state: being helpless, being poisoned
   - hit points: below 1/2, 1/4 or 1/10 of the maximum

   The source gives these as examples, so the list may be incomplete.

### Release

8. All stored spells are released together. They take no casting time and cannot be interrupted. [EV-GJS-CONTCAST]
9. When the condition is a hit, the distance to the attacker is compared with each spell's range. A spell that cannot reach fails and a message is shown. [EV-GJS-CONTFAR]
10. Releasing its spells uses the contingency up. [EV-GJS-CONTONCE]

## Special cases

A standing response uses the same sort of condition but is not used up. It answers each time the condition is met, for as long as the effect lasts. [EV-GJS-FIREWHEN]

## Synthetic examples

A creature has a maximum of 40 hit points. "Below" excludes the exact fraction. [EV-GJS-CONTCONDS]

| Condition | Fraction of 40 | Highest hit points that meet it |
| --- | --- | --- |
| Below 1/2 | 20 | 19 |
| Below 1/4 | 10 | 9 |
| Below 1/10 | 4 | 3 |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-CONTCAST | E2 | Stored spells are released together, at once and without casting time. They cannot be interrupted. |
| EV-GJS-CONTCONDS | E2 | Conditions include: being hit, being attacked, taking damage, seeing an enemy, an enemy within a given distance, being helpless or poisoned, and hit points below one half, one quarter or one tenth of the maximum. |
| EV-GJS-CONTEDIT | E2 | A contingency stores chosen spells and a condition, and releases them when the condition is met. A creature can hold only one contingency from the same spell. |
| EV-GJS-CONTFAR | E2 | A contingency that answers a hit checks that the attacker is within the spell's range. A spell out of range fails with a message. |
| EV-GJS-CONTMAX | E2 | The data format has room for four stored spells. |
| EV-GJS-CONTONCE | E2 | A contingency is used up when it releases its spells. |
| EV-GJS-CONTROUND | E2 | Conditions are tested once a round for some contingency kinds and continuously for others. |
| EV-GJS-CONTSPEND | E2 | Memorized spells placed in a contingency or sequencer are spent when it is set up. |
| EV-GJS-FIREWHEN | E2 | Effects like Fire Shield use the same kind of condition as a contingency but are not used up: they answer every time the condition is met while they last. |
| EV-GJS-SURGEEXEMPT | E2 | High-level abilities and spells that set up contingencies, sequencers and familiars never surge. |

## Unresolved questions

- Which contingencies are tested once a round, and which continuously?
- How many spells, and of what levels, can each named setup spell store?
- Is a second contingency from the same setup spell refused, or does it replace the first?
- If the condition is already true at setup, are the spells released at once?
- Who becomes the target when the condition names no attacker, as with low hit points?
- Is the contingency still used up when every stored spell fails for being out of range?

## Omitted sections

- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
- **Mathematical formulas**: the facts collected so far do not cover it.
- **Evaluation order**: the facts collected so far do not cover it.
- **Timing behaviour**: the facts collected so far do not cover it.
- **Boundary conditions**: the facts collected so far do not cover it.
- **Known quirks**: the facts collected so far do not cover it.
- **Decision tables**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
