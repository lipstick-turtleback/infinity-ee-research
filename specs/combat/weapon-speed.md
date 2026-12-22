# Weapon speed

## Metadata

- Specification ID: SPEC-COMBAT-WEAPON-SPEED
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-PROFSPEED, EV-IESDP-ITMEXT, EV-IESDP-OP16, EV-IESDP-OP190, EV-IESDP-STYLBONU, EV-IESDP-WSPECIAL

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes the speed value of an attack and what may change it: the weapon, fighting style, speed
effects, proficiency and haste. The last two are disputed.

## Functional rules

1. Each weapon ability has its own speed value, alongside its to-hit bonus, dice, damage bonus and
   damage type. [EV-IESDP-ITMEXT]
2. Attack speed lies between 0 and 10. A lower number is better. [EV-IESDP-OP190]
3. Physical speed effects do not add up. The one applied last wins. [EV-IESDP-OP190]
4. A weapon style can change speed. No style affects ranged weapons, and only two-weapon style can
   affect fists. [EV-IESDP-STYLBONU]
5. Whether proficiency improves speed is disputed. See
   [CON-003](../../research/contradictions/CON-003.md).
   - IESDP: the proficiency table lists improvements for ranks 4 and 5, but the game ignores them.
     [EV-IESDP-WSPECIAL]
   - GemRB: the table's speed column is added to attack speed. [EV-GEMRB-PROFSPEED]
6. According to IESDP, haste halves the round timer that attacks use. [EV-IESDP-OP16] How haste makes
   attacks come sooner is disputed: [CON-019](../../research/contradictions/CON-019.md).
   Haste also changes the number of attacks: normal haste
   adds one and rounds down, improved haste doubles, and weak haste rounds a half up. IESDP gives
   caps of 6, 10 and 5 in that order. [EV-IESDP-OP16] The caps are disputed:
   [CON-004](../../research/contradictions/CON-004.md).
7. Whether physical speed bonuses combine with haste is an open question:
   [CON-009](../../research/contradictions/CON-009.md).
8. The source for rule 1 also covers hitting. It says that a helpless or time-stopped target
   is always hit. [EV-IESDP-ITMEXT] For helpless targets this is disputed:
   [CON-014](../../research/contradictions/CON-014.md).

## Synthetic examples

Two physical speed effects are active on one creature. The first was applied in round 1 and the
second in round 3. Only the second counts, even if the first was stronger. [EV-IESDP-OP190]

## Experiment scenarios

- [COMBAT-SPEED-001](../../scenarios/combat/COMBAT-SPEED-001.json): which modifiers change weapon
  speed. Not executed. The answers it compares are:
  - proficiency rank has no effect, and haste adds to other speed effects;
  - rank 4 is faster by 1 and rank 5 by 3;
  - haste replaces other speed effects.

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-PROFSPEED | E2 | The speed column of the weapon proficiency table is added to attack speed. |
| EV-IESDP-ITMEXT | E1 | Weapon abilities define to-hit bonus, dice, damage bonus, speed and damage type. Mixed damage types choose a type by the target's resistance. Helpless and time-stopped targets are always hit. |
| EV-IESDP-OP16 | E1 | Normal haste adds one attack, rounded down, up to 6. Improved haste doubles attacks up to 10. Weak haste rounds a half attack up, up to 5. Haste halves the round timer used by attacks. |
| EV-IESDP-OP190 | E1 | Physical speed effects do not add up; the last one applied wins. Attack speed ranges from 0 (best) to 10 (worst). |
| EV-IESDP-STYLBONU | E1 | Weapon styles modify damage, to-hit, AC, speed and critical range. Styles ignore ranged weapons, and all but two-weapon style ignore fists. |
| EV-IESDP-WSPECIAL | E1 | Weapon proficiency rank grants to-hit and damage bonuses. The table also lists speed improvements for ranks 4 and 5, but the engine ignores them. |

## Unresolved questions

- Do proficiency ranks 4 and 5 make attacks faster in BG2:EE?
- Does haste change the speed value itself, or halve the round timer?
- When the last speed effect ends, does an earlier one that is still running take over?
- Is the limit of 0 to 10 applied after every modifier or once at the end?
- How does a speed value translate into a moment within the round?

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
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
