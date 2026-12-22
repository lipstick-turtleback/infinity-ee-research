# Portrait behaviour

## Metadata

- Specification ID: SPEC-UI-PORTRAIT-BEHAVIOUR
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-PORTRAITBLOOD, EV-GJS-PORTRAITEXTRA, EV-IESDP-OP107

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers the slots of the portrait bar, the sign of lost hit points, and effects that replace portraits.

## Functional rules

### Rules known only from GemRB

1. The portrait bar has a slot for each member of the party. A party of more than six gets extra slots. [EV-GJS-PORTRAITEXTRA]
   - Caveat: GemRB allows up to ten members. BG2:EE has six, so the extra slots do not concern it.
2. A red cover over the portrait becomes larger as the character loses hit points. [EV-GJS-PORTRAITBLOOD]

### Rule from IESDP

3. An effect can put another small or large portrait in place of a creature's own. The new portrait remains even if the effect was given a limited duration. [EV-IESDP-OP107]

## Boundary conditions

- The red cover stays between empty and full. [EV-GJS-PORTRAITBLOOD]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-PORTRAITBLOOD | E2 | A red cover over a portrait grows as the character loses hit points. It is never more than full or less than empty. |
| EV-GJS-PORTRAITEXTRA | E2 | In GemRB the portrait bar has one slot for each party member. If the party is larger than six, slots are added. |
| EV-IESDP-OP107 | E1 | An effect can replace a creature's small or large portrait. The change stays, whatever duration was given. |

## Unresolved questions

- Is the size of the red cover in proportion to the hit points lost?
- How does the portrait of a dead character look?
- Can a replaced portrait be brought back, for example by a second effect?
- Can the player change the order of the portraits, and what does the order affect?
- Which states of a character are shown by signs on the portrait?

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
- **Special cases**: the facts collected so far do not cover it.
- **Known quirks**: the facts collected so far do not cover it.
- **Decision tables**: the facts collected so far do not cover it.
- **Synthetic examples**: the facts collected so far do not cover it.
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
