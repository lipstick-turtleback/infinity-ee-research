# Source registry

The machine-readable registry is [references/sources.json](references/sources.json).
Individual claims are in [research/evidence/public-sources.json](research/evidence/public-sources.json).

"Catalogued" means the source is known but has **not** been read for evidence.

| Source | Licence | State | Limitations |
| --- | --- | --- | --- |
| [Infinity Engine Structures Description Project](https://gibberlings3.github.io/iesdp/) | None declared in the repository | reviewed in part | Community documentation. Shares contributors with GemRB. Some pages contain fragments that look decompiled; those are excluded. |
| [GemRB source code](https://github.com/gemrb/gemrb) | GPL-2.0-or-later | reviewed in part | A comparison implementation, not ground truth. Some comments rely on reverse engineering. |
| [GemRB written documentation (gemrb/docs/en)](https://github.com/gemrb/gemrb/tree/master/gemrb/docs/en) | GPL-2.0-or-later | reviewed | The project itself describes these documents as old and very specific. Many describe GemRB extensions rather than original behaviour. |
| [GemRB.js mechanics documentation](https://github.com/lipstick-turtleback/grb-js) | GPL-2.0-or-later | reviewed in part | Describes a JavaScript port of GemRB and follows its code closely, so it is not independent of GemRB. Clean-room readers only. |
| [Beamdog Forums: Luck, what it is and how it works](https://forums.beamdog.com/discussion/61569/luck-what-it-is-and-how-it-works) | Copyright of the authors | reviewed in part | Player tests without recorded protocols. One contributor cites engine internals; those posts are excluded. |
| [Beamdog Forums: Attack Roll](https://forums.beamdog.com/discussion/comment/583423) | Copyright of the authors | reviewed | A few combat-log lines from BG2:EE 1.2 on iPad. |
| [Beamdog Forums: Old timer newbie tips](https://forums.beamdog.com/discussion/comment/427321) | Copyright of the authors | reviewed in part | Player advice without test data. |
| [Near Infinity](https://github.com/Argent77/NearInfinity) | LGPL-2.1 | catalogued | Editor for building synthetic test resources. Not yet used. |
| [WeiDU](https://github.com/WeiDUorg/weidu) | GPL-2.0 | catalogued | Mod installer useful for packaging test resources. Not yet used. |
| [EEex](https://github.com/Bubb13/EEex) | None declared in the repository | catalogued | Modifies the running game: using it is a restricted method. Not reviewed. |
| [InfinityLoader](https://github.com/Bubb13/InfinityLoader) | None declared in the repository | catalogued | As EEex. Not reviewed. |
| [Beamdog patch 2.6 announcement](https://www.beamdog.com/news/patch-26-launches-today/) | Copyright Beamdog | catalogued | A search of the page found no core combat rule changes. The full forum change list was not reviewed. |

All were accessed on 2026-12-22. Revisions are pinned in the registry.

## Excluded sources

| Source | Why |
| --- | --- |
| `alexbatalov/iwd2-re` on GitHub | Reconstructs a proprietary Infinity Engine executable. GemRB cites it in one comment. It was not opened. |
| Forum posts that describe engine internals | Rely on disassembly. Met in the luck thread and not used as evidence. |
| Code-like fragments in IESDP pages | Appear to be decompiled. Met on the page for opcode 206. |

## Not independent of each other

GemRB.js is a port of GemRB and repeats its behaviour. GemRB and IESDP share contributors and cite each other. Where they agree, treat that as
one source, not several.
