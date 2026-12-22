# Pricing

## Metadata

- Specification ID: SPEC-INVENTORY-PRICING
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-BUYREP, EV-GJS-PRICEEX, EV-GJS-PRICEMIN, EV-GJS-REPMAX, EV-GJS-REPUTATIONUSE, EV-GJS-SELLDEPREC, EV-GJS-SELLREP

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers what a shop charges the party, what it pays the party, and how these prices are rounded.

## Functional rules

All rules here are known only from GemRB.

### Buying from a shop

1. The party's price depends on both reputation and charisma. [EV-GJS-BUYREP]
2. At a reputation of 1 or 2, BG2:EE shops ask ten times the normal price. [EV-GJS-REPMAX]

### Selling to a shop

3. What a shop pays is a percentage of the item's value. Every copy it already holds takes a fixed number of points off that percentage. Each shop has its own number. The percentage stops falling at 20% of the value. Gems, rings and amulets are exempt. [EV-GJS-SELLDEPREC]
4. Reputation and charisma are reported to have no influence on what the shop pays. This was read only in a summary and is weakly supported. [EV-GJS-SELLREP]

### Rounding

5. Percentages are combined with one another before they are applied. Only the final price is rounded, and it is rounded down. [EV-GJS-PRICEEX]
6. An item that has any value costs at least 1 gold. [EV-GJS-PRICEMIN]

### Reputation beyond prices

7. Reputation also influences reactions in dialogue, and whether paladins and rangers keep their class abilities. Killing innocents reduces it. [EV-GJS-REPUTATIONUSE]

## Mathematical formulas

For an item with a value above zero:

price = max(1, floor(value * combined percentage / 100))

How the single percentages are combined is not known. [EV-GJS-PRICEEX, EV-GJS-PRICEMIN]

Percentage of the value that a shop pays, except for gems, rings and amulets:

paid percentage = max(20, starting percentage - step * copies held) [EV-GJS-SELLDEPREC]

## Synthetic examples

The combined percentages below are made up.

| Value | Combined percentage | Before rounding | Price | Evidence |
| --- | --- | --- | --- | --- |
| 75 | 135% | 101.25 | 101 | EV-GJS-PRICEEX |
| 3 | 50% | 1.5 | 1 | EV-GJS-PRICEEX |
| 1 | 50% | 0.5 | 1, not 0 | EV-GJS-PRICEEX, EV-GJS-PRICEMIN |

An item with a normal price of 50 gold costs 500 gold at reputation 2. [EV-GJS-REPMAX]

A shop starts at 50% with a step of 10 points; both numbers are made up. The item has a value of 200 gold. [EV-GJS-SELLDEPREC]

| Copies held | Paid percentage | Shop pays |
| --- | --- | --- |
| 0 | 50% | 100 |
| 1 | 40% | 80 |
| 3 | 20% | 40 |
| 4 | 20%, not 10% | 40 |

For a gem of the same value this shop pays 100 gold in every row.

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-BUYREP | E2 | Shop prices charged to the party depend on reputation and on charisma. |
| EV-GJS-PRICEEX | E2 | Percentages are combined first and the final price is rounded down. |
| EV-GJS-PRICEMIN | E2 | An item that has a value never costs less than 1 gold. |
| EV-GJS-REPMAX | E2 | At reputation 1 or 2 BG2:EE shops charge ten times the normal price. |
| EV-GJS-REPUTATIONUSE | E2 | Reputation affects shop prices, reactions in dialogue and whether a paladin or ranger keeps the class's abilities. Killing innocents lowers it. |
| EV-GJS-SELLDEPREC | E2 | A shop pays a percentage of an item's value. For each one it already has, a step set for that shop is subtracted from the percentage, but it never falls below 20%. Gems, rings and amulets are not affected. |
| EV-GJS-SELLREP | E2 | The price a shop pays the party is reported without any reputation or charisma adjustment. |

## Unresolved questions

- Are the percentages multiplied together or added?
- What are the price factors for each reputation above 2 and for each charisma score?
- Whose charisma counts: the speaker's, the leader's or the best in the party?
- What starting percentages and steps do the shops in BG2:EE use, and does selling several copies at once lower the price between them?
- Do the minimum of 1 gold and rounding down also apply to what a shop pays?
- Does the price a shop pays really ignore reputation and charisma?

## Omitted sections

- **Terminology**: the facts collected so far do not cover it.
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
- **Decision tables**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
