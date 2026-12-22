# User interface research

Describe what each part of the interface *does*. Do not record screen coordinates,
textures, fonts, artwork or decoration: the future interface has its own design.

Nothing has been researched yet. IESDP and GemRB say little about interaction behaviour,
so this area depends mostly on observing the game.

## Answer for every component

Purpose; available actions; input events; preconditions; state changes; when it is
disabled; selection and focus; keyboard use; cancelling; behaviour while paused; effect on
the simulation; data needed from the engine; commands sent to the engine; feedback; edge
cases; what is saved.

## Starting hypothesis for issuing a command

```text
IDLE -> CHARACTER_SELECTED -> ACTION_SELECTED -> TARGETING
     -> TARGET_CONFIRMED -> COMMAND_QUEUED -> IDLE
```

This is a question to test, not a finding (E0). For each state, record what happens when:

- Escape is pressed;
- the target becomes invalid;
- the selected character dies;
- the game is paused or unpaused;
- several characters are selected;
- the action is interrupted;
- a modal window opens;
- the command cannot be carried out.
