# User interface quirks

## Metadata

- Specification ID: SPEC-QUIRKS-UI-QUIRKS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-CURSORHIDDEN, EV-GJS-PAUSEDIALOG, EV-GJS-SAVEQUICKLOSS, EV-GJS-TIPARROW, EV-IESDP-OP65

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Collects display and interface behaviour that is easy to miss. The facts are few and mostly come from GemRB.

## Functional rules

Rules 1 to 5 are known only from GemRB.

1. In GemRB, the end of a conversation clears a pause that was set before it. The game does not go back to being paused. [EV-GJS-PAUSEDIALOG]
2. The pointer does not reveal an unseen enemy. Over the place where one stands, it shows the walking pointer. [EV-GJS-CURSORHIDDEN]
3. In BG2, the pointer is not drawn while a hint is shown. The hint is centred on the place of the pointer. [EV-GJS-TIPARROW]
4. A hint is kept inside the screen. Near an edge it therefore cannot always stay centred. [EV-GJS-TIPARROW]
5. In GemRB, a quick save that is refused can still delete an older quick save. The older saves are rotated before the check is made. [EV-GJS-SAVEQUICKLOSS]
6. According to IESDP, blur draws shifted copies of a creature. The distance between them is not fixed: it depends on how fast the creature moves. [EV-IESDP-OP65]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-CURSORHIDDEN | E2 | The pointer does not give away an unseen enemy. Over the place where one stands it shows the walking pointer. |
| EV-GJS-PAUSEDIALOG | E2 | In GemRB the end of a conversation clears an earlier pause. |
| EV-GJS-SAVEQUICKLOSS | E2 | In GemRB a quick save that is refused can still delete an older quick save, because the rotation comes before the check. |
| EV-GJS-TIPARROW | E2 | In BG2 the pointer itself is not drawn while a hint is shown. The hint is centred on the place of the pointer and kept inside the screen. |
| EV-IESDP-OP65 | E1 | Blur shows shifted copies of a creature. The distance between them depends on how fast it moves. |

## Unresolved questions

- Does BG2:EE stay paused after a conversation that began during a pause?
- Can a refused quick save lose an older one in BG2:EE? If not, this is a GemRB fault that should not be copied.
- Do the Enhanced Editions also hide the pointer while a hint is shown?
- How does the distance between blur copies follow from speed, and what is drawn when the creature stands still?
- Does the pointer also hide creatures that are unseen but not hostile?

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
