# Modal behaviour

## Metadata

- Specification ID: SPEC-UI-MODAL-BEHAVIOUR
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-OPTQUIT, EV-GJS-SEQWINDOW, EV-GJS-TARGETCANCEL

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers states that change what input does until they end: targeting modes, the question on quitting, and the window for sequencers and contingencies.

## Functional rules

All rules here are known only from GemRB.

1. A targeting mode ends when the player presses Escape, clicks the right button or uses the cancel button. [EV-GJS-TARGETCANCEL]
2. Asking to quit brings up a question. Until it is answered, other input is blocked. [EV-GJS-OPTQUIT]
3. If the player asks to quit again while the question is open, no second question appears. [EV-GJS-OPTQUIT]
4. A window opens when the player sets up a sequencer or a contingency. It lists the spells the caster has memorized, by level, without those that this use does not allow. [EV-GJS-SEQWINDOW]
5. In that window, every copy of a spell that is chosen reduces the number still available. [EV-GJS-SEQWINDOW]

## Synthetic examples

The number of copies is made up. A caster has three copies of an allowed spell memorized. After two are chosen, one is still available. [EV-GJS-SEQWINDOW]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-OPTQUIT | E2 | The question shown on quitting blocks other input. A second quit request does not open a second question. |
| EV-GJS-SEQWINDOW | E2 | Setting up a sequencer or contingency opens a window that lists the caster's memorized spells by level. Spells not allowed for this use are left out. Each copy chosen lowers the number available. |
| EV-GJS-TARGETCANCEL | E2 | Escape, a right click or the cancel button ends a targeting mode. |

## Unresolved questions

- Does the game pause while the quitting question or the sequencer window is open?
- Does the sequencer window block input to the rest of the game?
- Do Escape or a right click also close these two windows?
- Does opening a screen end a targeting mode?
- Does the quitting question offer to save first?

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
- **Decision tables**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
