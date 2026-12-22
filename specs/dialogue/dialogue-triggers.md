# Dialogue triggers

## Metadata

- Specification ID: SPEC-DIALOGUE-DIALOGUE-TRIGGERS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-AREACOMMENT, EV-GJS-BANTER, EV-GJS-BANTERCUSTOM, EV-GJS-BANTERSCRIPT, EV-GJS-BORED, EV-GJS-DLGFIRST, EV-GJS-DLGNOCOND

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers what makes a conversation or remark begin: the conditions on starting lines, banter between party members, comments on the surroundings and complaints about idleness.

## Functional rules

All rules here are known only from GemRB.

### Starting lines

1. Starting lines are considered in a fixed order and the first with a true condition opens the conversation. Without one, nothing opens. [EV-GJS-DLGFIRST]
2. A starting line that has no condition always qualifies. [EV-GJS-DLGNOCOND]
3. It follows that starting lines placed after one without a condition can never open the conversation. [EV-GJS-DLGFIRST, EV-GJS-DLGNOCOND]

### Banter

4. Party members may start conversations with one another or make short remarks to one another. The party must have at least two members. [EV-GJS-BANTER]
5. Banter does not occur during combat, a cutscene or another conversation. [EV-GJS-BANTER]
6. Characters created by the player are always left out. [EV-GJS-BANTERCUSTOM]
7. A script can suppress banter for a period. [EV-GJS-BANTERSCRIPT]

### Remarks

8. Outside combat, a chance of 16% is tested every 40 seconds. On success a member remarks on the surroundings. The remark depends on the kind of area and the time of day. [EV-GJS-AREACOMMENT]
9. After the party has been idle for a set delay, members complain. A delay of zero switches this off. [EV-GJS-BORED]

## Decision tables

Can banter begin in GemRB?

| Situation | Banter possible | Evidence |
| --- | --- | --- |
| One member, no combat | no | EV-GJS-BANTER |
| Three members, in combat | no | EV-GJS-BANTER |
| Three members, all made by the player | no | EV-GJS-BANTERCUSTOM |
| Three members, held back by a script | not until the period ends | EV-GJS-BANTERSCRIPT |

## Synthetic examples

- Two tests for a remark take place in 80 seconds. If they are independent, the chance of at least one remark is 1 - 0.84 * 0.84 = 0.2944, or about 29%. [EV-GJS-AREACOMMENT]
- Starting lines A (condition false), B (no condition) and C (condition true) are considered in that order. The conversation opens at B. [EV-GJS-DLGFIRST, EV-GJS-DLGNOCOND]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-AREACOMMENT | E2 | Every 40 seconds outside combat there is a 16% chance that a member comments on the surroundings, according to the kind of area and time of day. |
| EV-GJS-BANTER | E2 | Party members can start conversations or short remarks with each other. This needs at least two members and does not happen in combat, in a cutscene or during a conversation. |
| EV-GJS-BANTERCUSTOM | E2 | Characters made by the player never take part in banter. |
| EV-GJS-BANTERSCRIPT | E2 | Scripts can hold back banter for a time. |
| EV-GJS-BORED | E2 | Members complain after the party has been idle for some time. The delay can be set, and zero turns it off. |
| EV-GJS-DLGFIRST | E2 | A conversation opens at the first starting line, in a fixed order, whose condition is true. If none is true, there is no conversation. |
| EV-GJS-DLGNOCOND | E2 | A starting line without a condition is always allowed. |

## Unresolved questions

- How often is banter considered, and with what chance?
- Must two members be near each other or able to see each other for banter?
- Does a party with only one member not made by the player have any banter?
- How is the member who remarks on the surroundings chosen?
- What counts as idle, and what is the usual delay before a complaint?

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
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
