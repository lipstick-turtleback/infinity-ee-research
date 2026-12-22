import assert from 'node:assert/strict';
import { mkdtemp, readdir, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { loadEvidence, ROOT } from '../tools/lib/project.js';
import { findCodeNames } from '../tools/lib/leaks.js';
import { factSheets, writePacket } from '../tools/writing-packet/packet.js';

const sheets = await factSheets(ROOT);
const evidence = (await loadEvidence(ROOT)).map((e) => e.data);

test('every fact reaches each specification it is about', () => {
  for (const e of evidence) for (const topic of e.topics) {
    assert.ok(sheets[`facts/${topic}.md`].includes(`**${e.id}**`), `${e.id} missing from ${topic}`);
  }
});

test('fact sheets do not lead a writer back to the source', () => {
  const text = Object.values(sheets).join('\n');
  assert.deepEqual(findCodeNames(text), []);
  assert.doesNotMatch(text, /https?:|docs\/engine|\.md:\d/);
  for (const e of evidence.filter((x) => x.sourceId === 'grb-js-docs')) assert.ok(!text.includes(e.locator));
});

test('a packet holds only the rules, the template and the facts, and needs an empty folder', async () => {
  const folder = await mkdtemp(path.join(os.tmpdir(), 'packet-'));
  await writePacket(ROOT, folder);
  assert.deepEqual((await readdir(folder)).sort(), ['CLEAN_ROOM.md', 'TEMPLATE.txt', 'facts']);
  await writeFile(path.join(folder, 'extra.txt'), '');
  await assert.rejects(writePacket(ROOT, folder), /not empty/);
});
