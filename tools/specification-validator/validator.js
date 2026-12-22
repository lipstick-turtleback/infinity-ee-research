import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { listFiles, loadEvidence, loadExperiments, parseJsonl, readJson } from '../lib/project.js';
import { findCodeNames } from '../lib/leaks.js';
import { validate } from '../lib/schema.js';
import { CONFIDENCES, SECTIONS, STATUSES, isSpec, parseSpec, specIdFor } from '../lib/spec.js';

const FORBIDDEN = /\.(bif|key|tlk|exe|dll|dylib|are|bam|bcs|bs|chu|cre|dlg|eff|gam|itm|mos|mve|pro|pvrz|sav|spl|sto|tis|vvc|wbm|wed|wmp|acm|mus)$/i;
const TAINTED = /https?:\/\/[^\s)]*iwd2-re/i;

/** Lowest evidence level each status needs. */
const REQUIRED_LEVEL = {
  HYPOTHESIS: 0, DOCUMENTED: 1, OBSERVED: 3, EXPERIMENTALLY_VERIFIED: 4, CONTRADICTED: 1, VERSION_DEPENDENT: 1,
};

function checkSpec(file, text, evidence, experiments) {
  const { title, meta, sections, omitted } = parseSpec(text);
  const errors = [];
  if (!title) errors.push('missing title');
  for (const name of findCodeNames(text)) errors.push(`code name "${name}" does not belong in a specification`);
  if (meta.id !== specIdFor(file)) errors.push(`Specification ID must be ${specIdFor(file)}`);
  if (!STATUSES.includes(meta.status)) errors.push(`invalid Status "${meta.status}"`);
  if (!CONFIDENCES.includes(meta.confidence)) errors.push(`invalid Confidence "${meta.confidence}"`);
  for (const key of ['gameVersions', 'lastVerified']) if (!meta[key]) errors.push(`missing ${key}`);
  for (const id of new Set(text.match(/EV-[A-Z0-9]+(?:-[A-Z0-9]+)*/g) ?? [])) {
    if (!evidence.has(id)) errors.push(`unknown evidence ${id}`);
    else if (!meta.evidence.includes(id)) errors.push(`${id} is cited but not listed in Evidence IDs`);
  }

  if (meta.status === 'NOT_RESEARCHED') {
    if (meta.evidence.length) errors.push('NOT_RESEARCHED cannot list evidence');
    if (meta.confidence !== 'none') errors.push('NOT_RESEARCHED requires confidence "none"');
    if (meta.lastVerified !== 'never') errors.push('NOT_RESEARCHED requires Last verified "never"');
    return errors;
  }

  for (const name of SECTIONS) {
    if (!sections.get(name) && !omitted.includes(name)) errors.push(`missing section "${name}" (or justify it under "Omitted sections")`);
  }
  const levels = meta.evidence.map((id) => Number(evidence.get(id)?.level.slice(1) ?? -1));
  const best = Math.max(-1, ...levels);
  if (best < REQUIRED_LEVEL[meta.status]) errors.push(`${meta.status} needs evidence of level E${REQUIRED_LEVEL[meta.status]} or higher`);
  if (meta.confidence === 'high' && best < 4) errors.push('confidence "high" needs E4 or E5 evidence');
  if (best < 3 && meta.lastVerified !== 'never') errors.push('Last verified must be "never" without evidence from BG2:EE');
  if (meta.status === 'EXPERIMENTALLY_VERIFIED' && !experiments.some((e) => e.spec === file && e.status === 'executed')) {
    errors.push('EXPERIMENTALLY_VERIFIED needs an executed experiment');
  }
  return errors;
}

/** Validate the whole repository. Returns `file: message` strings. */
export async function validateProject(root) {
  const errors = [];
  const add = (file, messages) => errors.push(...messages.map((m) => `${file}: ${m}`));
  const files = await listFiles(root);
  const known = new Set(files);
  const [experimentSchema, evidenceSchema, observationSchema, scenarioSchema, sources] = await Promise.all([
    ...['experiment', 'evidence', 'observation', 'scenario'].map((n) => readJson(root, `schemas/${n}.schema.json`)),
    readJson(root, 'references/sources.json'),
  ]);
  const sourceIds = new Set(sources.map((s) => s.id));

  const evidence = new Map();
  const experimentRecords = await loadExperiments(root);
  const experimentIds = new Map(experimentRecords.map((e) => [e.data.id, e.data]));

  for (const { file, data } of await loadEvidence(root)) {
    add(file, validate(evidenceSchema, data).map((m) => `${data.id}: ${m}`));
    if (evidence.has(data.id)) add(file, [`duplicate evidence ${data.id}`]);
    if (!sourceIds.has(data.sourceId)) add(file, [`${data.id}: unknown source ${data.sourceId}`]);
    for (const name of findCodeNames(`${data.claim} ${data.caveats ?? ''}`)) add(file, [`${data.id}: code name "${name}" in the claim`]);
    for (const topic of data.topics ?? []) if (!known.has(`specs/${topic}.md`)) add(file, [`${data.id}: unknown topic ${topic}`]);
    if (['E3', 'E4', 'E5'].includes(data.level)) {
      const ids = data.experimentIds ?? [];
      if (!ids.length || ids.some((id) => experimentIds.get(id)?.status !== 'executed')) {
        add(file, [`${data.id}: ${data.level} evidence must name executed experiments`]);
      }
    }
    evidence.set(data.id, data);
  }

  const seen = new Set();
  for (const { file, data } of experimentRecords) {
    add(file, validate(experimentSchema, data));
    if (seen.has(data.id)) add(file, [`duplicate experiment ${data.id}`]);
    seen.add(data.id);
    if (path.posix.basename(file, '.json') !== data.id) add(file, ['file name must equal the experiment id']);
    if (!known.has(data.spec)) add(file, [`spec not found: ${data.spec}`]);
    for (const con of data.contradictions ?? []) {
      if (!known.has(`research/contradictions/${con}.md`)) add(file, [`unknown contradiction ${con}`]);
    }
    for (const id of data.evidence ?? []) if (!evidence.has(id)) add(file, [`unknown evidence ${id}`]);
    const executed = data.status === 'executed';
    if (executed !== Boolean(data.observations?.length)) add(file, ['status "executed" and recorded observations must go together']);
    for (const ref of data.observations ?? []) if (!known.has(ref)) add(file, [`observation file not found: ${ref}`]);
  }

  for (const file of files) {
    if (FORBIDDEN.test(file)) add(file, ['proprietary resource type must not be in the repository']);
    if (file.startsWith('research/observations/') && file.endsWith('.jsonl')) {
      const rows = parseJsonl(await readFile(path.join(root, file), 'utf8'), file);
      rows.forEach((row, i) => {
        add(file, validate(observationSchema, row).map((m) => `line ${i + 1}: ${m}`));
        if (!experimentIds.has(row.experimentId)) add(file, [`line ${i + 1}: unknown experiment`]);
      });
    }
    if (file.startsWith('fixtures/') && file.endsWith('.jsonl')) {
      const rows = parseJsonl(await readFile(path.join(root, file), 'utf8'), file);
      rows.forEach((row, i) => add(file, validate(scenarioSchema, row).map((m) => `line ${i + 1}: ${m}`)));
    }
    if (!file.endsWith('.md')) continue;
    const text = await readFile(path.join(root, file), 'utf8');
    if (TAINTED.test(text)) add(file, ['links to a tainted source']);
    for (const [, target] of text.matchAll(/\]\((?!https?:|#|mailto:)([^)#\s]+)[^)]*\)/g)) {
      const resolved = path.posix.normalize(path.posix.join(path.posix.dirname(file), target));
      if (!known.has(resolved) && !files.some((f) => f.startsWith(`${resolved.replace(/\/$/, '')}/`))) {
        add(file, [`broken link: ${target}`]);
      }
    }
    if (isSpec(file)) add(file, checkSpec(file, text, evidence, [...experimentIds.values()]));
  }
  return errors;
}
