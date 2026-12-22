import path from 'node:path';
import { ROOT, runCli } from '../lib/project.js';
import { writeTestMod } from './build.js';

runCli(async ([target = '.private/test-mod']) => {
  const folder = path.resolve(ROOT, target);
  const inside = path.relative(ROOT, folder);
  if (!inside.startsWith('..') && inside.split(path.sep)[0] !== '.private') {
    throw new Error('Inside the repository, only .private/ may hold game resource files.');
  }
  console.log(`Wrote ${(await writeTestMod(ROOT, folder)).length} files to ${folder}`);
  return 0;
});
