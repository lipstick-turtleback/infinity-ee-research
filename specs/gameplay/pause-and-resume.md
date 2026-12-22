# Pause and resume

## Metadata

- Specification ID: SPEC-GAMEPLAY-PAUSE-AND-RESUME
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-DLGFREEZE, EV-GJS-FOGAUTOPAUSE, EV-GJS-PAUSEAUTO, EV-GJS-PAUSEAUTOENEMY, EV-GJS-PAUSEDIALOG, EV-GJS-PAUSEFREEZE, EV-GJS-PAUSEGREY, EV-GJS-PAUSEORDERS, EV-GJS-PAUSEREFUSE, EV-GJS-PAUSESCREENS

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers what pausing stops, what the player can still do, and which events pause or resume the game.

## Functional rules

All rules here are known only from GemRB. None has been confirmed in BG2:EE.

### While paused

1. Game time, scripts, effects, movement, projectiles and weather all stand still. [EV-GJS-PAUSEFREEZE]
2. The player may still give orders. Characters act on them once the game resumes. This is a conclusion from the reported freezing of actions and needs checking in play. [EV-GJS-PAUSEORDERS]
3. In the Enhanced Editions the scenery loses its colour and creatures keep theirs. [EV-GJS-PAUSEGREY]

### Pausing by the player

4. The player cannot pause while a cutscene or a conversation is running. [EV-GJS-PAUSEREFUSE]

### Screens and conversations

5. Opening the inventory, journal, record or spellbook screen pauses the game. Closing it brings back whatever state held before, paused or running. Shops pause the game as well. [EV-GJS-PAUSESCREENS]
6. An open conversation in BG2:EE halts the game world. This was read from settings in the conversation files, not seen in play. [EV-GJS-DLGFREEZE]
7. When a conversation ends in GemRB, a pause that was in force before it is lifted. [EV-GJS-PAUSEDIALOG]

### Automatic pause

8. The player can choose events that pause the game by themselves: [EV-GJS-PAUSEAUTO]
   - about a character: being attacked, being hit, being badly wounded, dying;
   - about fighting: weapon unusable, target gone, end of a round;
   - about surroundings and magic: enemy sighted, trap found, spell cast.
9. The sighting event fires when an enemy comes into view. [EV-GJS-FOGAUTOPAUSE] It needs a view that was free of enemies beforehand, and each enemy can cause it only once. [EV-GJS-PAUSEAUTOENEMY]

## Decision tables

What follows when something closes in GemRB:

| Closed | State before opening | State after | Evidence |
| --- | --- | --- | --- |
| Inventory, journal, record or spellbook | paused | paused | EV-GJS-PAUSESCREENS |
| Inventory, journal, record or spellbook | running | running | EV-GJS-PAUSESCREENS |
| Conversation | paused | running | EV-GJS-PAUSEDIALOG |

## Synthetic examples

Enemy A walks into an empty view and the game pauses. Enemy B arrives while A is still visible: no pause. Both leave and A returns: no pause, because A has already caused one. [EV-GJS-PAUSEAUTOENEMY]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-DLGFREEZE | E2 | Conversations in BG2:EE stop the game world while they are open. |
| EV-GJS-FOGAUTOPAUSE | E2 | The game can pause automatically when an enemy comes into sight. |
| EV-GJS-PAUSEAUTO | E2 | Automatic pause can be set for: weapon unusable, attacked, hit, badly wounded, dead, target gone, end of round, enemy sighted, spell cast and trap found. |
| EV-GJS-PAUSEAUTOENEMY | E2 | Automatic pause on seeing an enemy happens only when no enemy was in view before, and once for each enemy. |
| EV-GJS-PAUSEDIALOG | E2 | In GemRB the end of a conversation clears an earlier pause. |
| EV-GJS-PAUSEFREEZE | E2 | While paused, game time, scripts, effects, movement, projectiles and weather do not advance. |
| EV-GJS-PAUSEGREY | E2 | In the Enhanced Editions the scenery turns grey while paused, but creatures keep their colours. |
| EV-GJS-PAUSEORDERS | E2 | The player can give orders while the game is paused. They are carried out after it resumes. |
| EV-GJS-PAUSEREFUSE | E2 | The player cannot pause during a cutscene or a conversation. |
| EV-GJS-PAUSESCREENS | E2 | Opening the inventory, journal, record or spellbook screens pauses the game, and closing them restores the earlier state. Shops pause too. |

## Unresolved questions

- Does the end of a conversation also lift an earlier pause in BG2:EE?
- Does closing a shop restore the earlier state, as the other screens do?
- Can a new order replace one given earlier in the same pause?
- How badly must a character be wounded to cause an automatic pause?
- Is an enemy that arrived while another was in view able to cause a pause later?
- Which automatic pauses are switched on in a new game?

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
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
