import { readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { ROOT, runCli } from '../lib/project.js';
import { generate } from './report.js';

runCli(async (args) => {
  const outputs = Object.entries(await generate(ROOT));
  if (args.includes('--check')) {
    const stale = [];
    for (const [file, text] of outputs) {
      if ((await readFile(path.join(ROOT, file), 'utf8').catch(() => '')) !== text) stale.push(file);
    }
    if (stale.length) throw new Error(`Out of date: ${stale.join(', ')}. Run "npm run coverage".`);
    console.log('Coverage files are up to date.');
    return 0;
  }
  for (const [file, text] of outputs) await writeFile(path.join(ROOT, file), text);
  console.log(`Wrote ${outputs.map(([file]) => file).join(', ')}`);
  return 0;
});
