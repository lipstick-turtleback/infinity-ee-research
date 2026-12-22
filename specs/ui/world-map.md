# World map

## Metadata

- Specification ID: SPEC-UI-WORLD-MAP
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-MAPAMBUSH, EV-GJS-MAPAMBUSHONCE, EV-GJS-MAPAMBUSHSHARE, EV-GJS-MAPCLICK, EV-GJS-MAPHOURS, EV-GJS-MAPKNOWN, EV-GJS-MAPSTATUS

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers which places on the world map can be chosen, how long a journey takes, and ambushes on the way.

## Terminology

- **Link**: one connection between places. A route is made of one or more links.

## Functional rules

All rules here are known only from GemRB.

### Places

1. A place has separate marks for being visible, reachable and visited. [EV-GJS-MAPSTATUS]
2. When the party enters a place, it becomes visible and visited. [EV-GJS-MAPSTATUS]
3. The player can choose a place only if it is both visible and reachable. [EV-GJS-MAPCLICK]
4. If several places lie under the pointer, the one nearest to it is chosen. [EV-GJS-MAPCLICK]
5. In BG2 the map never shows a place as unvisited. [EV-GJS-MAPKNOWN]

### Travel time

6. A link takes four hours for each unit of its length. The time shown for a place is the total of the links on the route. [EV-GJS-MAPHOURS]

### Ambushes

7. Each link has its own chance of an ambush. The links are tested in order of travel with a percentile roll. At the first success the party is stopped on that link and later links are not tested. [EV-GJS-MAPAMBUSH]
8. A stored chance of 100 or more makes one ambush certain. The stored chance is then lowered by 100, and the rest is used as an ordinary chance. [EV-GJS-MAPAMBUSHONCE]
9. Few links can lead to an ambush in BG2:EE: 56 of 1,315. [EV-GJS-MAPAMBUSHSHARE]
   - Caveat: this was counted in one installed copy.

## Mathematical formulas

- travel hours = 4 × sum of the lengths of the links on the route [EV-GJS-MAPHOURS]
- after a certain ambush: new stored chance = old stored chance - 100 [EV-GJS-MAPAMBUSHONCE]
- share of links with any ambush chance = 56 / 1,315, or about 4.3% [EV-GJS-MAPAMBUSHSHARE]

## Decision tables

| Visible | Reachable | Can be chosen [EV-GJS-MAPCLICK] |
| --- | --- | --- |
| yes | yes | yes |
| yes | no | no |
| no | yes | no |
| no | no | no |

## Synthetic examples

The routes and chances are made up, except the stored chance of 101, which the fact names.

- A route has links of length 2, 1 and 3. The time shown is 4 × 6 = 24 hours. [EV-GJS-MAPHOURS]
- A route has two links with chances of 10% and 20%. The party is stopped on the first in 10% of journeys. It is stopped on the second in 90% × 20% = 18%. It arrives without an ambush in 72%. [EV-GJS-MAPAMBUSH]
- A link has a stored chance of 101. The first journey along it meets an ambush. After that the chance is 1%. [EV-GJS-MAPAMBUSHONCE]
- A link has a stored chance of 100. The first journey meets an ambush, and later ones never do. [EV-GJS-MAPAMBUSHONCE]

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-MAPAMBUSH | E2 | Each link on a route has a chance of an ambush. Links are tested in order with a percentile roll, and the first success stops the party there. |
| EV-GJS-MAPAMBUSHONCE | E2 | A stored chance of 100 or more forces one ambush. Then 100 is subtracted, and what is left is the ordinary chance: 101 leaves 1%. |
| EV-GJS-MAPAMBUSHSHARE | E2 | In BG2:EE only 56 of the 1,315 links on the world map have any ambush chance. |
| EV-GJS-MAPCLICK | E2 | Only places that are visible and reachable can be chosen. If the pointer is over several, the nearest is taken. |
| EV-GJS-MAPHOURS | E2 | The travel time shown for a place is the sum along the route. Each link on the route counts four hours for each unit of its length. |
| EV-GJS-MAPKNOWN | E2 | In BG2 no place is shown as unvisited. |
| EV-GJS-MAPSTATUS | E2 | Each place on the world map has marks for visible, reachable and visited. Entering a place makes it visible and visited. |

## Unresolved questions

- How does BG2 treat a visible place that the party has not visited: is it drawn as visited, or not drawn? [EV-GJS-MAPKNOWN]
- What does a stored chance of 200 or more do? Lowering it by 100 leaves a value that would again make an ambush certain, though the fact speaks of one ambush. [EV-GJS-MAPAMBUSHONCE]
- How is the route chosen when several lead to the same place?
- What makes a place reachable?
- How much time passes when an ambush stops the party, and can it continue to the same place afterwards?
- Is the stored chance lowered in the saved game, so that it holds for the rest of the game?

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
