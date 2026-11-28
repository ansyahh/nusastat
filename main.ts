// NusaStat's hand-in program (Node 22, standard library only).
//
// It gathers the finished entry — the site in app/, the screenshots in
// screenshots/ — into the output directory the grader reads, then writes
// /output/dossier.json: the summary the judge reads (the screenshots, the
// files the first load fetches and their bytes, and the site's source), built
// with the vendored make.fun library.
//
// The vendored library is left exactly as the kit shipped it: the scorer
// requires dossier.json to be byte for byte what its own copy of the library
// writes, so the caps passed to buildDossier below are the scorer's own
// caps from the kit, not numbers I chose.
//
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

const repoDir = fileURLToPath(new URL('.', import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const DOSSIER_TEXT_CAP = 163840;
const SHOTS_CAP = { max: 4, max_bytes: 262144 };
const APP_CAP = { maxFiles: 993, maxBytes: 16777216 };

function freshDir(dir) {
  // Clear the output directory's contents, never the directory itself:
  // in the grader /output is a mount point, and removing a mount point
  // fails, which would abort the whole run. Emptying it is enough for a
  // clean, deterministic hand-in.
  mkdirSync(dir, { recursive: true });
  for (const entry of readdirSync(dir)) {
    rmSync(join(dir, entry), { recursive: true, force: true });
  }
}

function stage() {
  // Start clean so a stale file from an earlier run can never ride along.
  freshDir(outDir);
  cpSync(join(repoDir, 'app'), join(outDir, 'app'), { recursive: true });

  const shotsOut = join(outDir, 'screenshots');
  mkdirSync(shotsOut, { recursive: true });
  const shotsRepo = join(repoDir, 'screenshots');
  if (existsSync(shotsRepo)) cpSync(shotsRepo, shotsOut, { recursive: true });
}

function writeDossier() {
  const dossier = buildDossier(outDir, {
    text_max_bytes: DOSSIER_TEXT_CAP,
    screenshots: SHOTS_CAP,
    app_max_files: APP_CAP.maxFiles,
    app_max_bytes: APP_CAP.maxBytes,
  });
  writeFileSync(join(outDir, 'dossier.json'), dossier);
}

stage();
writeDossier();
