# Spell immunity

## Metadata

- Specification ID: SPEC-MAGIC-SPELL-IMMUNITY
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRBDOC-SPLPROT, EV-GJS-GLOBELISTED, EV-GJS-GLOBEOWN, EV-GJS-GLOBEPIERCE, EV-GJS-IMMORDER, EV-GJS-IMMSPELL, EV-IESDP-OP324

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers protection that stops a spell outright: immunity to a named spell, immunity under a condition, and protection from chosen spell levels.

## Terminology

- **Named immunity**: immunity to one particular spell.
- **Conditional immunity**: immunity that applies only while a test on the target is true.
- **Globe**: a protection that lists the spell levels it covers.

## Functional rules

### Named immunity

1. In GemRB, a creature can be immune to one named spell. No effect of that spell then works on it. [EV-GJS-IMMSPELL]
2. In GemRB, this decision covers the whole spell and comes first. Magic resistance and saving throws follow, and are checked for each effect. [EV-GJS-IMMORDER]

### Conditional immunity

3. Immunity to a named resource can depend on a test of the target. The test compares a statistic, a state or a relationship with a value. [EV-IESDP-OP324]
4. In GemRB, the test uses one of twelve relations, and several conditions can be combined into one. [EV-GEMRBDOC-SPLPROT]

### Protection from spell levels

5. In GemRB, a globe lists each level it covers. A level that is not listed gets through, even if a higher or lower one is listed. [EV-GJS-GLOBELISTED]
6. In GemRB, this protection never stops spells cast by the protected creature itself. [EV-GJS-GLOBEOWN]
7. In GemRB, a spell made to strip magical protections passes through protections that have a limited number of levels. It does not pass through a minor globe. [EV-GJS-GLOBEPIERCE]
   - The fact does not say how other globes treat such spells.

## Evaluation order

In GemRB, immunity to the spell is settled once for the whole spell. If the creature is not immune, each effect then faces magic resistance and saving throws separately. [EV-GJS-IMMORDER]

## Synthetic examples

An invented globe lists levels 1, 2 and 4 only. The spells do not strip protections.

| Spell level | Caster | Result |
| --- | --- | --- |
| 2 | Another creature | Blocked [EV-GJS-GLOBELISTED] |
| 3 | Another creature | Not affected by the globe [EV-GJS-GLOBELISTED] |
| 4 | Another creature | Blocked [EV-GJS-GLOBELISTED] |
| 4 | The protected creature | Not blocked [EV-GJS-GLOBEOWN] |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRBDOC-SPLPROT | E2 | Conditional immunity compares a target property with a value using one of twelve relations. Conditions can be combined. |
| EV-GJS-GLOBELISTED | E2 | A globe names each protected level separately. Levels it does not name are not affected. |
| EV-GJS-GLOBEOWN | E2 | Protection from spell levels never blocks the protected creature's own spells. |
| EV-GJS-GLOBEPIERCE | E2 | Spells made to strip magical protections pass through protections with a limited number of levels, but not through a minor globe. |
| EV-GJS-IMMORDER | E2 | Immunity to a spell is decided for the spell as a whole, before magic resistance and saves are checked for each effect. |
| EV-GJS-IMMSPELL | E2 | A creature can be immune to one named spell. All effects of that spell are then ignored. |
| EV-IESDP-OP324 | E1 | Immunity to a named resource can depend on a condition comparing a target statistic, state or relationship with a value. |

## Unresolved questions

- What are the twelve relations, and how are combined conditions joined?
- Is a condition tested only when the spell arrives, or again while its effects last?
- Which spells count as made to strip magical protections?
- Why does a minor globe stop those spells, and do stronger globes stop them too?
- In an area spell, does one creature's immunity leave the other creatures unaffected by it?
- Does the player see a message when immunity stops a spell?

## Omitted sections

- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
- **State transitions**: the facts collected so far do not cover it.
- **Mathematical formulas**: the facts collected so far do not cover it.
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
