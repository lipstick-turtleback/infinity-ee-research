# Target selection by scripts

## Metadata

- Specification ID: SPEC-AI-TARGET-SELECTION
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-SELALIGN, EV-GJS-SELALLEGIANCE, EV-GJS-SELAND, EV-GJS-SELCLASS, EV-GJS-SELKEEP, EV-GJS-SELNEAREST, EV-GJS-SELPROTECT, EV-GJS-SELSEEN, EV-IESDP-OP193

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how a creature's script searches for another creature, which match it gets, and how long a chosen target is kept.

## Functional rules

Rules 1 to 9 are known only from GemRB.

### What matches

1. In GemRB, a script can search by allegiance, race, class, sex, alignment and similar properties. Every property named must match. A property left at zero is ignored. [EV-GJS-SELNEAREST, EV-GJS-SELAND]
2. In GemRB, allegiance can be a group: the party side, everyone but the party side, enemies, or everyone but enemies. [EV-GJS-SELALLEGIANCE]
3. In GemRB, alignment can be given by one half only, such as any evil creature, or by both halves. [EV-GJS-SELALIGN]
4. In GemRB, a class group includes multiclass members. It includes dual-class members only while that class is active. [EV-GJS-SELCLASS]
   - Caveat: which classes belong to each group was not recorded.

### Who is left out

5. In GemRB, the searching creature never finds itself. [EV-GJS-SELNEAREST]
6. In GemRB, it does not find creatures it cannot see: unseen ones, those out of sight range and those behind walls. [EV-GJS-SELSEEN]
7. In GemRB, a creature protected from another kind of creature is not found by searches of that kind. [EV-GJS-SELPROTECT]

### Which match is used

8. In GemRB, the nearest match comes first. [EV-GJS-SELNEAREST]
9. In GemRB, the target of a lasting action is kept. If it becomes invalid, the action ends and no new target is chosen. [EV-GJS-SELKEEP]

### Invisible targets

10. An effect lets a creature's scripts attack invisible creatures. It also lets the creature aim spells at creatures with improved invisibility. [EV-IESDP-OP193]

## Synthetic examples

The creatures are made up. A script asks for an evil enemy. It names no other property.

| Creature | Distance | Enemy | Evil | Seen | Result in GemRB |
| --- | --- | --- | --- | --- | --- |
| A | 5 feet | yes | no | yes | No match: alignment |
| B | 10 feet | yes | yes | no | Left out: not seen |
| C | 15 feet | yes | yes | yes | Match, comes first |
| D | 20 feet | yes | yes | yes | Match, comes second |

[EV-GJS-SELAND, EV-GJS-SELSEEN, EV-GJS-SELNEAREST]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-SELALIGN | E2 | A search by alignment can ask for only one half, such as any evil creature, or for both halves together. |
| EV-GJS-SELALLEGIANCE | E2 | Searches can ask for groups of allegiance: the party side, everyone but the party side, enemies, or everyone but enemies. |
| EV-GJS-SELAND | E2 | All the properties named in a search must match. A property left at zero is ignored. |
| EV-GJS-SELCLASS | E2 | A search for a class group finds multiclass members too, and dual-class members only while that class is active. |
| EV-GJS-SELKEEP | E2 | A creature chosen as the target of a lasting action stays the target. If it becomes invalid, the action ends and no new target is chosen. |
| EV-GJS-SELNEAREST | E2 | When a script looks for a creature by allegiance, race, class, sex, alignment or similar, the nearest match comes first. The searching creature itself is left out. |
| EV-GJS-SELPROTECT | E2 | A creature protected from another kind of creature is not found by searches of that kind. |
| EV-GJS-SELSEEN | E2 | A creature that searches for a target finds only those it can see. Unseen creatures, those out of sight range and those behind walls are left out. |
| EV-IESDP-OP193 | E1 | An effect lets a creature's scripts attack invisible creatures, and lets it aim spells at creatures with improved invisibility. |

## Unresolved questions

- How are ties in distance settled?
- What makes a kept target invalid? Does becoming invisible or leaving sight count?
- Which classes belong to each class group?
- Does the effect in rule 10 also let a search find creatures with improved invisibility, or only aim at them?
- Are dead or helpless creatures found?
- Do these searches work the same way in BG2:EE?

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
