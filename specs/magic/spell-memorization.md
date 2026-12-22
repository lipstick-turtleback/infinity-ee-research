# Spell memorization

## Metadata

- Specification ID: SPEC-MAGIC-SPELL-MEMORIZATION
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-DISRUPTSLOT, EV-GJS-DRAINSPELL, EV-GJS-MEMFULL, EV-GJS-MEMSLOTS, EV-GJS-RESTSPELLS, EV-GJS-SORCERER, EV-GJS-SPECIALSLOT

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers how casters prepare spells, when a prepared spell is used up, and how it comes back. All facts here come from GemRB. None has been checked in BG2:EE.

## Terminology

- **Known spell**: a spell the caster has learned.
- **Slot**: room for one memorized copy at one spell level.
- **Copy**: one memorized instance of a spell. It is *ready* or *spent*.
- **Use**: one permitted casting at a spell level for a sorcerer.

## State transitions

| Copy before | Event | Copy after | Evidence |
| --- | --- | --- | --- |
| Ready | Casting starts | Spent | [EV-GJS-DISRUPTSLOT] |
| Spent | That casting is interrupted | Spent | [EV-GJS-DISRUPTSLOT] |
| Spent | Full rest of 8 hours | Ready | [EV-GJS-RESTSPELLS] |

## Functional rules

The rules below describe GemRB.

1. Known spells, slots per spell level, and memorized copies are three separate records. Changing one does not by itself change another. [EV-GJS-MEMSLOTS]
2. A copy can be memorized only while its spell level has a free slot. Otherwise the request is refused. [EV-GJS-MEMFULL]
3. A specialist mage has one additional slot at every spell level that the mage can cast. [EV-GJS-SPECIALSLOT]
4. A ready copy becomes spent at the moment casting starts. An interruption after that point does not give it back. [EV-GJS-DISRUPTSLOT]
5. Rest turns spent copies into ready ones. The full rest that does this for every memorized spell lasts 8 hours. [EV-GJS-MEMSLOTS, EV-GJS-RESTSPELLS]
6. The same full rest recharges items that recharge daily, and clears fatigue and intoxication. [EV-GJS-RESTSPELLS]
7. A sorcerer does not memorize. The sorcerer may cast any known spell of a level while uses of that level remain, and every spell of the level draws on the same uses. [EV-GJS-SORCERER]
8. An effect that drains spells removes ready copies from the highest spell level first. [EV-GJS-DRAINSPELL]

## Synthetic examples

- A mage would have 3 slots at a level without specialising. As a specialist the mage has 3 + 1 = 4. After four copies are memorized there, a fifth is refused. [EV-GJS-SPECIALSLOT, EV-GJS-MEMFULL]
- A mage has two ready copies of one spell. The first casting is interrupted and the second succeeds. No ready copy is left. [EV-GJS-DISRUPTSLOT]
- A sorcerer knows spells P and Q at a level with 4 uses. After casting P three times, 4 - 3 = 1 use remains, for either P or Q. [EV-GJS-SORCERER]
- A caster has ready copies at levels 2 and 5. A drain that takes one copy takes one of level 5. [EV-GJS-DRAINSPELL]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-DISRUPTSLOT | E2 | An interrupted spell is used up. The memorized copy is spent when casting starts. |
| EV-GJS-DRAINSPELL | E2 | An effect that drains spells takes ready copies of the highest spell level first. |
| EV-GJS-MEMFULL | E2 | Memorizing is refused when all slots of a level are taken. |
| EV-GJS-MEMSLOTS | E2 | Known spells, slots for each spell level and memorized copies are separate. A copy is either ready or spent, and rest makes spent copies ready. |
| EV-GJS-RESTSPELLS | E2 | A full rest of 8 hours makes all memorized spells ready, recharges items that recharge daily, and removes fatigue and intoxication. |
| EV-GJS-SORCERER | E2 | Sorcerers memorize nothing. Any known spell of a level can be cast while that level has uses left, and all spells of a level share those uses. |
| EV-GJS-SPECIALSLOT | E2 | Specialist mages get one more slot for each spell level they can cast. |

## Unresolved questions

- Does BG2:EE behave as GemRB does on each of these rules?
- What happens to copies already memorized when the number of slots falls?
- Does an interrupted rest, or one shorter than 8 hours, restore any copies?
- Does an interrupted casting also cost a sorcerer one use?
- How does a spell drain treat a sorcerer, and which copy goes first within one level?
- How many slots does each class get at each level? The facts give no table.

## Omitted sections

- **Observable behaviour**: the facts collected so far do not cover it.
- **Inputs**: the facts collected so far do not cover it.
- **Outputs**: the facts collected so far do not cover it.
- **Preconditions**: the facts collected so far do not cover it.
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
