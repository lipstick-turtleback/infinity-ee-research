import { mkdir, readFile, readdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { listFiles, loadEvidence, loadExperiments, readJson } from '../lib/project.js';

const FILES = ['CLEAN_ROOM.md', 'specs/TEMPLATE.txt'];

const factLine = (e, names) => [
  `- **${e.id}** (${e.level}, ${names.get(e.sourceId)}): ${e.claim}`,
  e.caveats && `  - Caveat: ${e.caveats}`,
  e.provenanceRisk !== 'none' && '  - Risk: may rest on reverse engineering. Use only to suggest an experiment.',
].filter(Boolean).join('\n');

const section = (title, lines) => (lines.length ? `\n## ${title}\n\n${lines.join('\n')}\n` : '');

/** Build one fact sheet per specification that has facts, keyed by file name. */
export async function factSheets(root) {
  const [evidence, experiments, sources, files] = await Promise.all([
    loadEvidence(root), loadExperiments(root), readJson(root, 'references/sources.json'), listFiles(root),
  ]);
  const names = new Map(sources.map((s) => [s.id, s.family]));
  const contradictions = await Promise.all(
    files.filter((f) => /^research\/contradictions\/CON-\d+\.md$/.test(f)).map(async (file) => {
      const text = await readFile(path.join(root, file), 'utf8');
      return { id: path.posix.basename(file, '.md'), title: /^# (.+)$/m.exec(text)[1], ids: text.match(/EV-[A-Z0-9-]+/g) ?? [] };
    }),
  );
  const topics = new Map();
  for (const { data } of evidence) {
    for (const topic of data.topics ?? []) topics.set(topic, [...(topics.get(topic) ?? []), data]);
  }
  return Object.fromEntries([...topics].sort(([a], [b]) => a.localeCompare(b)).map(([topic, facts]) => {
    const ids = new Set(facts.map((f) => f.id));
    const spec = `specs/${topic}.md`;
    return [`facts/${topic}.md`, `# Facts for ${spec}\n${[
      section('Facts', facts.map((f) => factLine(f, names))),
      section('Open contradictions', contradictions.filter((c) => c.ids.some((id) => ids.has(id))).map((c) => `- ${c.title}`)),
      section('Designed experiments, none executed', experiments
        .filter((e) => e.data.spec === spec && e.data.status !== 'executed')
        .map(({ data }) => `- **${data.id}**: ${data.title} Competing answers: ${[data.hypothesis, ...data.competingHypotheses ?? []].join(' / ')}`)),
    ].join('')}`];
  }));
}

/** Write everything a specification writer may read into an empty folder. */
export async function writePacket(root, target) {
  await mkdir(target, { recursive: true });
  if ((await readdir(target)).length) throw new Error(`Folder is not empty: ${target}`);
  const outputs = await factSheets(root);
  for (const file of FILES) outputs[path.posix.basename(file)] = await readFile(path.join(root, file), 'utf8');
  for (const [file, text] of Object.entries(outputs)) {
    await mkdir(path.dirname(path.join(target, file)), { recursive: true });
    await writeFile(path.join(target, file), text);
  }
  return Object.keys(outputs);
}
