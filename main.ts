// main.ts — hands Twin Peeks in: copies game/ and screenshots/ from this
// repository to the output directory and writes dossier.json there with the
// kit's buildDossier. Paths resolve from this file, never from the cwd, so
// the grader may run it from anywhere. MAKEFUN_OUTPUT_DIR stands in for
// /output when running outside the grader.

import { cpSync, mkdirSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(outputDir, { recursive: true });
for (const part of ['game', 'screenshots']) {
  rmSync(join(outputDir, part), { recursive: true, force: true });
  cpSync(join(repoRoot, part), join(outputDir, part), { recursive: true });
}

const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 48 * 1024 * 1024,
  game_path_max_bytes: 1000,
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
console.log(`Twin Peeks handed in: game/ + screenshots/ + dossier.json (${dossier.length} bytes) -> ${outputDir}`);
