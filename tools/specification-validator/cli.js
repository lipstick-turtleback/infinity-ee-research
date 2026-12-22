import { ROOT, runCli } from '../lib/project.js';
import { validateProject } from './validator.js';

runCli(async () => {
  const errors = await validateProject(ROOT);
  if (!errors.length) {
    console.log('Validation passed.');
    return 0;
  }
  for (const error of errors) console.error(error);
  console.error(`\n${errors.length} problem(s) found.`);
  return 1;
});
