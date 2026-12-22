# Races

## Metadata

- Specification ID: SPEC-CHARACTERS-RACES
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-INFRA, EV-GJS-NEWABILITY, EV-GJS-NEWRACECLASS, EV-GJS-NEWRACEMOD, EV-GJS-RACESEVEN, EV-IESDP-OP63

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers what a character's race decides when the character is made, and how infravision is shown.

## Functional rules

### Character creation

These rules are known only from GemRB.

1. In GemRB, seven races are offered to the player in BG2:EE. The game data also lists races without a description, and these are not offered. [EV-GJS-RACESEVEN]
2. In GemRB, the race limits which classes can be chosen. The class or kit then limits the alignments. [EV-GJS-NEWRACECLASS]
3. In GemRB, the race adds a modifier to each ability roll. It can also raise the lowest and highest allowed value. [EV-GJS-NEWRACEMOD]
4. In GemRB, each ability is rolled with 3d6 plus the modifier. A result outside the limits for race and class is rolled again. The whole set is rolled again while its total is below 75. [EV-GJS-NEWABILITY]

### Infravision

5. Some races have infravision. [EV-GJS-INFRA] While it shows, visible warm-blooded creatures in dark parts of the area have a red tint. Darkness is read from the area's light picture. [EV-IESDP-OP63]
6. Sources differ on who must be selected. This is open as [CON-018](../../research/contradictions/CON-018.md).
   - IESDP: it shows while a creature with infravision is selected. [EV-IESDP-OP63]
   - GemRB, by default: it shows only when every selected character has it. [EV-GJS-INFRA]
   - GemRB, with an option on: it shows as soon as one party member has it. [EV-GJS-INFRA]

## Mathematical formulas

- ability = 3d6 + racial modifier, kept if lowest ≤ ability ≤ highest [EV-GJS-NEWABILITY, EV-GJS-NEWRACEMOD]
- set kept if the total is 75 or more [EV-GJS-NEWABILITY]

## Decision tables

Does infravision show?

| Party | Selected | IESDP | GemRB default | GemRB with option |
| --- | --- | --- | --- | --- |
| No member has it | Any | No | No | No |
| Some have it | One who has it | Yes | Yes | Yes |
| Some have it | One who has it and one who does not | Yes, on a literal reading | No | Yes |
| Some have it | Only one who does not | No | No | Yes |

[EV-IESDP-OP63, EV-GJS-INFRA]

## Synthetic examples

The modifier and limits are made up. With a modifier of +2 and allowed values from 5 to 17 [EV-GJS-NEWABILITY]:

- 3d6 gives 12: the ability is 14 and is kept.
- 3d6 gives 16: the ability would be 18, so it is rolled again.
- 3d6 gives 3: the ability is 5 and is kept.

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-INFRA | E2 | Some races have infravision. In GemRB, by default it is shown only when every selected character has it. An option shows it as soon as one party member has it. |
| EV-GJS-NEWABILITY | E2 | Each ability is rolled with 3d6 plus the racial modifier. A result outside the limits for race and class is rolled again. The whole set is rolled again while its total is below 75. |
| EV-GJS-NEWRACECLASS | E2 | The race limits which classes can be chosen, and the class or kit limits which alignments can be chosen. |
| EV-GJS-NEWRACEMOD | E2 | The race can raise the lowest and highest allowed value of an ability and adds a modifier to its roll. |
| EV-GJS-RACESEVEN | E2 | BG2:EE offers seven races to the player. Its data also lists races without a description, which are not offered. |
| EV-IESDP-OP63 | E1 | While a creature with infravision is selected, visible warm-blooded creatures in dark parts of the area are shown with a red tint. Darkness is read from the area's light picture. |

## Unresolved questions

- Who must be selected for infravision to show in BG2:EE?
- Which races have infravision, and what are the modifiers and limits of each race?
- Can a race lower a limit as well as raise it?
- If race and class limits differ, which one applies?
- How dark must a place be for the red tint?
- Does the option count a party member who is absent from the area?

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
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
