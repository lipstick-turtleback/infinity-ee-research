# Reputation

## Metadata

- Specification ID: SPEC-CHARACTERS-REPUTATION
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-BUYREP, EV-GJS-REPMAX, EV-GJS-REPUTATION, EV-GJS-REPUTATIONUSE

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers the party's reputation: how it is stored, and what depends on it.

## Functional rules

All rules here are known only from GemRB. Rule 6 is a GemRB report about BG2:EE shops. None is confirmed by a run of BG2:EE.

1. Reputation belongs to the party as a whole, not to single characters. [EV-GJS-REPUTATION]
2. The highest reputation is 20. The value is stored to one tenth, but rules that use it drop the fraction. [EV-GJS-REPUTATION]
3. Killing innocents reduces reputation. [EV-GJS-REPUTATIONUSE]
4. Reputation influences how others react in dialogue. It also decides whether paladins and rangers keep the abilities of their class. [EV-GJS-REPUTATIONUSE]
5. The price the party pays in a shop depends on both reputation and charisma. [EV-GJS-BUYREP, EV-GJS-REPUTATIONUSE]
6. With a reputation of 1 or 2, BG2:EE shops ask ten times the normal price. [EV-GJS-REPMAX]

## Mathematical formulas

- reputation used by rules = floor(stored reputation) [EV-GJS-REPUTATION]
- shop price at reputation 1 or 2 = 10 × normal price [EV-GJS-REPMAX]

## Boundary conditions

- A stored value of 2.9 counts as 2, so the tenfold price applies. A stored value of 3.0 counts as 3, which is outside the recorded range for that price. [EV-GJS-REPUTATION, EV-GJS-REPMAX]

## Synthetic examples

- An item normally costs 150 gold. At stored reputation 1.5, the value used is 1 and the price is 1,500, before any charisma change. The 150 is an invented figure. [EV-GJS-REPUTATION, EV-GJS-REPMAX]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-BUYREP | E2 | Shop prices charged to the party depend on reputation and on charisma. |
| EV-GJS-REPMAX | E2 | At reputation 1 or 2 BG2:EE shops charge ten times the normal price. |
| EV-GJS-REPUTATION | E2 | Reputation ranges up to 20 and is kept to one decimal place, but rules use the whole number: 13.5 counts as 13. It applies to the whole party. |
| EV-GJS-REPUTATIONUSE | E2 | Reputation affects shop prices, reactions in dialogue and whether a paladin or ranger keeps the class's abilities. Killing innocents lowers it. |

## Unresolved questions

- What is the lowest possible reputation, and what do shops charge if it can be below 1?
- What is the price factor for each reputation above 2?
- How large is the charisma change, whose charisma counts, and does it still apply at the tenfold price?
- At what reputation do paladins and rangers lose their abilities, and can they get them back?
- How much reputation does killing an innocent cost, and does the loss depend on the current value?
- Does reputation change the price a shop pays when the party sells?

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
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
