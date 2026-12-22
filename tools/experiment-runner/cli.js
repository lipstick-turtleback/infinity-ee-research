import { ROOT, findExperiment, loadExperiments, runCli } from '../lib/project.js';
import { locateGame } from '../../adapters/bg2ee/adapter.js';
import { scenariosFor } from '../scenario-generator/generate.js';
import { renderPlan } from './plan.js';

runCli(async ([command = 'list', id]) => {
  if (command === 'list') {
    const experiments = (await loadExperiments()).map((e) => e.data).sort((a, b) => a.priority - b.priority);
    for (const e of experiments) {
      console.log(`${String(e.priority).padStart(2)}  ${e.id.padEnd(26)} ${e.status.padEnd(13)} ${e.title}`);
    }
    return 0;
  }
  if (command === 'plan' && id) {
    const { data } = await findExperiment(ROOT, id);
    console.log(renderPlan(data, scenariosFor(data), Boolean(await locateGame(ROOT))));
    return 0;
  }
  if (command === 'run') {
    throw new Error('No automated adapter exists. Use "plan <ID>", perform the steps in the game, then "npm run observe".');
  }
  throw new Error('Usage: npm run experiment -- list | plan <ID>');
});
