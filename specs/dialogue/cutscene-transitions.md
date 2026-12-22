# Cutscene transitions

## Metadata

- Specification ID: SPEC-DIALOGUE-CUTSCENE-TRANSITIONS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-CUTACTORS, EV-GJS-CUTDIALOG, EV-GJS-CUTMISSING, EV-GJS-CUTMODE, EV-GJS-CUTNEST, EV-GJS-CUTNOEND, EV-GJS-CUTSCRIPTS, EV-GJS-CUTSKIP, EV-GJS-INPUTBLOCK

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how a cutscene begins and ends, what stops while it runs, and how its parts are shared among creatures. All rules are known only from GemRB.

## Terminology

- **Cutscene mode**: the state in which the panels and pointer are hidden and the player cannot act. [EV-GJS-CUTMODE]
- **Cutscene script**: the list of parts to be carried out. It is separate from the mode. [EV-GJS-CUTNOEND]

## State transitions

In GemRB:

| Event | Cutscene mode before | Cutscene mode after | Evidence |
| --- | --- | --- | --- |
| Start action | off | on | [EV-GJS-CUTMODE] |
| Start action | on | on; starts are not counted | [EV-GJS-CUTNEST] |
| End action | on, after any number of starts | off | [EV-GJS-CUTMODE, EV-GJS-CUTNEST] |
| A cutscene script starts | off | off | [EV-GJS-CUTNOEND] |
| A cutscene script reaches its end | on | on | [EV-GJS-CUTNOEND] |
| A conversation starts | on | off | [EV-GJS-CUTDIALOG] |

## Functional rules

### While the mode is on

1. In GemRB, the panels and the pointer are hidden and the player cannot act. The world does not react to clicks. The world also ignores clicks during conversations. [EV-GJS-CUTMODE, EV-GJS-INPUTBLOCK]
2. In GemRB, ordinary scripts are not evaluated. Actions already queued are still carried out, and time goes on. [EV-GJS-CUTSCRIPTS]

### Carrying out the script

3. In GemRB, each part of the script names the creature that performs it. All parts are queued at the same moment, so different creatures act side by side. [EV-GJS-CUTACTORS]
4. In GemRB, a part is skipped if its creature cannot be found. The other parts still run. [EV-GJS-CUTMISSING]

### Skipping

5. In the Enhanced Editions, the player can skip the parts of a cutscene that are marked as skippable. A script can test whether this happened. This too was recorded from GemRB. [EV-GJS-CUTSKIP]
   - Caveat: how pending actions are treated after a skip is not known.

## Synthetic examples

The script is made up. It gives one part to creature A, one to creature B and one to creature C. B cannot be found. A and C start side by side and B's part is skipped. If the script has no end action, the player still cannot act once both have finished. [EV-GJS-CUTACTORS, EV-GJS-CUTMISSING, EV-GJS-CUTNOEND]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-CUTACTORS | E2 | Each part of a cutscene script names the creature that carries it out. The parts are queued for their creatures at the same moment, so different creatures act side by side. |
| EV-GJS-CUTDIALOG | E2 | Starting a conversation ends the cutscene mode. |
| EV-GJS-CUTMISSING | E2 | If a creature named in a cutscene script cannot be found, its part is skipped and the others still run. |
| EV-GJS-CUTMODE | E2 | A cutscene is a mode that is switched on and off by script actions. It hides the panels and the pointer, and the player cannot act. |
| EV-GJS-CUTNEST | E2 | The mode does not count how often it was started. One end action ends it even after two starts. |
| EV-GJS-CUTNOEND | E2 | Starting a cutscene script does not switch the mode on, and reaching the end of the script does not switch it off. Both need their own action. |
| EV-GJS-CUTSCRIPTS | E2 | Ordinary scripts are not evaluated during a cutscene, but actions already queued are still carried out. Time does not stop. |
| EV-GJS-CUTSKIP | E2 | The Enhanced Editions let the player skip parts of a cutscene that are marked as skippable. A script can test whether the player did so. |
| EV-GJS-INPUTBLOCK | E2 | During conversations and cutscenes the world does not react to clicks. |

## Unresolved questions

- After a skip, are pending actions dropped, finished at once, or left to run?
- Does the mode return after a conversation that interrupted it?
- If one creature is named in several parts, does it perform them in script order?
- Do ordinary scripts stay off while a cutscene script runs without the mode?
- Does BG2:EE also leave the player locked out if the end action is missing?

## Omitted sections

- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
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
