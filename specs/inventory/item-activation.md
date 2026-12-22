# Item activation

## Metadata

- Specification ID: SPEC-INVENTORY-ITEM-ACTIVATION
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-USEANY, EV-GJS-USEDEPLETE, EV-GJS-USEFAIL, EV-GJS-USEMULTI, EV-GJS-USEREST

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers using an item that has charges: when a charge is spent, what happens at the last one, and when charges return.

## Terminology

- **Waiting time**: the pause that a creature must leave after a recent spell or use of an item. [EV-GJS-USEFAIL, EV-GJS-USEMULTI]

## Functional rules

All rules here are known only from GemRB. They are not confirmed BG2:EE behaviour.

### Spending a charge

1. If the user turns out to be unable to use the item, the charge is spent all the same. [EV-GJS-USEFAIL]
2. If the user is held, or must still wait after a recent spell, no charge is spent. [EV-GJS-USEFAIL]
3. An item that asks for several targets spends one charge for the whole use. The charge goes, and the waiting time starts, only when the last target is given. [EV-GJS-USEMULTI]
4. Cursed, stolen and unidentified items can be used up like any others. [EV-GJS-USEANY]
   - Caveat: limits on using unidentified items in BG2:EE need a check.

### The last charge and recharging

5. The item itself decides what happens when its last charge is used. The table below gives the four outcomes. An emptied item can therefore stay with its owner until it recharges. [EV-GJS-USEDEPLETE]
6. Using an item never restores charges. Rest refills items that are marked for daily recharge. [EV-GJS-USEREST]

## Decision tables

| Outcome set by the item | After the last charge |
| --- | --- |
| Kept | the item stays |
| Destroyed with a message | the item is gone and the player is told |
| Destroyed without a message | the item is gone and the player is not told |
| Kept until it recharges | the item stays, empty, and can be refilled |

[EV-GJS-USEDEPLETE]

## Synthetic examples

A made-up item has 2 charges and asks for three targets.

- After the first and second targets it still has 2 charges. After the third it has 1. [EV-GJS-USEMULTI]
- If its owner is held when the use is attempted, it still has 2 charges. [EV-GJS-USEFAIL]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-USEANY | E2 | Cursed, stolen and unidentified items can be used up like any others. |
| EV-GJS-USEDEPLETE | E2 | What happens when an item's last charge is used depends on the item: it stays, it is destroyed with a message, it is destroyed without a message, or it is kept, empty, until it recharges. |
| EV-GJS-USEFAIL | E2 | If the user turns out to be unable to use the item, the charge is still spent. If the user is held, or must wait after a recent spell, no charge is spent. |
| EV-GJS-USEMULTI | E2 | An item that asks for several targets spends its charge and starts the waiting time only with the last one. |
| EV-GJS-USEREST | E2 | Using an item never restores charges. Resting refills items marked for daily recharge. |

## Unresolved questions

- What makes a user unable to use an item, and at what moment is this found out?
- If a use with several targets is cancelled before the last one, is everything undone?
- How does an item that simply stays differ from one that is kept until it recharges? Can the first ever be refilled?
- Does an item recharge only through rest, or also when a day passes without rest?
- Does recharging restore all charges or only some?
- Can an unidentified item be used at all in BG2:EE?

## Omitted sections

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
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
