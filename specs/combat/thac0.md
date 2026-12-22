# THAC0 and the to-hit test

## Metadata

- Specification ID: SPEC-COMBAT-THAC0
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-FORUM-TOHITLOG, EV-GEMRB-TOHIT, EV-GEMRB-VSCREATURE, EV-GJS-STRHIT, EV-IESDP-ABILITY, EV-IESDP-CLSWPBON, EV-IESDP-OP178, EV-IESDP-OP54, EV-IESDP-THAC0TAB, EV-IESDP-WSPECIAL

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

Describes the number an attacker needs to hit, what contributes to it, and how it is compared with
the target's armour class.

## Terminology

- **THAC0**: the attacker's to-hit value. Lower is better, since a lower value gives a lower target
  number.
- **Target number**: THAC0 minus the target's armour class.

## Functional rules

### Base value and contributions

1. Class and level set base THAC0. It starts at 20 and falls to a floor that depends on the class
   group. [EV-IESDP-THAC0TAB]
2. Using a weapon without proficiency costs 2 for warriors, 5 for pure arcane casters and 3 for most
   others. The same table settles who gets extra attacks from proficiency. [EV-IESDP-CLSWPBON]
3. Proficiency rank adds to-hit and damage bonuses. [EV-IESDP-WSPECIAL] That source says listed
   speed improvements for ranks 4 and 5 are ignored, which is disputed:
   [CON-003](../../research/contradictions/CON-003.md). The dispute is about speed, not THAC0.
4. Strength changes to-hit and damage in melee. Dexterity changes to-hit with missiles, and armour
   class. [EV-IESDP-ABILITY] In GemRB, strength counts only for weapons marked to use it. The
   Enhanced Editions allow separate marks for to-hit and for damage. [EV-GJS-STRHIT]
5. Effects can change base THAC0, the final to-hit value, the main hand only or the off hand only.
   These are four different effects. [EV-IESDP-OP54]
6. In GemRB, the effective value also takes in the weapon, an armour penalty, the attack style and
   the situation. [EV-GEMRB-TOHIT]

### Bonuses against a creature type

7. Whether these stack is disputed. See [CON-006](../../research/contradictions/CON-006.md).
   - IESDP: only the oldest matching bonus counts, with equipped effects first. [EV-IESDP-OP178]
   - GemRB: all matching bonuses are added. [EV-GEMRB-VSCREATURE]
8. Such a bonus helps every attack by its owner, not just those with the weapon that grants it. A
   critical hit multiplies the damage bonus of this kind. [EV-IESDP-OP178]

### Comparison

9. A total equal to the target number appears to hit. In one player's log the target number was 8; a
   total of 8 hit and a total of 7 missed. Situational bonuses were shown as added to the roll.
   Caveat: this rests on two log lines, and the parts of THAC0 were inferred. [EV-FORUM-TOHITLOG]
   The question is still open: [CON-001](../../research/contradictions/CON-001.md).

## Mathematical formulas

- target number = THAC0 − target's armour class
- probable test: the attack hits when roll + bonuses ≥ target number

[EV-FORUM-TOHITLOG]

## Synthetic examples

An attacker has THAC0 15. The target has armour class 5. The target number is 10.

| Roll | Bonuses | Total | If equal hits | If equal misses |
| --- | --- | --- | --- | --- |
| 9 | 0 | 9 | miss | miss |
| 10 | 0 | 10 | hit | miss |
| 8 | +2 | 10 | hit | miss |
| 11 | 0 | 11 | hit | hit |

[EV-FORUM-TOHITLOG]

An attacker has two bonuses against the same creature type, neither from equipment. The older is +2
and the newer is +4. IESDP gives +2. GemRB gives +6. [EV-IESDP-OP178, EV-GEMRB-VSCREATURE]

## Experiment scenarios

Neither has been executed.

- [COMBAT-THAC0-001](../../scenarios/combat/COMBAT-THAC0-001.json): whether exactly meeting the target
  number hits.
- [COMBAT-VSTYPE-001](../../scenarios/combat/COMBAT-VSTYPE-001.json): whether bonuses against a
  creature type stack. It also tests a third idea, that the largest bonus applies.

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-FORUM-TOHITLOG | E1 | A player's combat log showed a total of 8 hitting and a total of 7 missing where base THAC0 minus target AC was 8. This fits a "greater than or equal" test. Situational bonuses appeared as an addition to the roll. |
| EV-GEMRB-TOHIT | E2 | The effective to-hit value combines base THAC0, weapon, proficiency, ability, armor penalty, attack-style and situational bonuses. |
| EV-GEMRB-VSCREATURE | E2 | All matching bonuses against a creature type are added together. |
| EV-GJS-STRHIT | E2 | Strength affects to-hit and damage only for weapons marked to use it. In the Enhanced Editions the two can be marked separately. |
| EV-IESDP-ABILITY | E1 | Strength changes melee to-hit and damage; dexterity changes missile to-hit and AC. |
| EV-IESDP-CLSWPBON | E1 | The to-hit penalty for a weapon with no proficiency is 2 for warriors, 5 for pure arcane casters and 3 for most others. The same table decides who gets proficiency attacks. |
| EV-IESDP-OP178 | E1 | Several to-hit or damage bonuses against the same creature type do not add up: the oldest match is used, with equipped effects first. The damage bonus is multiplied by critical hits. Both bonuses affect all of the attacker's attacks, not only those with the weapon that carries them. |
| EV-IESDP-OP54 | E1 | One effect changes base THAC0, another changes the final to-hit value, and two more act on the off hand or main hand only. |
| EV-IESDP-THAC0TAB | E1 | Base THAC0 depends on class and level, from 20 down to a class-group floor. |
| EV-IESDP-WSPECIAL | E1 | Weapon proficiency rank grants to-hit and damage bonuses. The table also lists speed improvements for ranks 4 and 5, but the engine ignores them. |

## Unresolved questions

- Does an equal total hit in BG2:EE?
- Is the penalty for lacking proficiency applied to THAC0 or to the roll, and does the log show it?
- What is the THAC0 floor for each class group?
- Which level sets base THAC0 for a character with more than one class?
- What situational bonuses exist, and how large are they?

## Omitted sections

- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
- **State transitions**: the facts collected so far do not cover it.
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
