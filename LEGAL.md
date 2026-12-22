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
| GemRB | GPL-2.0-or-later | Copied code or documentation would carry GPL terms. State facts in original words and cite. |
| IESDP | No licence declared in its repository | Treat as all rights reserved: cite and paraphrase, do not copy pages. |
| Forum posts | Copyright of their authors | Cite and summarise. |

Facts and rules are described here; the sources' wording and code are not.

## Clean-room limitation

The initial baseline was produced by an AI agent that **read GemRB's C++ source** as well
as documentation. GemRB is an independent implementation, not the proprietary engine, but
this means the baseline is not a strict clean room with respect to GemRB's GPL code. A
future implementer who wants distance from that code should work from `specs/` only.

## Questions for a human or lawyer

1. What does the specific BG2:EE licence say about testing, modding and analysis?
2. Does the planned engine need a clean-room separation from GemRB's code?
3. Which licence should the published specifications use?
