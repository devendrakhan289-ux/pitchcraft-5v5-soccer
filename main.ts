// PitchCraft 5v5 — make.fun entry point (Node 22, standard library only).
// Copies game/ and screenshots/ into the output directory (/output or MAKEFUN_OUTPUT_DIR)
// and generates a deterministic dossier.json via vendor/makefun-game.ts.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const DOSSIER_CAPS: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: {
    max: 4,
    max_bytes: 262144,
  },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function publishEntry(): void {
  mkdirSync(outputDir, { recursive: true });

  const gameSrc = join(repoRoot, 'game');
  const gameDst = join(outputDir, 'game');
  cpSync(gameSrc, gameDst, { recursive: true });

  const shotsSrc = join(repoRoot, 'screenshots');
  const shotsDst = join(outputDir, 'screenshots');
  mkdirSync(shotsDst, { recursive: true });
  if (existsSync(shotsSrc)) {
    cpSync(shotsSrc, shotsDst, { recursive: true });
  }

  try {
    const dossierBytes = buildDossier(outputDir, DOSSIER_CAPS);
    writeFileSync(join(outputDir, 'dossier.json'), dossierBytes);
  } catch (err) {
    if (err instanceof DossierError) {
      const tag = err.limit ? ` [${err.limit}]` : '';
      console.error(`Failed to build dossier.json${tag}: ${err.message}`);
      process.exitCode = 1;
      return;
    }
    throw err;
  }
}

publishEntry();
