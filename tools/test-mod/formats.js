/**
 * Writers for the two game resource formats the test mod needs. The layouts follow the
 * IESDP pages for ITM V1, EFF V1 and CRE V1.0. Fields not set here stay zero.
 */

const NO_TEXT = 0xffffffff;
const HEADER = 0x72;
const ABILITY = 0x38;
const EFFECT = 0x30;
const CREATURE = 0x2d4;
const ITEM_ENTRY = 0x14;

/** Order of equipment slots in a creature file. The last two words select the weapon. */
const SLOT_COUNT = 38;
const LEFT_RING = 4;
const FISTS = 1000;

const text = (buffer, value, offset, length) => {
  if (!/^[\x20-\x7e]*$/.test(value) || value.length > length) throw new Error(`Bad resource text: ${value}`);
  buffer.write(value, offset, 'latin1');
};

/** An effect that lasts while the item is worn. */
function effect({ opcode, amount, mode }) {
  const b = Buffer.alloc(EFFECT);
  b.writeUInt16LE(opcode, 0x00);
  b[0x02] = 1; // target: the wearer
  b.writeInt32LE(amount, 0x04);
  b.writeUInt32LE(mode, 0x08);
  b[0x0c] = 2; // timing: while equipped
  b[0x12] = 100; // always applies
  return b;
}

/** A melee attack dealing exactly `damage` crushing damage, without strength bonuses. */
function meleeAttack({ damage, toHit }) {
  const b = Buffer.alloc(ABILITY);
  b[0x00] = 1; // melee
  b[0x02] = 1; // weapon slot
  b[0x0c] = 1; // targets a creature
  b[0x0d] = 1;
  b.writeUInt16LE(1, 0x0e); // range
  b.writeInt16LE(toHit, 0x14);
  b[0x16] = 1; // one die with one side
  b[0x18] = 1;
  b.writeInt16LE(damage - 1, 0x1a);
  b.writeUInt16LE(2, 0x1c); // crushing
  b.writeUInt16LE(1, 0x2a); // no projectile
  [34, 33, 33].forEach((share, i) => b.writeUInt16LE(share, 0x2c + i * 2));
  return b;
}

export function item({ type, icon, animation = '  ', attack, effects = [] }) {
  const b = Buffer.alloc(HEADER);
  text(b, 'ITM V1  ', 0x00, 8);
  for (const at of [0x08, 0x0c, 0x50, 0x54]) b.writeUInt32LE(NO_TEXT, at);
  b.writeUInt32LE(0x0c, 0x18); // can be moved, and is shown on the ground
  b.writeUInt16LE(type, 0x1c);
  text(b, animation, 0x22, 2);
  b.writeUInt16LE(1, 0x38); // stack size
  text(b, icon, 0x3a, 8);
  const abilities = attack ? [meleeAttack(attack)] : [];
  b.writeUInt32LE(HEADER, 0x64);
  b.writeUInt16LE(abilities.length, 0x68);
  b.writeUInt32LE(HEADER + abilities.length * ABILITY, 0x6a);
  b.writeUInt16LE(effects.length, 0x70);
  return Buffer.concat([b, ...abilities, ...effects.map(effect)]);
}

/** A hostile human without scripts, spells or weapons, optionally wearing one ring. */
export function creature({ hitPoints, maxHitPoints, armorClass, ring }) {
  const b = Buffer.alloc(CREATURE);
  text(b, 'CRE V1.0', 0x00, 8);
  b.writeUInt32LE(NO_TEXT, 0x08);
  b.writeUInt32LE(NO_TEXT, 0x0c);
  b.writeUInt16LE(hitPoints, 0x24);
  b.writeUInt16LE(maxHitPoints, 0x26);
  b.writeUInt32LE(0x6100, 0x28); // male human fighter
  b[0x33] = 1; // effect structure version
  b.writeInt16LE(armorClass, 0x46);
  b.writeInt16LE(armorClass, 0x48);
  b[0x52] = 20; // THAC0
  b.fill(20, 0x54, 0x59); // saving throws
  b.fill(0xff, 0xa4, 0x234); // no voice lines
  b[0x234] = 1; // level
  b[0x237] = 1; // male
  b[0x238] = 10; // strength
  b.fill(10, 0x23a, 0x240); // other abilities and morale
  b[0x270] = 255; // enemy
  b[0x271] = 1; // humanoid
  b[0x272] = 1; // human
  b[0x273] = 2; // fighter
  b[0x275] = 1; // male
  b[0x27b] = 0x22; // true neutral

  const items = Buffer.alloc(ring ? ITEM_ENTRY : 0);
  if (ring) {
    text(items, ring, 0, 8);
    items.writeUInt32LE(0b1001, 0x10); // identified, not dropped on death
  }
  const slots = Buffer.alloc((SLOT_COUNT + 2) * 2, 0xff);
  if (ring) slots.writeUInt16LE(0, LEFT_RING * 2);
  slots.writeUInt16LE(FISTS, SLOT_COUNT * 2);
  slots.writeUInt16LE(0, SLOT_COUNT * 2 + 2);

  for (const at of [0x2a0, 0x2a8, 0x2b0, 0x2bc, 0x2c4]) b.writeUInt32LE(CREATURE, at);
  b.writeUInt32LE(CREATURE + items.length, 0x2b8);
  b.writeUInt32LE(ring ? 1 : 0, 0x2c0);
  return Buffer.concat([b, items, slots]);
}
