// Ember Duel — make.fun program/v1 hand-in.
//
// Copies the static game and its screenshots into the output directory and
// writes dossier.json with the kit's own vendor library, exactly as the
// scorer recomputes it. Node standard library only; no network, no install.
// Run locally with:  MAKEFUN_OUTPUT_DIR=out node main.ts
// The game itself is game/index.html: one static file, offline, no assets.

import {
  chmodSync,
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  statSync,
  writeFileSync,
} from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

function requireDir(path: string, label: string): void {
  if (!existsSync(path) || !statSync(path).isDirectory()) {
    throw new Error(`missing ${label} directory: ${path}`);
  }
}

function copyTree(from: string, to: string): number {
  cpSync(from, to, { recursive: true });
  let files = 0;
  for (const entry of readdirSync(to, { withFileTypes: true })) {
    const path = join(to, entry.name);
    if (entry.isDirectory()) {
      chmodSync(path, 0o755);
      files += readdirSync(path).length;
    } else {
      chmodSync(path, 0o644);
      files += 1;
    }
  }
  chmodSync(to, 0o755);
  return files;
}

function main(): void {
  const gameDir = join(here, 'game');
  const shotsDir = join(here, 'screenshots');
  requireDir(gameDir, 'game');
  requireDir(shotsDir, 'screenshots');
  if (!existsSync(join(gameDir, 'index.html'))) {
    throw new Error('game/index.html is required');
  }
  const shots = readdirSync(shotsDir)
    .filter((name) => /\.(?:jpe?g|png)$/i.test(name))
    .sort();
  if (shots.length < 3 || shots.length > 4) {
    throw new Error(`expected 3 or 4 screenshots, found ${shots.length}`);
  }
  for (const name of shots) {
    const bytes = statSync(join(shotsDir, name)).size;
    if (bytes > 262144) {
      throw new Error(`screenshot ${name} is ${bytes} bytes, over 262144`);
    }
  }

  mkdirSync(outDir, { recursive: true });
  chmodSync(outDir, 0o755);
  const gameFiles = copyTree(gameDir, join(outDir, 'game'));
  const shotFiles = copyTree(shotsDir, join(outDir, 'screenshots'));

  const dossier = buildDossier(outDir, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
  });
  const dossierPath = join(outDir, 'dossier.json');
  writeFileSync(dossierPath, dossier);
  chmodSync(dossierPath, 0o644);

  console.log(
    `Ember Duel hand-in ready: ${gameFiles} game file(s), ` +
      `${shotFiles} screenshot(s), dossier ${dossier.length} bytes -> ${outDir}`,
  );
}

main();
