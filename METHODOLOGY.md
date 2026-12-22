# Methodology

BG2:EE is a **behavioural oracle**: it decides what the correct behaviour is, but says
nothing about how a new engine should be built.

## From question to specification

1. Define the question.
2. Review public documentation, then independent implementations.
3. Record contradictory claims.
4. State competing hypotheses.
5. Design the smallest experiment on which they predict different results.
6. Build synthetic fixtures; run the experiment if a game is available.
7. Record exactly what was seen, then repeat at boundary values.
8. Compare with reference implementations.
9. Update the evidence, then have a clean writer update the spec, its confidence and its
   unresolved questions (see [CLEAN_ROOM.md](CLEAN_ROOM.md)).

## Evidence levels

| Level | Meaning |
| --- | --- |
| E0 | Unverified hypothesis |
| E1 | Public documentation |
| E2 | Independently developed reference implementation |
| E3 | Direct observation in BG2:EE |
| E4 | Reproducible controlled experiment |
| E5 | Several independent experiments covering boundary cases |

GemRB agreeing with IESDP is weaker than it looks: they share contributors and cite each
other, so they are **not independent**. Agreement between them never exceeds E2.

## Confidence

| Value | Use when |
| --- | --- |
| `none` | Nothing has been researched |
| `low` | One source, or sources disagree |
| `medium` | Several public sources agree, not confirmed in BG2:EE |
| `high` | Backed by E4 or E5 |

## Running a BG2:EE experiment

1. Use a **separate copy** of the installation and a fresh save. Record the version shown
   on the main menu, platform, difficulty and every mod.
2. Put all original test creatures, items and spells in that copy's override folder. Make
   them with a public editor such as Near Infinity or WeiDU.
3. Turn on combat feedback, including to-hit rolls, so rolls are visible in the log.
4. Isolate one variable. Unless the experiment is about them, use difficulty with no
   damage modifier, zero luck, no fatigue, no style or proficiency bonuses, and a target
   with no resistances.
5. Prefer fixed outcomes over many trials: a weapon rolling 1d1 plus a constant shows
   rounding in one hit.
6. Record with `npm run observe`. Record failures and surprises too.

## Statistics

For a random mechanic, choose the number of trials *before* running. As a guide,
separating a 5% rate from a 10% rate needs roughly 435 trials per condition (80% power,
5% two-sided significance). `npm run observe -- summary <ID>` reports counts with 95%
Wilson intervals. Do not stop early because the numbers look right.

## Comparing engines

Convert each run to a JSONL trace of normalized events and use `npm run compare`. It
reports the **first** divergence, since later ones are often consequences. A difference
is a finding, not automatically a bug.
