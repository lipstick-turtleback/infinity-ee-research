# Conditional effects

## Metadata

- Specification ID: SPEC-EFFECTS-CONDITIONAL-EFFECTS
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRBDOC-SPLPROT, EV-GJS-FIREWHEN, EV-IESDP-OP324

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers effects that depend on a condition: immunities that apply only to
certain targets, and effects that respond whenever something happens to their owner.

## Functional rules

1. An immunity to a named resource may carry a condition. The condition compares something about
   the target with a value. That can be a statistic, a state or a relationship.
   [EV-IESDP-OP324]
2. GemRB's documentation describes the same idea. The comparison there is one of twelve
   relations, and conditions can be joined into larger ones. [EV-GEMRBDOC-SPLPROT]
3. In GemRB, effects of the Fire Shield type wait for a condition of the kind that contingencies
   use. Such an effect responds each time the condition is met, for as long as it lasts.
   Responding does not use it up. [EV-GJS-FIREWHEN]

IESDP and GemRB's documentation are not independent, so their agreement on rule 1 is weak support.

## Synthetic examples

- An immunity applies only if a chosen statistic is at least 10. A target with 12 is immune and a
  target with 9 is not. The statistic and the relation are invented for the example.
  [EV-IESDP-OP324, EV-GEMRBDOC-SPLPROT]
- A responding effect is active while its condition is met three times. It responds three times.
  When the condition is met again after the effect has ended, there is no response.
  [EV-GJS-FIREWHEN]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRBDOC-SPLPROT | E2 | Conditional immunity compares a target property with a value using one of twelve relations. Conditions can be combined. |
| EV-GJS-FIREWHEN | E2 | Effects like Fire Shield use the same kind of condition as a contingency but are not used up: they answer every time the condition is met while they last. |
| EV-IESDP-OP324 | E1 | Immunity to a named resource can depend on a condition comparing a target statistic, state or relationship with a value. |

## Unresolved questions

- What are the twelve relations, and does BG2:EE have the same ones?
- Which statistics, states and relationships can be tested?
- How are conditions combined: all required, any one sufficient, or both kinds?
- Is the target's current statistic compared, or its base statistic?
- Is the condition tested only when the resource arrives, or again while its effects last?
- Is there a limit to how often a responding effect can answer within a short time?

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
