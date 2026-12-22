# Floating feedback

## Metadata

- Specification ID: SPEC-UI-FLOATING-FEEDBACK
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-FLOATDAMAGE, EV-GJS-FLOATTEXT, EV-GJS-FLOATTIME, EV-IESDP-OP330

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers text shown above creatures.

## Functional rules

### Rules known only from GemRB

1. Speech above a head is drawn over the fog of war. Fog cannot hide it. [EV-GJS-FLOATTEXT]
2. Text above a head lasts about six seconds. It fades towards the end of that time. [EV-GJS-FLOATTIME]
3. No damage numbers appear above creatures. The results of attacks are written only to the message log. [EV-GJS-FLOATDAMAGE]
   - Caveat: this is a choice made by GemRB. BG2:EE may differ.

### Rule from IESDP

4. An effect can show a chosen text above a creature. In one form it shows random lines at random times for as long as the effect lasts. [EV-IESDP-OP330]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-FLOATDAMAGE | E2 | GemRB shows no damage numbers above creatures. Attack results appear only in the message log. |
| EV-GJS-FLOATTEXT | E2 | Speech above heads is drawn above the fog of war, so fog never hides it. |
| EV-GJS-FLOATTIME | E2 | Text above a head stays for about six seconds and fades near the end. |
| EV-IESDP-OP330 | E1 | Effects can show a chosen text above a creature. One form shows random lines at random times while it lasts. |

## Unresolved questions

- Does BG2:EE show damage numbers above creatures, and is there an option for it?
- When does the fading begin, and how long does it take?
- Does the six-second time go on while the game is paused?
- If a second text comes while the first is showing, does it replace the first?
- How often can the random lines of an effect appear?
- Does text shown by an effect follow the same time and fog rules as speech?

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
- **Synthetic examples**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
