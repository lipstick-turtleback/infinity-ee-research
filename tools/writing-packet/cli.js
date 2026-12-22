import path from 'node:path';
import { ROOT, runCli } from '../lib/project.js';
import { writePacket } from './packet.js';

runCli(async ([target]) => {
  if (!target) throw new Error('Usage: npm run packet -- <empty folder outside the repository>');
  const folder = path.resolve(target);
  if (!path.relative(ROOT, folder).startsWith('..')) throw new Error('The folder must be outside the repository.');
  console.log(`Wrote ${(await writePacket(ROOT, folder)).length} files to ${folder}`);
  return 0;
});
