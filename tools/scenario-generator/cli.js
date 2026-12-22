import { parseArgs } from 'node:util';
import { ROOT, findExperiment, runCli } from '../lib/project.js';
import { scenariosFor } from './generate.js';

runCli(async (args) => {
  const { values, positionals } = parseArgs({
    args, allowPositionals: true, options: { strategy: { type: 'string', default: 'cartesian' } },
  });
  if (positionals.length !== 1) throw new Error('Usage: npm run scenarios -- <EXPERIMENT-ID> [--strategy cartesian|pairwise]');
  const { data } = await findExperiment(ROOT, positionals[0]);
  for (const scenario of scenariosFor(data, values.strategy)) console.log(JSON.stringify(scenario));
});
