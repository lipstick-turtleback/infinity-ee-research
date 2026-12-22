# Movement quirks

## Metadata

- Specification ID: SPEC-QUIRKS-MOVEMENT-QUIRKS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-HASTEMOVE, EV-GJS-MOVEBUMP, EV-GJS-MOVECORPSE, EV-GJS-MOVERUN, EV-IESDP-OP126, EV-IESDP-OP176, EV-IESDP-OP184, EV-IESDP-OP342

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Collects movement behaviour that an engine author would probably not guess. None of it has been tested in BG2:EE.

## Functional rules

### Known only from GemRB

1. Every kind of haste doubles movement rate, so a weaker or stronger haste makes no difference here. [EV-GJS-HASTEMOVE]
2. Slow halves movement rate and also attacks per round. [EV-GJS-HASTEMOVE]
3. In the BG2 games, running is not faster than walking. Only the animation differs. [EV-GJS-MOVERUN]
4. Outside combat, a moving party member can push an idle friendly creature aside. The pushed creature later tries to go back to its place. [EV-GJS-MOVEBUMP]
5. A dead creature never blocks movement. [EV-GJS-MOVECORPSE]

### Known from IESDP

6. A movement effect can add to the speed, set it, or change it by a percentage. The Enhanced Editions have two percentage forms: one does not stack, the other multiplies. [EV-IESDP-OP126]
7. There are two movement effects. They work alike, but Free Action does not stop the second. Free Action alone therefore does not stop every movement effect. [EV-IESDP-OP176]
8. A creature that stands where it could not walk is not always moved out. An effect decides whether that happens. [EV-IESDP-OP184]
9. The space that a creature takes up for the rules can differ from the size of its drawn circle. An effect can change the first and leave the second alone. [EV-IESDP-OP342]
10. A space of zero does not merely make a creature small. It gives the creature unlimited reach, and gives others unlimited reach against it. [EV-IESDP-OP342]

## Synthetic examples

All inputs are made up.

- Movement rate 10 becomes 20 under any kind of haste, and 5 under slow. [EV-GJS-HASTEMOVE]
- Movement rate 16 with two multiplying effects of 50% each: 16 × 0.5 × 0.5 = 4. [EV-IESDP-OP126]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-HASTEMOVE | E2 | All kinds of haste double movement rate. Slow halves movement rate and attacks per round. |
| EV-GJS-MOVEBUMP | E2 | A moving party member can push an idle friendly creature aside outside combat. The pushed creature later tries to return to its place. |
| EV-GJS-MOVECORPSE | E2 | Dead creatures never block movement. |
| EV-GJS-MOVERUN | E2 | Running in the BG2 games changes only the animation, not the speed. |
| EV-IESDP-OP126 | E1 | Movement effects can add to the speed, set it, or change it by a percentage. The Enhanced Editions have two percentage forms: one does not stack, and the other multiplies, so two halvings leave a quarter. |
| EV-IESDP-OP176 | E1 | A second movement effect works like the first but is not stopped by Free Action. |
| EV-IESDP-OP184 | E1 | An effect decides whether a creature standing in a place where it could not walk is moved out of it. |
| EV-IESDP-OP342 | E1 | An effect can change the space a creature takes up for the rules without changing the size of its circle. Setting it to zero gives the creature unlimited reach, and others unlimited reach against it. |

## Unresolved questions

- Do all kinds of haste double movement rate in BG2:EE?
- What movement rate results when haste, slow and a percentage effect are active together?
- How long does a pushed creature wait before it returns, and what if its place is taken?
- Where is a creature put when it is moved out of a place where it cannot walk?
- Does unlimited reach apply to melee attacks only, or to every action with a range?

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
