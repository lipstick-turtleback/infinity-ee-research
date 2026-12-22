import assert from 'node:assert/strict';
import { test } from 'node:test';
import { findCodeNames } from '../tools/lib/leaks.js';
import { parseJsonl } from '../tools/lib/project.js';
import { validate } from '../tools/lib/schema.js';
import { isSpec, parseSpec, specIdFor } from '../tools/lib/spec.js';
import { tally, wilson } from '../tools/lib/stats.js';

test('schema validation reports each kind of violation', () => {
  const schema = {
    type: 'object', additionalProperties: false, required: ['id', 'n'],
    properties: { id: { type: 'string', pattern: '^A' }, n: { type: 'integer', minimum: 1 }, v: { type: ['string', 'null'] } },
  };
  assert.deepEqual(validate(schema, { id: 'A1', n: 1, v: null }), []);
  assert.equal(validate(schema, { id: 'B', n: 0, x: 1 }).length, 3);
  assert.match(validate(schema, { id: 'A' })[0], /missing "n"/);
  assert.match(validate(schema, { id: 'A', n: 1.5 })[0], /expected integer/);
});

test('an unsupported schema keyword is an error, not a silent pass', () => {
  assert.throws(() => validate({ oneOf: [] }, 1), /Unsupported schema keyword/);
});

test('JSONL errors name the line', () => {
  assert.deepEqual(parseJsonl('{"a":1}\n\n{"a":2}\n'), [{ a: 1 }, { a: 2 }]);
  assert.throws(() => parseJsonl('{}\n{oops', 'x.jsonl'), /x\.jsonl:2/);
});

test('specification ids come from the full path, so equal names do not collide', () => {
  assert.equal(specIdFor('specs/ai/target-selection.md'), 'SPEC-AI-TARGET-SELECTION');
  assert.notEqual(specIdFor('specs/ai/target-selection.md'), specIdFor('specs/combat/target-selection.md'));
  assert.ok(!isSpec('specs/ui/INDEX.md'));
});

test('parseSpec reads metadata, sections and omissions', () => {
  const spec = parseSpec('# T\n\n## Metadata\n\n- Status: DOCUMENTED\n- Evidence IDs: EV-A, EV-B-1\n\n## Purpose\n\nText\n\n## Omitted sections\n\n- **Inputs**: none\n');
  assert.equal(spec.title, 'T');
  assert.deepEqual(spec.meta.evidence, ['EV-A', 'EV-B-1']);
  assert.equal(spec.sections.get('Purpose'), 'Text');
  assert.deepEqual(spec.omitted, ['Inputs']);
});

test('Wilson interval matches published reference values', () => {
  const { low, high } = wilson(10, 100);
  assert.ok(Math.abs(low - 0.0552) < 1e-3 && Math.abs(high - 0.1744) < 1e-3);
  assert.equal(wilson(0, 20).low, 0);
  assert.throws(() => wilson(1, 0), RangeError);
});

test('tally groups equal values', () => {
  assert.deepEqual(tally([{ d: 5 }, { d: 6 }, { d: 5 }]), [{ value: { d: 5 }, count: 2 }, { value: { d: 6 }, count: 1 }]);
});

test('code names are found, ordinary rule text is not', () => {
  assert.deepEqual(findCodeNames('IE_HITPOINTS, fx_damage, Actor::Die, Map.cpp and GetStat(x)').length, 5);
  assert.deepEqual(findCodeNames('THAC0 is 20 (see COMBAT-THAC0-001, EV-GEMRB-TOHIT). BG2:EE uses max(1, damage).'), []);
});
