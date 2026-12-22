import { readFile } from 'node:fs/promises';
import { parseJsonl, runCli } from '../lib/project.js';
import { firstDivergence } from './compare.js';

runCli(async (files) => {
  if (files.length !== 2) throw new Error('Usage: npm run compare -- <left.jsonl> <right.jsonl>');
  const [left, right] = await Promise.all(files.map(async (f) => parseJsonl(await readFile(f, 'utf8'), f)));
  const found = firstDivergence(left, right);
  if (!found) {
    console.log(`No divergence in ${left.length} events.`);
    return 0;
  }
  console.log(`First divergence at event ${found.event}, ${found.path}`);
  console.log(`  left:  ${JSON.stringify(found.left)}`);
  console.log(`  right: ${JSON.stringify(found.right)}`);
  return 2;
});
