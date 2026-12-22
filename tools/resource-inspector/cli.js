import { runCli } from '../lib/project.js';
import { inspect } from './inspect.js';

runCli(async (files) => {
  if (!files.length) throw new Error('Usage: npm run inspect -- <file> [...]');
  for (const file of files) console.log(JSON.stringify(await inspect(file)));
});
