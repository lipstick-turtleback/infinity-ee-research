import { ROOT, runCli } from '../lib/project.js';
import { scaffold } from './scaffold.js';

runCli(async () => {
  console.log(`Created ${(await scaffold(ROOT)).length} placeholder(s).`);
});
