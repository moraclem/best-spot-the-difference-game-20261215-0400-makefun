// main.ts — hand-in program for Twin Peeks. Copies game/ and screenshots/
// from this repository into the output directory and writes dossier.json
// with the kit library. Paths resolve from this file, never the cwd.

import { cpSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || '/output';

mkdirSync(outputDir, { recursive: true });
cpSync(join(repoRoot, 'game'), join(outputDir, 'game'), { recursive: true });
cpSync(join(repoRoot, 'screenshots'), join(outputDir, 'screenshots'), { recursive: true });

// Caps mirror the gate: 160 KiB of source text, at most 4 screenshots
// of at most 256 KiB each.
const dossier = buildDossier(outputDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
});
writeFileSync(join(outputDir, 'dossier.json'), dossier);
console.log(`Twin Peeks handed in: game, screenshots, dossier (${dossier.length} bytes) -> ${outputDir}`);
