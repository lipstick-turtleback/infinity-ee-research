# Dual-classing

## Metadata

- Specification ID: SPEC-CHARACTERS-DUAL-CLASSING
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-DUALCLASS

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how a character advances after changing from one class to another, and when the first class becomes usable again.

## Terminology

- **Old class**: the class the character had before dual-classing.
- **New class**: the class chosen when dual-classing.

## Functional rules

All rules here are known only from GemRB. None is confirmed for BG2:EE.

1. From the moment of dual-classing, level gains go to the new class only. The old class stays at the level it had. [EV-GJS-DUALCLASS]
2. The old class is inactive while the new class's level is lower than or equal to the old class's level. [EV-GJS-DUALCLASS]
3. The old class becomes active once the new class's level is higher. [EV-GJS-DUALCLASS]

## Decision tables

| New level compared with old level | Old class |
| --- | --- |
| Lower | Inactive |
| Equal | Inactive |
| Higher | Active |

Evidence: [EV-GJS-DUALCLASS]

## Synthetic examples

- A character dual-classes at level 7. The old class is inactive while the new class is at levels 1 to 7, and active from level 8. The old class remains at level 7. [EV-GJS-DUALCLASS]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-DUALCLASS | E2 | After dual-classing, only the new class gains levels. The old class is inactive until the new class's level is greater than the old one's. |

## Unresolved questions

- What exactly is switched off while the old class is inactive: abilities, to-hit value, saving throws, proficiencies, spells?
- Do hit points earned in the old class stay, and does the new class add hit points before it overtakes the old one?
- Which class combinations, races and ability scores allow dual-classing?
- Does temporary level drain on the new class make the old class inactive again?
- What happens to equipped items that only the old class may use?

## Omitted sections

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
