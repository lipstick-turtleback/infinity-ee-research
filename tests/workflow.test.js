import assert from 'node:assert/strict';
import { cp, mkdtemp, readFile, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { locateGame } from '../adapters/bg2ee/adapter.js';
import { collect } from '../tools/coverage-reporter/report.js';
import { ROOT, findExperiment } from '../tools/lib/project.js';
import { record } from '../tools/observation-recorder/record.js';
import { scaffold } from '../tools/spec-scaffolder/scaffold.js';
import { validateProject } from '../tools/specification-validator/validator.js';

const ID = 'COMBAT-DAMAGE-001';
const trial = {
  experimentId: ID, operator: 'test', engine: 'bg2ee', inputs: { damage: 11 }, observed: { damageTaken: 6 },
  environment: { gameVersion: 'test-only', platform: 'test', difficulty: 'core-rules', mods: [] },
};

/** Work on a disposable copy, so tests can never touch the real research record. */
async function copy() {
  const root = await mkdtemp(path.join(os.tmpdir(), 'ie-research-'));
  await cp(ROOT, root, { recursive: true, filter: (src) => !/[/\\](\.git|\.private|node_modules)$/.test(src) });
  return root;
}
const edit = async (root, file, change) =>
  writeFile(path.join(root, file), change(await readFile(path.join(root, file), 'utf8')));

test('the repository itself is valid', async () => assert.deepEqual(await validateProject(ROOT), []));

test('recording a BG2:EE trial marks the experiment executed', async () => {
  const root = await copy();
  await record(root, trial);
  assert.equal((await record(root, trial)).trial, 2);
  assert.equal((await findExperiment(root, ID)).data.status, 'executed');
  assert.deepEqual(await validateProject(root), []);
});

test('a GemRB trial does not count as executing the experiment', async () => {
  const root = await copy();
  await record(root, { ...trial, engine: 'gemrb' });
  assert.equal((await findExperiment(root, ID)).data.status, 'not-executed');
});

test('incomplete observations are rejected', async () => {
  const root = await copy();
  await assert.rejects(record(root, { ...trial, operator: undefined }), /Observation rejected/);
  await assert.rejects(record(root, { ...trial, observed: {} }), /at least one observed value/);
});

test('the validator blocks unsupported claims and proprietary files', async () => {
  const root = await copy();
  await edit(root, 'specs/combat/thac0.md', (t) => t.replace(/^- Status: .*$/m, '- Status: EXPERIMENTALLY_VERIFIED').replace(/^- Confidence: .*$/m, '- Confidence: high'));
  await edit(root, `scenarios/combat/${ID}.json`, (t) => t.replace('"not-executed"', '"executed"'));
  await writeFile(path.join(root, 'fixtures/leak.itm'), 'x');
  await writeFile(path.join(root, 'references/bad.md'), '[x](missing.md) EV');
  const errors = (await validateProject(root)).join('\n');
  assert.match(errors, /EXPERIMENTALLY_VERIFIED needs evidence of level E4/);
  assert.match(errors, /confidence "high" needs E4/);
  assert.match(errors, /recorded observations must go together/);
  assert.match(errors, /leak\.itm: proprietary resource type/);
  assert.match(errors, /broken link: missing\.md/);
});

test('scaffolding never overwrites existing research', async () => {
  const root = await copy();
  const before = await readFile(path.join(root, 'specs/combat/thac0.md'), 'utf8');
  assert.deepEqual(await scaffold(root), []);
  assert.equal(await readFile(path.join(root, 'specs/combat/thac0.md'), 'utf8'), before);
});

test('coverage keeps documentation and verification apart', async () => {
  const { specifications: s } = await collect(ROOT);
  assert.ok(s.researched <= s.total && s.verified <= s.observed && s.observed <= s.researched);
});

test('the game locator needs explicit configuration', async () => {
  const root = await mkdtemp(path.join(os.tmpdir(), 'ie-'));
  assert.equal(await locateGame(root, {}), null);
  assert.equal(await locateGame(root, { IE_RESEARCH_GAME_DIR: root }), root);
  await assert.rejects(locateGame(root, { IE_RESEARCH_GAME_DIR: path.join(root, 'nope') }), /does not exist/);
});
