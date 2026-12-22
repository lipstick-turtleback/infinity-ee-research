# Research policy

## Allowed by default

Observing a lawfully acquired installation; controlled gameplay experiments; reading
public documentation and independent open-source implementations; making original
synthetic test resources; reading logs and saves the game itself produces; capturing
timing and state changes from the outside.

## Prohibited

- Copying, translating, reconstructing or publishing proprietary code.
- Redistributing game assets, executables, dialogue, music, fonts or artwork.
- Circumventing DRM, licensing or access controls, or obtaining unauthorized copies.
- Sending proprietary binaries or resources to external services, including AI services.
- Copying the game's visual or expressive UI design.

## Restricted: human approval required first

Debugger attachment, runtime instrumentation, executable modification, decompilation.
**No restricted method is currently approved.** To request one, add a file to
`research/unresolved/` stating:

1. the research objective;
2. why ordinary observation cannot answer it;
3. what public information was checked;
4. the legal limits that apply;
5. the narrowest scope that would work.

Approval by a human is necessary, but it is not itself legal authorization.

> EEex and InfinityLoader work by modifying the running game. Their public documentation
> may be read, but *running* them counts as runtime instrumentation and needs approval.

## Tainted secondary sources

Public does not mean clean. While building the baseline we found that some community
sources contain or rely on reverse-engineered proprietary code:

| Where | What | Rule |
| --- | --- | --- |
| `alexbatalov/iwd2-re`, cited in a GemRB comment | A reconstruction of a proprietary Infinity Engine executable | Do not open, cite as evidence, or summarise |
| GemRB comments saying a detail is known or confirmed "by RE" | Claims resting on reverse engineering | Usable only as a pointer to an experiment. Mark `provenanceRisk: "re-derived"`; never raise confidence because of it |
| Some IESDP pages, for example opcode 206 | Short fragments that look like decompiled code | Do not copy or paraphrase the fragment. Use only the surrounding functional description |

If you meet another such source, stop reading, add it here and to
[SOURCES.md](SOURCES.md), and carry on from a different source.

## Separation

| Zone | Location | May contain |
| --- | --- | --- |
| Game installation | Outside the repository | Proprietary files |
| Private notes | `.private/` (ignored by Git) | Screenshots, saves, raw logs |
| Research record | `research/`, `scenarios/` | Original observations and test designs |
| Writing packet | Outside the repository | Neutral facts for specification writers |
| Publishable specs | `specs/`, `fixtures/synthetic/` | Independent descriptions only |
| Future engine | A different repository | Receives `specs/` and fixtures only |

[CLEAN_ROOM.md](CLEAN_ROOM.md) keeps readers of GPL code and writers of specifications apart.

Rule values such as a numeric bonus are stated where a mechanic needs them, preferably
as a formula. Do not reproduce whole game data tables.
