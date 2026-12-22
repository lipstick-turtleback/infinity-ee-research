# Game state transitions

## Metadata

- Specification ID: SPEC-GAMEPLAY-GAME-STATE-TRANSITIONS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-CLOCKSAVE, EV-GJS-PAUSESCREENS, EV-GJS-SAVEAUTO, EV-GJS-SAVEREFUSE, EV-GJS-SAVESTATE

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers moves between play, paused screens and saved games: when saving is allowed, what a save keeps, and when the game pauses by itself. All rules are known only from GemRB.

## Preconditions

In GemRB, saving is refused in any of these cases [EV-GJS-SAVEREFUSE]:

- during a cutscene, a conversation, combat or a visit to a shop;
- while an area spell is active;
- in an area marked against saving;
- when a party member is in another area, confused or otherwise out of control;
- when an enemy is in sight.

## State transitions

| Event in GemRB | Result | Evidence |
| --- | --- | --- |
| Inventory, journal, record or spellbook screen opens | The game pauses | [EV-GJS-PAUSESCREENS] |
| That screen closes | The earlier state returns, paused or running | [EV-GJS-PAUSESCREENS] |
| A shop opens | The game pauses | [EV-GJS-PAUSESCREENS] |
| The whole party is about to travel to another area | The game saves first, unless the destination forbids saving | [EV-GJS-SAVEAUTO] |

## Functional rules

1. In GemRB, a save keeps the party, experience, gold, items, game time, journal and script variables. It also keeps the changed state of visited areas and shops. [EV-GJS-SAVESTATE]
2. In GemRB, effects of worn items are worked out again after loading. [EV-GJS-SAVESTATE]
3. In GemRB, a save stores the game clock in whole seconds. Up to 14 ticks are lost on saving. [EV-GJS-CLOCKSAVE]

## Synthetic examples

The states are made up.

- The player has already paused and opens the journal. When it closes, the game is still paused. [EV-GJS-PAUSESCREENS]
- The clock is 10 ticks past a whole second at the moment of saving. The loaded game starts 10 ticks earlier. [EV-GJS-CLOCKSAVE]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-CLOCKSAVE | E2 | Saved games store the game clock in whole seconds, so up to 14 ticks are lost on saving. |
| EV-GJS-PAUSESCREENS | E2 | Opening the inventory, journal, record or spellbook screens pauses the game, and closing them restores the earlier state. Shops pause too. |
| EV-GJS-SAVEAUTO | E2 | The game saves by itself before the whole party travels to another area, unless the destination forbids saving. |
| EV-GJS-SAVEREFUSE | E2 | Saving is refused in a cutscene, in a shop, in a conversation, in combat, while an area spell is active, in areas marked against saving, when a party member is confused or otherwise out of control or in another area, and when an enemy is in sight. |
| EV-GJS-SAVESTATE | E2 | A saved game keeps the party, experience, gold, items, game time, journal and script variables, and the changed state of visited areas and shops. Effects of worn items are worked out again after loading. |

## Unresolved questions

- Does the automatic save obey the same refusals as a save by the player?
- What happens to unfinished actions, projectiles and running effects when a game is saved?
- Does a loaded game start paused?
- Does closing a shop restore the earlier state, as closing the other screens does?
- How near must an enemy be, and to whom must it be visible, to refuse a save?
- Does BG2:EE lose the same ticks on saving?

## Omitted sections

- **Terminology**: the facts collected so far do not cover it.
- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Mathematical formulas**: the facts collected so far do not cover it.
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
