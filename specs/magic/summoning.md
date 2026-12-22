# Summoning

## Metadata

- Specification ID: SPEC-MAGIC-SUMMONING
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GEMRB-SUMMONLIMIT, EV-GEMRB-SUMMONXP, EV-IESDP-OP111, EV-IESDP-OP151, EV-IESDP-OP331, EV-IESDP-OP67

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how creatures and weapons are brought into play by magic: where they appear, whose side they take, and how many the party can control.

## Functional rules

### Placing a creature

1. A summoning effect sets both the place and the allegiance of the new creature. It appears at the target or at the point of the effect. It sides with the target, sides against the target, or keeps its own allegiance. [EV-IESDP-OP67]
2. Random summoning picks creatures from a table. It brings either a set number plus dice, or creatures until their combined power reaches the caster's level. [EV-IESDP-OP331]

### Limits and experience

3. In GemRB, the party can control 5 ordinary summoned creatures at a time, and 1 of a second group for celestials and fiends. [EV-GEMRB-SUMMONLIMIT]
   - Caveat: these numbers are from GemRB's own table. Which creatures count in the second group was not checked.
4. In GemRB, no more creatures appear once the limit is reached, and a message is shown. The limit does not apply to summoners outside the party. [EV-GEMRB-SUMMONLIMIT]
5. In GemRB, the party gets the experience for creatures killed by its summoned creatures. [EV-GEMRB-SUMMONXP]

### Replacing a creature

6. One effect replaces a creature with another. The old creature is removed, killed normally, killed violently or left alone. If it is killed, experience is given as usual. [EV-IESDP-OP151]

### Magical weapons

7. A created magical weapon goes into a slot of its own. Its special abilities cannot be used from there. [EV-IESDP-OP111]

## Synthetic examples

The numbers are made up.

- Random summoning of 1 plus 1d4 brings from 2 to 5 creatures. [EV-IESDP-OP331]
- A caster of level 9 summons creatures of power 3 each. The combined power goes 3, 6, 9, so three creatures appear. [EV-IESDP-OP331]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GEMRB-SUMMONLIMIT | E2 | The party can control 5 ordinary summoned creatures at a time, and 1 of a second group for celestials and fiends. At the limit a message is shown and no more creatures appear. The limit does not apply to summoners outside the party. |
| EV-GEMRB-SUMMONXP | E2 | The party gets the experience for creatures killed by its summoned creatures. |
| EV-IESDP-OP111 | E1 | A created magical weapon goes into a slot of its own. Its special abilities cannot be used from there. |
| EV-IESDP-OP151 | E1 | One effect replaces a creature with another. The old creature is removed, killed normally, killed violently or left alone. A kill gives experience as usual. |
| EV-IESDP-OP331 | E1 | Random summoning picks creatures from a table. It brings either a set number plus dice, or creatures until their combined power reaches the caster's level. |
| EV-IESDP-OP67 | E1 | A summoning effect sets both the place and the allegiance of the new creature. It can appear at the target or at the point of the effect, and can side with the target, against the target, or keep its own allegiance. |

## Unresolved questions

- How many summoned creatures can the party control in BG2:EE, and which count in the second group?
- If a spell would pass the limit part of the way through, do some of its creatures appear?
- May the combined power of random summoning go above the caster's level?
- Do summoned creatures leave when their time ends or when the summoner dies?
- What happens to the ordinary weapon in hand while a magical weapon exists?
- Does a replacement creature count towards the limit?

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
