# Settings

## Metadata

- Specification ID: SPEC-UI-SETTINGS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-OPTDIFFICULTY, EV-GJS-OPTFEEDBACK, EV-GJS-OPTHELP, EV-GJS-OPTLIVE, EV-GJS-OPTPAGES, EV-GJS-TIPDELAY

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how the options are arranged, and the behaviour of those that are known.

## Functional rules

All rules here are known only from GemRB.

### Pages

1. Video, audio and gameplay options each have a page. So do feedback, automatic pause, character sounds and hotkeys. [EV-GJS-OPTPAGES]
2. When the player presses an option, a text field on the page explains it. [EV-GJS-OPTHELP]

### Single options

3. The player sets how long the pointer must rest before a hint appears. Each point adds 25 milliseconds. At the highest setting there are no hints at all. [EV-GJS-TIPDELAY]
4. A new hint delay or mouse scroll speed works at once, while the options window is still open. [EV-GJS-OPTLIVE]
5. A slider sets the difficulty. In the hardest special mode the slider is locked. The easiest special mode sets the difficulty back to the default level. [EV-GJS-OPTDIFFICULTY]
6. Each kind of message in the log can be switched on or off by itself. [EV-GJS-OPTFEEDBACK]

## Mathematical formulas

- hint delay in milliseconds = 25 × setting, for every setting below the highest [EV-GJS-TIPDELAY]

## Synthetic examples

The setting of 20 is made up. It gives 25 × 20 = 500 milliseconds, or half a second. The setting of 50 named in the fact gives 1,250 milliseconds. [EV-GJS-TIPDELAY]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-OPTDIFFICULTY | E2 | The difficulty is chosen with a slider. The hardest special mode locks it, and the easiest special mode resets it to the default level. |
| EV-GJS-OPTFEEDBACK | E2 | The player can choose which kinds of messages appear in the log. Each kind is switched on or off separately. |
| EV-GJS-OPTHELP | E2 | Pressing an option shows its explanation in a text field on the page. |
| EV-GJS-OPTLIVE | E2 | Changes to the hint delay and the mouse scroll speed take effect at once, before the window is closed. |
| EV-GJS-OPTPAGES | E2 | The options are split into pages for video, audio and gameplay. Feedback, automatic pause, character sounds and hotkeys have pages of their own. |
| EV-GJS-TIPDELAY | E2 | A hint appears after the pointer has rested for a time set by the player. The delay is 25 milliseconds for each point of the setting, so a setting of 50 gives 1.25 seconds. The highest setting turns hints off. |

## Unresolved questions

- What is the highest setting for the hint delay?
- Which options besides the hint delay and mouse scroll speed work at once?
- Can the player cancel changes, and does that undo those that already took effect?
- What are the difficulty levels, and which is the default?
- After leaving the hardest special mode, does the slider return to its earlier level?
- Are options stored for the whole game or in each saved game?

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
