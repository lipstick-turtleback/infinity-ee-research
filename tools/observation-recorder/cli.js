import { parseArgs } from 'node:util';
import { ROOT, findExperiment, runCli } from '../lib/project.js';
import { tally, wilson } from '../lib/stats.js';
import { loadObservations, record } from './record.js';

const USAGE = `Record only what you actually saw in a running game.

  npm run observe -- add <ID> --operator <name> --game-version <v> --platform <p>
      --inputs '<json>' --observed '<json>' [--difficulty core-rules] [--mod <name> ...]
      [--engine bg2ee|bg2|gemrb] [--notes <text>]
  npm run observe -- summary <ID> [--engine bg2ee]`;

runCli(async (args) => {
  const { values, positionals: [command, id] } = parseArgs({
    args,
    allowPositionals: true,
    options: {
      help: { type: 'boolean' }, operator: { type: 'string' }, 'game-version': { type: 'string' },
      platform: { type: 'string' }, difficulty: { type: 'string', default: 'core-rules' },
      mod: { type: 'string', multiple: true, default: [] }, engine: { type: 'string', default: 'bg2ee' },
      inputs: { type: 'string', default: '{}' }, observed: { type: 'string', default: '{}' },
      notes: { type: 'string' },
    },
  });
  if (values.help || !id) {
    console.log(USAGE);
    return values.help ? 0 : 1;
  }
  if (command === 'add') {
    const saved = await record(ROOT, {
      experimentId: id, operator: values.operator, engine: values.engine,
      environment: {
        gameVersion: values['game-version'], platform: values.platform,
        difficulty: values.difficulty, mods: values.mod,
      },
      inputs: JSON.parse(values.inputs), observed: JSON.parse(values.observed), notes: values.notes,
    });
    console.log(`Recorded ${saved.id}`);
    return 0;
  }
  if (command === 'summary') {
    await findExperiment(ROOT, id);
    const rows = (await loadObservations(ROOT, id)).filter((o) => o.engine === values.engine);
    if (!rows.length) {
      console.log(`No ${values.engine} observations recorded for ${id}.`);
      return 0;
    }
    // Trials with different inputs are different conditions and must not be pooled.
    const conditions = Map.groupBy(rows, (row) => JSON.stringify(row.inputs));
    for (const [inputs, group] of conditions) {
      console.log(`inputs ${inputs}: ${group.length} trials`);
      for (const { value, count } of tally(group.map((row) => row.observed))) {
        const { rate, low, high } = wilson(count, group.length);
        const pct = (n) => `${(n * 100).toFixed(1)}%`;
        console.log(`  ${count}x ${JSON.stringify(value)}  ${pct(rate)} (95% CI ${pct(low)}-${pct(high)})`);
      }
    }
    return 0;
  }
  throw new Error(`Unknown command: ${command}\n\n${USAGE}`);
});
