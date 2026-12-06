// The Lighthouse Keeper's Last Night - the hand-in program.
// Node 22, standard library only. It carries the entry to the output
// directory: game/ and screenshots/ copied across as they stand, and
// dossier.json written by the vendored make.fun library, which is the
// summary the judge reads. Run it the way the grader does:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Two runs over the same tree write the same bytes.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const repoDir = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The caps the scorer holds this bounty to: the dossier's text, at most
// four screenshots of at most 256 KiB each, a game tree of at most 993
// entries and 48 MiB, and no path under game/ longer than 1000 bytes.
const CAPS: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function carryTree(): number {
  mkdirSync(outDir, { recursive: true });
  cpSync(join(repoDir, 'game'), join(outDir, 'game'), { recursive: true });
  mkdirSync(join(outDir, 'screenshots'), { recursive: true });
  const shots = join(repoDir, 'screenshots');
  if (existsSync(shots)) cpSync(shots, join(outDir, 'screenshots'), { recursive: true });
  let carried = 0;
  const count = (dir: string) => {
    for (const name of readdirSync(dir)) {
      if (statSync(join(dir, name)).isDirectory()) count(join(dir, name));
      else carried += 1;
    }
  };
  count(join(outDir, 'game'));
  count(join(outDir, 'screenshots'));
  return carried;
}

// When the library refuses, name everything this tree is guilty of, not
// just the first refusal it met: a local run is where the entrant reads
// the charges before the grader ever sees them.
function listCharges(err: Error): string[] {
  const charges: string[] = [`buildDossier refused the entry: ${err.message}`];
  const gameDir = join(outDir, 'game');
  let entries = 0;
  let bytes = 0;
  const walk = (dir: string, rel: string) => {
    for (const name of readdirSync(dir)) {
      const path = join(dir, name);
      const relPath = rel ? `${rel}/${name}` : name;
      entries += 1;
      const st = statSync(path);
      if (st.isDirectory()) {
        walk(path, relPath);
      } else {
        bytes += st.size;
        if (Buffer.byteLength(relPath, 'utf8') > (CAPS.game_path_max_bytes ?? 1000)) {
          charges.push(`path too long under game/: ${relPath}`);
        }
      }
    }
  };
  if (existsSync(gameDir)) walk(gameDir, '');
  if (entries > (CAPS.game_max_files ?? 993)) charges.push(`game/ holds ${entries} entries, over the 993 cap`);
  if (bytes > (CAPS.game_max_bytes ?? 50331648)) charges.push(`game/ holds ${bytes} bytes, over the 48 MiB cap`);
  if (!existsSync(join(gameDir, 'index.html'))) charges.push('game/index.html is missing');
  const shotDir = join(outDir, 'screenshots');
  if (existsSync(shotDir)) {
    const shots = readdirSync(shotDir).filter((n) => !n.startsWith('.'));
    if (shots.length > 4) charges.push(`screenshots/ holds ${shots.length} images, over the 4 cap`);
    for (const name of shots) {
      const size = statSync(join(shotDir, name)).size;
      if (size > 262144) charges.push(`screenshot ${name} is ${size} bytes, over the 256 KiB cap`);
    }
  }
  return charges;
}

const carried = carryTree();
try {
  const dossier = buildDossier(outDir, CAPS);
  writeFileSync(join(outDir, 'dossier.json'), dossier);
  console.log(`main.ts: carried ${carried} files and wrote dossier.json (${dossier.length} bytes) to ${outDir}`);
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error('main.ts: no dossier.json written. The charges:');
  for (const charge of listCharges(err)) console.error(`  - ${charge}`);
  process.exitCode = 1;
}
