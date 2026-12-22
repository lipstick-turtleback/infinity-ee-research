import { mkdir, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { findExperiment } from '../lib/project.js';
import { creature, item } from './formats.js';

const MACE = 0x11;
const RING = 0x0a;
const SET = 1; // effect mode: replace the value
const THAC0 = 54;
const CRUSHING_RESISTANCE = 87;
const ALWAYS_HITS = 32767;

const code = (n) => (n < 0 ? `M${String(-n).padStart(2, '0')}` : String(n).padStart(3, '0'));
const weapon = (damage, toHit, icon) => item({ type: MACE, icon, animation: 'MC', attack: { damage, toHit } });
const ring = (opcode, amount, icon) => item({ type: RING, icon, effects: [{ opcode, amount, mode: SET }] });

/** Build every file from the two experiment definitions, so that mod and design cannot differ. */
export async function testMod(root) {
  const [{ data: thac0 }, { data: rounding }] = await Promise.all(
    ['COMBAT-THAC0-001', 'COMBAT-DAMAGE-001'].map((id) => findExperiment(root, id)),
  );
  const { hitPoints } = rounding.initialState.target;
  const target = (extra) => creature({ hitPoints, maxHitPoints: hitPoints * 2, armorClass: 10, ...extra });

  const files = {
    'ZRHIT.ITM': weapon(1, 0, 'IBLUN01'),
    'ZRTHAC.ITM': ring(THAC0, thac0.initialState.attacker.thac0, 'IRING01'),
    'ZRTARGET.CRE': target({ armorClass: thac0.initialState.target.armorClass }),
  };
  for (const damage of rounding.parameters.damage) {
    files[`ZRDMG${code(damage)}.ITM`] = weapon(damage, ALWAYS_HITS, 'IBLUN02');
  }
  for (const percent of rounding.parameters.resistancePercent) {
    files[`ZRRES${code(percent)}.ITM`] = ring(CRUSHING_RESISTANCE, percent, 'IRING02');
    files[`ZRTGT${code(percent)}.CRE`] = target({ ring: `ZRRES${code(percent)}` });
  }
  return files;
}

export async function writeTestMod(root, folder) {
  await mkdir(folder, { recursive: true });
  if ((await readdir(folder)).length) throw new Error(`Folder is not empty: ${folder}`);
  const files = await testMod(root);
  for (const [name, bytes] of Object.entries(files)) await writeFile(path.join(folder, name), bytes);
  return Object.keys(files);
}
