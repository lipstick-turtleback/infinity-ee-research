import { createHash } from 'node:crypto';
import { createReadStream } from 'node:fs';
import { open, stat } from 'node:fs/promises';

/**
 * Describe a resource without exposing its content: only the 8-byte
 * signature/version header, the size and a hash are returned.
 */
export async function inspect(file) {
  const { size } = await stat(file);
  const handle = await open(file);
  const header = Buffer.alloc(8);
  try {
    await handle.read(header, 0, 8, 0);
  } finally {
    await handle.close();
  }
  const ascii = header.toString('latin1');
  const known = /^[A-Z0-9 ]{4}V\d(\.\d)? */.test(ascii) || /^2DA\s/.test(ascii);
  const hash = createHash('sha256');
  for await (const chunk of createReadStream(file)) hash.update(chunk);
  return {
    signature: known ? ascii.slice(0, 4).trim() : null,
    version: known && !ascii.startsWith('2DA') ? ascii.slice(4).trim() : null,
    size,
    sha256: hash.digest('hex'),
  };
}
