import { appendFile, mkdir, readFile, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { findExperiment, parseJsonl, readJson } from '../lib/project.js';
import { validate } from '../lib/schema.js';

export const observationFile = (id) => `research/observations/${id}.jsonl`;

export async function loadObservations(root, id) {
  const text = await readFile(path.join(root, observationFile(id)), 'utf8').catch((error) => {
    if (error.code === 'ENOENT') return '';
    throw error;
  });
  return parseJsonl(text, observationFile(id));
}

/**
 * Append one trial that a person actually observed, and mark the experiment executed
 * when the observation comes from BG2:EE. Runs in other engines are kept for comparison
 * but never count as executing the experiment.
 */
export async function record(root, { experimentId, operator, engine, environment, inputs, observed, notes }) {
  const { file, data: experiment } = await findExperiment(root, experimentId);
  const trial = (await loadObservations(root, experimentId)).length + 1;
  const observation = {
    id: `OBS-${experimentId}-${String(trial).padStart(4, '0')}`,
    experimentId, trial, recordedAt: new Date().toISOString(), operator, engine, environment, inputs, observed,
    ...(notes ? { notes } : {}),
  };
  const errors = validate(await readJson(root, 'schemas/observation.schema.json'), observation);
  if (!Object.keys(observed ?? {}).length) errors.push('$.observed: record at least one observed value');
  if (errors.length) throw new Error(`Observation rejected:\n  ${errors.join('\n  ')}`);

  await mkdir(path.join(root, 'research/observations'), { recursive: true });
  await appendFile(path.join(root, observationFile(experimentId)), `${JSON.stringify(observation)}\n`);
  if (engine === 'bg2ee') {
    const updated = { ...experiment, status: 'executed', observations: [observationFile(experimentId)] };
    await writeFile(path.join(root, file), `${JSON.stringify(updated, null, 2)}\n`);
  }
  return observation;
}
