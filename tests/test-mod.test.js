import assert from 'node:assert/strict';
import { test } from 'node:test';
import { ROOT, findExperiment } from '../tools/lib/project.js';
import { testMod } from '../tools/test-mod/build.js';

test('the test mod covers every condition of the damage experiment', async () => {
  const files = await testMod(ROOT);
  const { data } = await findExperiment(ROOT, 'COMBAT-DAMAGE-001');
  const names = Object.keys(files);
  for (const name of names) assert.match(name, /^ZR[A-Z0-9]{1,6}\.(ITM|CRE)$/);

  const damages = names.filter((n) => n.startsWith('ZRDMG')).map((n) => {
    const b = files[n];
    return b[0x72 + 0x18] * b[0x72 + 0x16] + b.readInt16LE(0x72 + 0x1a);
  });
  assert.deepEqual(damages, data.parameters.damage);

  const worn = names.filter((n) => n.startsWith('ZRTGT')).map((n) => {
    const b = files[n];
    const items = b.readUInt32LE(0x2bc);
    const ring = b.toString('latin1', items, items + 8);
    return files[`${ring}.ITM`].readInt32LE(0x72 + 0x04);
  });
  assert.deepEqual(worn, data.parameters.resistancePercent);
});

test('test mod files have the size their own tables describe', async () => {
  for (const [name, b] of Object.entries(await testMod(ROOT))) {
    if (name.endsWith('.ITM')) {
      assert.equal(b.length, b.readUInt32LE(0x6a) + b.readUInt16LE(0x70) * 0x30, name);
    } else {
      assert.equal(b.length, b.readUInt32LE(0x2b8) + 80, name);
      assert.equal(b.readUInt32LE(0x2b8), b.readUInt32LE(0x2bc) + b.readUInt32LE(0x2c0) * 0x14, name);
    }
  }
});
