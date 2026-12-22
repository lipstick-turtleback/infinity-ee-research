# Death and resurrection

## Metadata

- Specification ID: SPEC-CHARACTERS-DEATH-AND-RESURRECTION
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-DEATHPARTY, EV-GJS-DEATHREWARD, EV-GJS-LEVELDRAIN, EV-GJS-LEVELDRAINRAISE, EV-GJS-RAISEAREA, EV-GJS-RAISECOST, EV-GJS-RAISEHP, EV-GJS-STUNDMG, EV-GJS-TEMPLERAISE

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers what happens when a creature dies, how it can be brought back, and how level drain interacts with both.

## Terminology

- **Raising**: bringing a dead creature back to life. "Raise Dead" is the weaker form and "Resurrection" the stronger one.
- **Drained level**: one level removed by level drain and not yet restored.

## Functional rules

All rules here are known only from GemRB. None is confirmed for BG2:EE.

Death:

1. Stunning damage does not kill. If it would, the target keeps 1 hit point and falls unconscious. [EV-GJS-STUNDMG]
2. The more the stunning damage exceeds what was needed, the longer the target stays unconscious. Further blows make it last longer. [EV-GJS-STUNDMG]
3. Dying ends poison, holding, stun, movement and any active mode on the creature that died. [EV-GJS-DEATHREWARD]
4. The killer gains 3 morale if the dead creature was its enemy. [EV-GJS-DEATHREWARD]
5. When a party member dies, the party's scripts are told, and the game may pause automatically. [EV-GJS-DEATHPARTY]

Raising:

6. A raised creature comes back with 1 hit point. The stronger form then restores it to full hit points. [EV-GJS-RAISEHP]
7. Raising takes away no constitution, experience or level. [EV-GJS-RAISECOST]
8. If the dead creature is in a different area, raising brings it to the area where the caster is. [EV-GJS-RAISEAREA]
9. A temple charges more for Raise Dead the higher the level of the dead character. Its price for Resurrection is one and a half times the Raise Dead price. [EV-GJS-TEMPLERAISE]

Level drain:

10. Every drained level costs 4 maximum and 4 current hit points. Neither value can fall below 1 this way. [EV-GJS-LEVELDRAIN]
11. Every drained level also makes all saving throws worse by 1, and reduces lore by 1 and most thief skills by 20. Lock picking keeps its value. [EV-GJS-LEVELDRAIN]
12. The to-hit value becomes worse by 1 for each two drained levels. [EV-GJS-LEVELDRAIN]
13. Level drain leaves experience unchanged. It is still present after death and raising, and only a restoration effect ends it. [EV-GJS-LEVELDRAINRAISE]

## Mathematical formulas

With `n` drained levels [EV-GJS-LEVELDRAIN]:

- drained maximum hit points = max(1, maximum hit points - 4 × n)
- drained current hit points = max(1, current hit points - 4 × n)

Temple prices [EV-GJS-TEMPLERAISE]:

- Resurrection price = 1.5 × Raise Dead price

## Decision tables

| Form of raising | Hit points on return | Constitution, experience and level lost | Evidence |
| --- | --- | --- | --- |
| Raise Dead | 1 | None | [EV-GJS-RAISEHP, EV-GJS-RAISECOST] |
| Resurrection | Full | None | [EV-GJS-RAISEHP, EV-GJS-RAISECOST] |

## Synthetic examples

- A character with 7 of 30 hit points loses two levels. The maximum becomes 30 - 8 = 22. The current value would be 7 - 8 = -1, so it stops at 1. Saving throws are 2 worse and the to-hit value is 1 worse. [EV-GJS-LEVELDRAIN]
- The same character dies and is raised. Both levels are still drained. [EV-GJS-LEVELDRAINRAISE]
- If a temple asks 400 gold for Raise Dead, it asks 600 for Resurrection. The 400 is an invented figure. [EV-GJS-TEMPLERAISE]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-DEATHPARTY | E2 | A party member's death can pause the game automatically and is announced to the party's scripts. |
| EV-GJS-DEATHREWARD | E2 | A creature that kills an enemy gains 3 morale. Death ends poison, holding, stun, movement and modes on the dead creature. |
| EV-GJS-LEVELDRAIN | E2 | Each drained level lowers maximum and current hit points by 4, but never below 1, worsens all saves by 1, lowers most thief skills by 20 and lore by 1. To-hit worsens by 1 for every two levels. Lock picking is not affected. |
| EV-GJS-LEVELDRAINRAISE | E2 | Level drain does not change experience, and it survives death and raising. Only a restoration effect removes it. |
| EV-GJS-RAISEAREA | E2 | A creature raised from another area is moved to the caster's area. |
| EV-GJS-RAISECOST | E2 | Being raised costs no constitution, experience or level. |
| EV-GJS-RAISEHP | E2 | A creature that is raised returns with 1 hit point. The stronger resurrection also restores full hit points. |
| EV-GJS-STUNDMG | E2 | Stunning damage that would kill leaves the target at 1 hit point and unconscious instead. The time unconscious grows with the amount of excess damage; further blows extend it. |
| EV-GJS-TEMPLERAISE | E2 | In temples the price of Raise Dead rises with the level of the dead character. Resurrection costs 150% of that. |

## Unresolved questions

- How long does unconsciousness last for a given amount of excess stunning damage?
- What is the exact temple price for each level, and is it based on the drained or the undrained level?
- Does Resurrection fill hit points to the drained maximum or to the normal one?
- Does an odd number of drained levels round the to-hit loss up or down?
- What happens if level drain removes a creature's last level?
- Are there kinds of death that prevent raising?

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
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
