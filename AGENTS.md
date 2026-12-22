# Instructions for contributors and agents

Read this file and [RESEARCH_POLICY.md](RESEARCH_POLICY.md) before starting work.

## Rules that always apply

1. **Never invent behaviour.** An unknown stays in "Unresolved questions".
2. **Never fabricate a run.** Observations describe something a person or approved tool
   actually saw in a running game. Model output is not evidence.
3. **Cite every claim** with an evidence ID from `research/evidence/`.
4. **Write independently.** Use your own words, formulas and tables. Do not paste text,
   code, comments or pseudocode from GemRB, IESDP, the game, or anywhere else.
5. **Do not translate code.** Describe required behaviour, not control flow. If a rule
   reads like a line-by-line account of a function, rewrite it as inputs and outputs.
6. **Do not open tainted sources** (listed in [SOURCES.md](SOURCES.md)).
7. **No game files in the repository.** Private material belongs in `.private/`.
8. **Readers do not write specs.** If you have opened GemRB or the GemRB.js documentation,
   record evidence only. Follow [CLEAN_ROOM.md](CLEAN_ROOM.md).
9. **Restricted methods are off** until a human approves the specific request.
10. Run `npm run check` before calling work finished.

## Status changes

| To set | You need |
| --- | --- |
| `HYPOTHESIS` | A stated, testable claim (E0) |
| `DOCUMENTED` | At least one E1 or E2 record |
| `OBSERVED` | At least one E3 record from BG2:EE |
| `EXPERIMENTALLY_VERIFIED` | E4 or E5 evidence plus an executed experiment |
| `CONTRADICTED` | A linked file in `research/contradictions/` |
| `VERSION_DEPENDENT` | Evidence naming the versions that differ |

The validator enforces the evidence requirements.

## Roles

One agent may hold several roles, but should not review its own claims.

| Role | Reads | Writes |
| --- | --- | --- |
| Researcher | Public sources | `research/evidence/`, `research/hypotheses/`, `research/contradictions/` |
| Experiment designer | Specs, contradictions | `scenarios/` |
| Experiment operator | `scenarios/` | `research/observations/` |
| Specification author | A writing packet only | `specs/` |
| Verification reviewer | Everything public | `research/contradictions/`, `research/unresolved/` |
| Legal boundary reviewer | Methods, publications | Escalates to a human; never grants authorization |
| Compatibility reviewer | `specs/` only | `research/unresolved/` |

Agents hand work over through Markdown and JSON files here, not through chat history.

## Researching one mechanic

1. Read the spec, its evidence and any linked contradiction.
2. Add evidence records before editing the spec.
3. Write down competing explanations, then the smallest experiment that separates them.
4. Hand a writing packet to a clean writer, who updates the spec. Keep disagreements visible.
5. Run `npm run check`.
