import assert from 'node:assert/strict';
import { mkdtemp, writeFile } from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { test } from 'node:test';
import { inspect } from '../tools/resource-inspector/inspect.js';
import { boundary, cartesian, pairwise, scenariosFor } from '../tools/scenario-generator/generate.js';
import { firstDivergence } from '../tools/trace-comparator/compare.js';

test('cartesian and boundary generation', () => {
  assert.equal(cartesian({ a: [1, 2], b: [1, 2, 3] }).length, 6);
  assert.deepEqual(cartesian({}), [{}]);
  assert.deepEqual(boundary(1, 20), [0, 1, 2, 19, 20, 21]);
  assert.throws(() => boundary(2, 1), RangeError);
});

test('pairwise covers every pair with fewer rows than the full product', () => {
  const parameters = { a: [1, 2, 3], b: ['x', 'y'], c: [true, false], d: [7, 8, 9] };
  const rows = pairwise(parameters);
  const names = Object.keys(parameters);
  for (const [i, p] of names.entries()) for (const q of names.slice(i + 1)) {
    for (const v of parameters[p]) for (const w of parameters[q]) {
      assert.ok(rows.some((r) => r[p] === v && r[q] === w), `${p}=${v}, ${q}=${w}`);
    }
  }
  assert.ok(rows.length < cartesian(parameters).length);
});

test('scenarios have unique ids and reject unknown strategies', () => {
  const list = scenariosFor({ id: 'X-001', parameters: { a: [1, 2] } });
  assert.deepEqual(list.map((s) => s.id), ['X-001-S001', 'X-001-S002']);
  assert.throws(() => scenariosFor({ id: 'X-001' }, 'toString'), /Unknown strategy/);
});

test('the comparator reports the first divergence and ignores recording metadata', () => {
  const left = [{ type: 'hit', damage: 5, recordedAt: 'a' }, { type: 'hit', target: { hp: 3 } }];
  const right = [{ damage: 5, type: 'hit', recordedAt: 'b' }, { type: 'hit', target: { hp: 4 } }];
  assert.deepEqual(firstDivergence(left, right), { event: 2, path: 'target.hp', left: 3, right: 4 });
  assert.equal(firstDivergence(left, structuredClone(left)), null);
  assert.equal(firstDivergence(left, left.slice(0, 1)).path, '(missing event)');
});

test('the inspector reveals header metadata only', async () => {
  const file = path.join(await mkdtemp(path.join(os.tmpdir(), 'ie-')), 'synthetic.bin');
  await writeFile(file, 'ITM V1  private-content');
  const result = await inspect(file);
  assert.equal(result.signature, 'ITM');
  assert.equal(result.size, 23);
  assert.ok(!JSON.stringify(result).includes('private'));
  await writeFile(file, 'hello world');
  assert.equal((await inspect(file)).signature, null);
});
