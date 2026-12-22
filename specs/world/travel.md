# Travel

## Metadata

- Specification ID: SPEC-WORLD-TRAVEL
- Status: DOCUMENTED
- Confidence: low
- Game versions: BG2:EE per public sources; exact versions not established
- Last verified: never
- Evidence IDs: EV-GJS-MAPAMBUSH, EV-GJS-MAPAMBUSHONCE, EV-GJS-MAPAMBUSHSHARE, EV-GJS-MAPHOURS, EV-GJS-TRAVELTIME

> Based on public sources only. Nothing here has been confirmed in BG2:EE by this project.

## Purpose

This specification covers journeys between areas on the world map: how long they take and how an ambush can stop them.

## Terminology

- **Link**: one step of a route on the world map. A route is made of one or more links.

## Functional rules

All rules are known only from GemRB.

### Travel time

1. In GemRB, a journey on the world map uses up game time according to distance. [EV-GJS-TRAVELTIME]
2. In GemRB, each link counts four hours for each unit of its length. The time shown for a place is the sum along the route. [EV-GJS-MAPHOURS]

### Ambushes

3. In GemRB, an encounter can interrupt a journey. [EV-GJS-TRAVELTIME]
4. In GemRB, each link has a chance of an ambush. Links are tested in order with a percentile roll. The first success stops the party there. [EV-GJS-MAPAMBUSH]
5. In GemRB, a stored chance of 100 or more forces one ambush. Then 100 is subtracted, and what is left is the ordinary chance. [EV-GJS-MAPAMBUSHONCE]
6. In BG2:EE, only 56 of the 1,315 links on the world map have any ambush chance. That is about 4%. [EV-GJS-MAPAMBUSHSHARE]
   - Caveat: this was counted in one installed copy.

## Mathematical formulas

- hours = 4 × sum of the lengths of all links on the route [EV-GJS-MAPHOURS]
- chance that a route has no ambush = the product of (1 - chance / 100) over its links, if every stored chance is below 100 [EV-GJS-MAPAMBUSH]

## Synthetic examples

The routes and chances are made up.

- Two links of length 2 and 3 take 4 × 2 + 4 × 3 = 20 hours. [EV-GJS-MAPHOURS]
- The first link has an ambush chance of 10% and the second 20%. The party is stopped on the first link 10% of the time and on the second 0.9 × 20% = 18% of the time. It arrives without an ambush 72% of the time. [EV-GJS-MAPAMBUSH]

Stored chances, for one link [EV-GJS-MAPAMBUSHONCE]:

| Stored chance | This journey | Ordinary chance afterwards |
| --- | --- | --- |
| 30 | 30% | 30% |
| 100 | Certain | 0% |
| 101 | Certain | 1% |
| 130 | Certain | 30% |

## Evidence

| ID | Level | Fact |
| --- | --- | --- |
| EV-GJS-MAPAMBUSH | E2 | Each link on a route has a chance of an ambush. Links are tested in order with a percentile roll, and the first success stops the party there. |
| EV-GJS-MAPAMBUSHONCE | E2 | A stored chance of 100 or more forces one ambush. Then 100 is subtracted, and what is left is the ordinary chance: 101 leaves 1%. |
| EV-GJS-MAPAMBUSHSHARE | E2 | In BG2:EE only 56 of the 1,315 links on the world map have any ambush chance. |
| EV-GJS-MAPHOURS | E2 | The travel time shown for a place is the sum along the route. Each link on the route counts four hours for each unit of its length. |
| EV-GJS-TRAVELTIME | E2 | Travel between areas on the world map takes game time according to distance, and can be interrupted by an encounter. |

## Unresolved questions

- If an earlier link stops the party, does a forced ambush on a later link remain for another journey?
- Does a stored chance of 200 or more force more than one ambush?
- Which area and which creatures are used for an ambush?
- After an ambush, does the journey go on to its goal, and is the time for the remaining links still charged?
- If several routes lead to a place, which one is used?
- Does BG2:EE test ambushes and count hours in the same way?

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
- **Experiment scenarios**: the facts collected so far do not cover it.
- **Acceptance criteria**: the facts collected so far do not cover it.
- **Comparison with GemRB**: the facts collected so far do not cover it.
- **Version differences**: the facts collected so far do not cover it.
- **Implementation considerations**: the facts collected so far do not cover it.
