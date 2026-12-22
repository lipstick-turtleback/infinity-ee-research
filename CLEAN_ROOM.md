# Clean-room process

Specifications here must not carry over text or structure from GemRB's GPL code, or from
documentation that follows that code closely. Reading and writing are therefore separate.

| Role | May read | Produces |
| --- | --- | --- |
| Reader | Public sources, GemRB, GemRB.js documentation | Evidence records only |
| Writer | One writing packet, and nothing else | Specifications |
| Checker | Specifications and evidence | Corrections sent back as facts |

A person or agent that has been a reader never writes or edits the rules in `specs/`. If a
specification is wrong, the reader corrects the evidence and a writer rewrites the text.

## Rules for readers

1. Record what the game does, not how a program does it: conditions, results and numbers.
2. One fact per record, in your own words. No code names, constants, function names, file
   offsets or bit masks in `claim` or `caveats`. The `locator` says where the fact was found.
3. Mention order only where a player could notice it.
4. State single values a rule needs. Do not reproduce whole data tables.
5. List in `topics` the specifications the fact is about.

## Rules for writers

1. Read only the packet: this file, `TEMPLATE.txt` and the sheets in `facts/`. Do not open
   GemRB, GemRB.js, IESDP, earlier versions of a specification, or the web. Do not add
   anything you remember about the game or its engines.
2. Every rule cites the evidence IDs it rests on, in square brackets.
3. Never fill a gap with a guess. A gap goes under "Unresolved questions".
4. Where facts disagree, state both and name the contradiction. Do not pick a winner.
5. Choose your own structure, wording, formulas and examples. Do not just list the facts.
6. An example or decision table must follow from the cited facts by arithmetic alone.
7. Keep caveats visible next to the rule they affect.

## Running it

```bash
npm run packet -- ../ee-writing-packet
```

This writes the packet to an empty folder outside the repository. Fact sheets name the
origin of each fact, but leave out locators so that a writer has nothing to follow.

`npm run validate` rejects code names in specifications and in evidence claims.

## Limits

- This lowers the risk of copying. It is not legal advice and no lawyer has reviewed it.
- On 2026-12-22 the reader and the writers were instances of the same AI model, which may
  have seen GemRB in training. Separate instances are weaker than separate people.
- The first set of specifications was written by an agent that had read GemRB's source.
  It was replaced, and removed from the Git history before anything was published.
- Facts taken from GemRB still describe GemRB. Only experiments show what BG2:EE does.
