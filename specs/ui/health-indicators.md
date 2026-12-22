# Health indicators

## Metadata

- Specification ID: SPEC-UI-HEALTH-INDICATORS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-KEYTAB, EV-GJS-PORTRAITBLOOD, EV-GJS-TIPACTOR

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers the ways the interface shows how hurt a creature is.

## Functional rules

All rules here are known only from GemRB.

1. While Tab is held, hit points are shown above party members. They disappear when Tab is released. [EV-GJS-KEYTAB]
2. In the Enhanced Editions, Tab also shows the names of the other visible creatures. [EV-GJS-KEYTAB]
3. The hint for any creature gives its name. What it adds about health depends on whether the creature is in the party. [EV-GJS-TIPACTOR]
4. A red cover lies over a portrait. The more hit points the character has lost, the larger it is. [EV-GJS-PORTRAITBLOOD]

| Creature | Hint shows | Tab shows |
| --- | --- | --- |
| Party member | name, current and maximum hit points | hit points |
| Any other visible creature | name and a word for how badly it is hurt | name, in the Enhanced Editions |

The table rests on [EV-GJS-TIPACTOR, EV-GJS-KEYTAB].

## Boundary conditions

- The red cover never goes below empty or above full. This holds whatever the hit points are. [EV-GJS-PORTRAITBLOOD]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-KEYTAB | E2 | Holding Tab shows hit points above party members. In the Enhanced Editions it also shows the names of other visible creatures. Releasing Tab hides them. |
| EV-GJS-PORTRAITBLOOD | E2 | A red cover over a portrait grows as the character loses hit points. It is never more than full or less than empty. |
| EV-GJS-TIPACTOR | E2 | The hint for a creature shows its name. For a party member it adds current and maximum hit points. For others it adds a word for how badly the creature is hurt. |

## Unresolved questions

- Does the red cover grow in proportion to the hit points lost?
- Which words describe how hurt a creature is, and at what share of its hit points does each begin?
- Does Tab show current hit points only, or the maximum as well?
- Does Tab also show the names of party members?
- Do effects that hide a character's hit points change any of these displays?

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
