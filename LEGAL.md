# Legal orientation

**This is not legal advice.** It was written without review of the applicable game
licence and without a formal Finnish legal opinion. The article summaries are
orientation notes; check them against the official texts before relying on them.

## Framework

| Provision | Relevance |
| --- | --- |
| Directive 2009/24/EC, Art. 1(2) | Protects a program's expression, not the ideas and principles underlying it |
| Directive 2009/24/EC, Art. 5(3) | Lawful users may observe, study or test a program's functioning while performing acts they are entitled to perform |
| Directive 2009/24/EC, Art. 6 | Permits decompilation only under narrow conditions tied to interoperability, and restricts use of the results |
| Finnish Copyright Act, Sections 25 j and 25 k | National provisions on use of computer programs and on decompilation |
| CJEU C-406/10, *SAS Institute v World Programming* | Functionality, programming languages and data file formats are not protected as such as program expression |

None of these is a blanket authorization for reverse engineering. Art. 6 in particular
does not obviously cover writing a competing engine, so this project does not rely on it.

## Position taken here

- Research means observing a lawfully acquired installation and reading public material.
- Decompilation is disabled. Debugging, instrumentation and executable modification are
  restricted (see [RESEARCH_POLICY.md](RESEARCH_POLICY.md)).
- Specifications describe function, in original wording.
- Game data, text, art, sound and executables are never stored or redistributed here.

## Third-party sources

| Source | Terms | Consequence |
| --- | --- | --- |
| GemRB, and the GemRB.js port | GPL-2.0-or-later | Copied code or documentation would carry GPL terms. State facts in original words and cite. |
| IESDP | No licence declared in its repository | Treat as all rights reserved: cite and paraphrase, do not copy pages. |
| Forum posts | Copyright of their authors | Cite and summarise. |

Facts and rules are described here; the sources' wording and code are not.

## This project's licence

The project's own specifications, data and tools are under the [MIT licence](LICENSE),
chosen by the project owner on 2026-12-22. MIT covers only original material. Any copied
GPL code or text could not be released under it, which is one more reason never to paste.

## Separation from GemRB

GemRB is an independent implementation, not the proprietary engine, but its code is under
the GPL. The project aims to stay clear of it. Specifications are written from neutral
facts by writers who do not see GemRB; [CLEAN_ROOM.md](CLEAN_ROOM.md) describes the process
and its limits. An implementer should work from `specs/` and fixtures only.

## Questions for a human or lawyer

1. What does the specific BG2:EE licence say about testing, modding and analysis?
2. Is the process in [CLEAN_ROOM.md](CLEAN_ROOM.md) enough for the planned engine, given that
   an AI model did both the reading and the writing?
