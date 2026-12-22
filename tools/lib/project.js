import { readdir, readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const SKIP = new Set(['.git', '.private', 'node_modules']);

/** List files below `dir` as sorted, slash-separated paths relative to `root`. */
export async function listFiles(root, dir = '.') {
  const out = [];
  const entries = await readdir(path.join(root, dir), { withFileTypes: true }).catch((error) => {
    if (error.code === 'ENOENT') return [];
    throw error;
  });
  for (const entry of entries) {
    if (SKIP.has(entry.name)) continue;
    const relative = path.posix.join(dir, entry.name);
    if (entry.isDirectory()) out.push(...(await listFiles(root, relative)));
    else out.push(relative);
  }
  return out.sort();
}

export async function readJson(root, file) {
  const text = await readFile(path.join(root, file), 'utf8');
  try {
    return JSON.parse(text);
  } catch (error) {
    throw new Error(`${file}: ${error.message}`);
  }
}

/** Parse JSONL text, reporting the line number of any malformed line. */
export function parseJsonl(text, name = 'input') {
  return text.split(/\r?\n/).flatMap((line, index) => {
    if (!line.trim()) return [];
    try {
      return [JSON.parse(line)];
    } catch (error) {
      throw new Error(`${name}:${index + 1}: ${error.message}`);
    }
  });
}

/** Load every experiment definition as `{ file, data }`. */
export async function loadExperiments(root = ROOT) {
  const files = (await listFiles(root, 'scenarios')).filter((f) => f.endsWith('.json'));
  return Promise.all(files.map(async (file) => ({ file, data: await readJson(root, file) })));
}

export async function findExperiment(root, id) {
  const found = (await loadExperiments(root)).find((e) => e.data.id === id);
  if (!found) throw new Error(`Unknown experiment: ${id}`);
  return found;
}

/** Load every evidence record as `{ file, data }`; each file holds an array. */
export async function loadEvidence(root = ROOT) {
  const files = (await listFiles(root, 'research/evidence')).filter((f) => f.endsWith('.json'));
  const groups = await Promise.all(
    files.map(async (file) => (await readJson(root, file)).map((data) => ({ file, data }))),
  );
  return groups.flat();
}

/** Run a CLI entry point, printing errors without a stack trace. */
export async function runCli(main) {
  try {
    process.exitCode = (await main(process.argv.slice(2))) ?? 0;
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exitCode = 1;
  }
}
