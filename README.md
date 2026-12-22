# infinity-ee-research

A behavioural research laboratory for *Baldur's Gate II: Enhanced Edition* (BG2:EE).
It produces Markdown specifications of what the engine observably **does**, detailed
enough for someone else to implement the mechanics independently in JavaScript.

It is not an engine, a port, or a decompilation project, and contains no game files.

## Read first

| File | Why |
| --- | --- |
| [AGENTS.md](AGENTS.md) | Working rules for every human or AI contributor |
| [RESEARCH_POLICY.md](RESEARCH_POLICY.md) | What methods and sources are allowed |
| [CLEAN_ROOM.md](CLEAN_ROOM.md) | How specifications stay separate from GemRB's GPL code |
| [LEGAL.md](LEGAL.md) | Legal orientation (not legal advice) |
| [METHODOLOGY.md](METHODOLOGY.md) | How a claim becomes a specification |
| [PROGRESS.md](PROGRESS.md) | Generated dashboard of real coverage |
| [ROADMAP.md](ROADMAP.md) | Phases and next tasks |
| [specs/INDEX.md](specs/INDEX.md) | All specifications and their status |

## How far to trust a specification

Check `Status` and `Confidence` in its metadata. `DOCUMENTED` means that public sources
say so; it does **not** mean anyone here has confirmed it in BG2:EE. Only
`EXPERIMENTALLY_VERIFIED` is backed by recorded experiments. A file marked
`NOT_RESEARCHED` is an inventory placeholder with no findings.

## Commands

Requires Node.js 22 or newer. There are no dependencies to install.

```bash
npm run check
```

| Command | Purpose |
| --- | --- |
| `npm test` | Test the tooling |
| `npm run validate` | Check specs, evidence, experiments, links and forbidden files |
| `npm run coverage` | Regenerate `PROGRESS.md`, `specs/INDEX.md` and `reports/coverage.json` |
| `npm run scaffold` | Create placeholders for inventory entries that have no file |
| `npm run packet -- <folder>` | Export the facts a clean specification writer may read |
| `npm run experiment -- list` | List experiments; `plan <ID>` prints an operator checklist |
| `npm run scenarios -- <ID>` | Expand an experiment's parameters into scenarios |
| `npm run observe -- --help` | Record what you saw in the game ([guide](scenarios/OPERATOR_GUIDE.md)) |
| `npm run test-mod` | Build the original test items and creatures into `.private/test-mod` |
| `npm run compare -- a.jsonl b.jsonl` | Report the first divergence between two traces |
| `npm run inspect -- <file>` | Show a resource's header metadata, never its content |

## Connecting your game (optional)

Copy `config/game.example.json` to `config/game.local.json`, or set
`IE_RESEARCH_GAME_DIR`. Local configuration is ignored by Git.

## Licence

[MIT](LICENSE), for this project's own specifications, data and tools. It grants no rights
to the game, GemRB, IESDP or any other cited work. See [LEGAL.md](LEGAL.md).
