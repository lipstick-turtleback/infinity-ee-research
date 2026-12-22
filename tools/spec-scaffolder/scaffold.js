import { access, mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { readJson } from '../lib/project.js';
import { specIdFor } from '../lib/spec.js';

const titleFor = (name) => {
  const words = name.replaceAll('-', ' ').replace(/\bai\b/g, 'AI').replace(/\bui\b/g, 'UI').replace(/\bthac0\b/g, 'THAC0');
  return words[0].toUpperCase() + words.slice(1);
};

export const placeholder = (file) => `# ${titleFor(path.posix.basename(file, '.md'))}

## Metadata

- Specification ID: ${specIdFor(file)}
- Status: NOT_RESEARCHED
- Confidence: none
- Game versions: not established
- Last verified: never
- Evidence IDs: none

> Inventory placeholder. Nothing has been researched yet, so this file makes no claims.
> Follow the template in \`specs/TEMPLATE.txt\` when research starts.
`;

/** Create placeholders for inventory entries without a file. Never overwrites. */
export async function scaffold(root) {
  const { specs } = await readJson(root, 'specs/inventory.json');
  const created = [];
  for (const [directory, names] of Object.entries(specs)) {
    for (const name of names) {
      const file = `specs/${directory}/${name}.md`;
      const target = path.join(root, file);
      if (await access(target).then(() => true, () => false)) continue;
      await mkdir(path.dirname(target), { recursive: true });
      await writeFile(target, placeholder(file), { flag: 'wx' });
      created.push(file);
    }
  }
  return created;
}
