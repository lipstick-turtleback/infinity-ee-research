# Effect replacement

## Metadata

- Specification ID: SPEC-EFFECTS-EFFECT-REPLACEMENT
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-CHARMONE, EV-IESDP-OP190, EV-IESDP-OP321, EV-IESDP-OP321KIND, EV-IESDP-OP321MISS

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers cases in which a new effect takes the place of an older one instead of adding to it.

## Functional rules

### The latest one counts

1. Physical speed effects do not add up. The last one applied wins. [EV-IESDP-OP190]
2. The attack speed they change ranges from 0 (best) to 10 (worst). [EV-IESDP-OP190]
3. Whether a physical speed bonus combines with haste is disputed and open as [CON-009](../../research/contradictions/CON-009.md). Rule 1 speaks only of physical speed effects among themselves.
4. In GemRB, only the newest charm on a creature counts. [EV-GJS-CHARMONE]

### Removal by source

5. A spell can keep itself from stacking. It first removes every effect left by an earlier casting of the same spell. This removal must be the first effect of the spell. [EV-IESDP-OP321]
6. The removal can be limited to effects of worn items, or to timed effects. [EV-IESDP-OP321KIND]
7. The removal sees only effects that sit on the creature itself. An effect wrapped in another is found only through its wrapper. [EV-IESDP-OP321MISS]

## Synthetic examples

The spells and values are made up.

- Two physical speed effects, one of 2 and then one of 1, are applied. The effect of 1 counts. The total is not 3, and the larger one does not win. [EV-IESDP-OP190]
- A spell removes its own earlier effects and then gives a bonus of 2. Two castings leave a bonus of 2. Without the removal, and if such bonuses add up, they would leave 4. [EV-IESDP-OP321]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-CHARMONE | E2 | Only the newest charm on a creature counts. |
| EV-IESDP-OP190 | E1 | Physical speed effects do not add up; the last one applied wins. Attack speed ranges from 0 (best) to 10 (worst). |
| EV-IESDP-OP321 | E1 | A spell can stop itself from stacking by first removing all effects that came from an earlier casting of the same spell. This removal has to be the first effect of the spell. |
| EV-IESDP-OP321KIND | E1 | Removal by source can be limited to effects of worn items, or to timed effects. |
| EV-IESDP-OP321MISS | E1 | Removal by source sees only effects that sit on the creature itself. An effect wrapped inside another effect is found only through its wrapper. |

## Unresolved questions

- Do physical speed bonuses combine with haste?
- When the last physical speed effect ends, does an earlier one that is still running count again?
- When the newest charm ends, does an older one take over again?
- What happens if the removal is not the first effect of the spell?
- Does a removal aimed at a wrapper also undo what the wrapped effect has already done?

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
