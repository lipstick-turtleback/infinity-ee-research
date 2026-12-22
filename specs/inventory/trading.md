# Trading

## Metadata

- Specification ID: SPEC-INVENTORY-TRADING
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-DONATE, EV-GJS-DRINK, EV-GJS-SHOPSTEAL, EV-GJS-STEALSELL, EV-GJS-TEMPLERAISE

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers services and events in shops, inns and temples: refusing goods, stealing, drinking, raising the dead and donations. Item prices belong to the pricing specification.

## Functional rules

All rules here are known only from GemRB.

1. A shop may turn down stolen goods, critical items, and items of a kind it does not trade in. [EV-GJS-STEALSELL]
2. A theft from a shop works when the thief's skill is higher than a roll of 1 to 100 added to the shop's own difficulty. A failed theft closes the shop. The game may define further consequences. [EV-GJS-SHOPSTEAL]
3. Each drink at an inn raises the drinker's intoxication and may bring out a rumour. An inn stops serving a character whose intoxication is above 80. [EV-GJS-DRINK]
4. In a temple, Raise Dead costs more the higher the level of the dead character. Resurrection costs one and a half times the price of Raise Dead. [EV-GJS-TEMPLERAISE]
5. The more gold is donated to a temple, the likelier a rumour becomes. The chance can reach 100%. [EV-GJS-DONATE]

## Mathematical formulas

- theft works when skill > roll + shop difficulty [EV-GJS-SHOPSTEAL]
- chance of theft in percent = min(100, max(0, skill - shop difficulty - 1)), if each roll is equally likely [EV-GJS-SHOPSTEAL]
- Resurrection price = 1.5 * Raise Dead price [EV-GJS-TEMPLERAISE]

## Boundary conditions

- Intoxication of exactly 80 still gets a drink. At 81 service is refused. [EV-GJS-DRINK]
- A tie between skill and the total fails. A skill no more than 1 above the shop's difficulty can never succeed. [EV-GJS-SHOPSTEAL]

## Synthetic examples

- Skill 60, shop difficulty 20. A roll of 39 gives 59 and the theft works. A roll of 40 gives 60 and it fails. The chance is 39%. [EV-GJS-SHOPSTEAL]
- If Raise Dead costs 200 gold for a certain character, Resurrection costs 300 gold. [EV-GJS-TEMPLERAISE]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-DONATE | E2 | A larger temple donation gives a better chance of hearing a rumour, up to 100%. |
| EV-GJS-DRINK | E2 | An inn refuses to serve a character whose intoxication is over 80. A drink adds to intoxication and can bring out a rumour. |
| EV-GJS-SHOPSTEAL | E2 | Stealing from a shop succeeds when the skill is greater than 1d100 plus the shop's own difficulty. Failure closes the shop and may have consequences set by the game. |
| EV-GJS-STEALSELL | E2 | Shops can refuse stolen goods, critical items and kinds of items they do not deal in. |
| EV-GJS-TEMPLERAISE | E2 | In temples the price of Raise Dead rises with the level of the dead character. Resurrection costs 150% of that. |

## Unresolved questions

- What happens after a failed theft, and does the shop open again?
- Does each item stolen need its own roll?
- How much does one drink add to intoxication, how fast does it wear off, and what does it do?
- What is the price of Raise Dead for each level, and how is one and a half times an odd price rounded?
- How does the size of a donation translate into a chance, and does it affect reputation?
- What makes an item critical?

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
