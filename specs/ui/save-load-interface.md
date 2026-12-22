# Save and load interface

## Metadata

- Specification ID: SPEC-UI-SAVE-LOAD-INTERFACE
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-SAVEAUTO, EV-GJS-SAVELIST, EV-GJS-SAVEORDER, EV-GJS-SAVEQUICK, EV-GJS-SAVEQUICKLOSS, EV-GJS-SAVEREFUSE

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers when saving is refused, automatic and quick saves, and the list of saved games.

## Functional rules

All rules here are known only from GemRB.

### Refusing to save

1. Saving is refused for any of the reasons in the table below. [EV-GJS-SAVEREFUSE]
2. If more than one reason applies, the player sees one message only. It is for the reason that comes first. [EV-GJS-SAVEORDER]

| Place in the order [EV-GJS-SAVEORDER] | Reason [EV-GJS-SAVEREFUSE] |
| --- | --- |
| 1 | a cutscene is playing |
| 2 | a shop is open |
| 3 | a conversation is going on |
| 4 | combat is going on |
| 5 | an area spell is active |
| 6 | the area is marked against saving |
| 7 | a party member is confused or otherwise out of control |
| 8 | a party member is in another area |
| 9 | an enemy is in sight |

### Automatic and quick saves

3. The game saves by itself before the whole party travels to another area. It does not do so if the destination forbids saving. [EV-GJS-SAVEAUTO]
4. Quick saves can be set to use several slots in turn. The pattern for deleting them keeps some old saves and not just the newest ones. [EV-GJS-SAVEQUICK]

### List of saved games

5. Each saved game is listed with its name, its date, a picture of the area and the portraits of the party. [EV-GJS-SAVELIST]
6. The player must confirm before a saved game is overwritten or deleted. [EV-GJS-SAVELIST]

## Known quirks

- In GemRB, a quick save that is refused can still cost the player an older quick save. The slots move on before the check for a refusal is made. [EV-GJS-SAVEQUICKLOSS]

## Synthetic examples

The situations are made up.

- The party is in combat in an area marked against saving. The message is about combat. [EV-GJS-SAVEORDER]
- A shop is open and a party member is confused. The message is about the shop. [EV-GJS-SAVEORDER]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-SAVEAUTO | E2 | The game saves by itself before the whole party travels to another area, unless the destination forbids saving. |
| EV-GJS-SAVELIST | E2 | The list of saved games shows a name, the date, a picture of the area and the portraits of the party. Overwriting and deleting ask for confirmation. |
| EV-GJS-SAVEORDER | E2 | When several reasons apply, only one message is shown. The order is cutscene, shop, conversation, combat, active area spell, area, a party member out of control, a party member in another area, and an enemy in sight. |
| EV-GJS-SAVEQUICK | E2 | Quick saves can be set to rotate through several slots. Older ones are deleted by a pattern that keeps some old saves, not only the newest. |
| EV-GJS-SAVEQUICKLOSS | E2 | In GemRB a quick save that is refused can still delete an older quick save, because the rotation comes before the check. |
| EV-GJS-SAVEREFUSE | E2 | Saving is refused in a cutscene, in a shop, in a conversation, in combat, while an area spell is active, in areas marked against saving, when a party member is confused or otherwise out of control or in another area, and when an enemy is in sight. |

## Unresolved questions

- Do the reasons for refusing a save also stop the automatic save before travel?
- How many quick save slots can be used, and which saves does the pattern keep?
- Does BG2:EE also lose an older quick save when a new one is refused?
- Can a game be loaded at any time, for example during a cutscene?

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
- **Decision tables**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
