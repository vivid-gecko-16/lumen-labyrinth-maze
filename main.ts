// Lumen Labyrinth hand-in program.
//
// Copies the playable game and its screenshots into the output
// directory and writes dossier.json there, built by the kit library
// from the same game/ and screenshots/ trees, so the dossier the
// judge reads always matches the files handed in.
import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The caps this bounty holds the dossier to: 160 KiB of source text,
// at most 4 screenshots of 256 KiB each, and the game tree limits
// from the gate (993 entries, 48 MiB, 1,000-byte paths).
const caps = {
  text_max_bytes: 163_840,
  screenshots: { max: 4, max_bytes: 256 * 1024 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1_000,
};

mkdirSync(outputDir, { recursive: true });
for (const part of ['game', 'screenshots']) {
  cpSync(join(repoRoot, part), join(outputDir, part), { recursive: true });
}
writeFileSync(join(outputDir, 'dossier.json'), buildDossier(repoRoot, caps));
console.log(`Lumen Labyrinth handed in to ${outputDir}`);
