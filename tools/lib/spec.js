export const STATUSES = [
  'NOT_RESEARCHED', 'HYPOTHESIS', 'DOCUMENTED', 'OBSERVED',
  'EXPERIMENTALLY_VERIFIED', 'CONTRADICTED', 'VERSION_DEPENDENT',
];
export const CONFIDENCES = ['none', 'low', 'medium', 'high'];
export const SECTIONS = [
  'Metadata', 'Purpose', 'Terminology', 'Observable behaviour', 'Inputs', 'Outputs',
  'Preconditions', 'State transitions', 'Functional rules', 'Mathematical formulas',
  'Evaluation order', 'Timing behaviour', 'Boundary conditions', 'Special cases',
  'Known quirks', 'Decision tables', 'Synthetic examples', 'Experiment scenarios',
  'Acceptance criteria', 'Comparison with GemRB', 'Version differences', 'Evidence',
  'Unresolved questions', 'Implementation considerations',
];
const META = {
  'Specification ID': 'id', Status: 'status', Confidence: 'confidence',
  'Game versions': 'gameVersions', 'Last verified': 'lastVerified', 'Evidence IDs': 'evidence',
};

/** Derive the ID a specification must have from its path. */
export const specIdFor = (file) =>
  `SPEC-${file.replace(/^specs\//, '').replace(/\.md$/, '').replaceAll('/', '-').toUpperCase()}`;

/** True for specification documents, as opposed to index pages. */
export const isSpec = (file) =>
  file.startsWith('specs/') && file.endsWith('.md') && !file.endsWith('/INDEX.md');

/**
 * Parse specification Markdown.
 * @returns {{title: string, meta: Record<string, any>, sections: Map<string, string>, omitted: string[]}}
 */
export function parseSpec(text) {
  const title = /^# (.+)$/m.exec(text)?.[1] ?? '';
  const sections = new Map();
  for (const chunk of text.split(/^## /m).slice(1)) {
    const end = chunk.indexOf('\n');
    const name = (end < 0 ? chunk : chunk.slice(0, end)).trim();
    sections.set(name, end < 0 ? '' : chunk.slice(end + 1).trim());
  }
  const meta = { evidence: [] };
  for (const line of (sections.get('Metadata') ?? '').split('\n')) {
    const match = /^- ([^:]+):\s*(.*)$/.exec(line);
    const key = match && META[match[1]];
    if (key) meta[key] = match[2].trim();
  }
  meta.evidence = String(meta.evidence).match(/EV-[A-Z0-9-]+/g) ?? [];
  const omittedText = sections.get('Omitted sections') ?? '';
  const omitted = SECTIONS.filter((name) => omittedText.includes(`**${name}**`));
  return { title, meta, sections, omitted };
}
