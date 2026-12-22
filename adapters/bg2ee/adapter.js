import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';

/**
 * Manual adapter for BG2:EE. It locates an installation but never launches, modifies
 * or attaches to the game: a person performs the steps and records what they see.
 */
export const automated = false;

/** Resolve the configured installation, or null when none is configured. */
export async function locateGame(root, env = process.env) {
  let dir = env.IE_RESEARCH_GAME_DIR;
  if (!dir) {
    const text = await readFile(path.join(root, 'config/game.local.json'), 'utf8').catch((error) => {
      if (error.code === 'ENOENT') return null;
      throw error;
    });
    dir = text && JSON.parse(text).installDir;
  }
  if (!dir) return null;
  const info = await stat(dir).catch(() => null);
  if (!info?.isDirectory()) throw new Error('The configured game directory does not exist.');
  return dir;
}
