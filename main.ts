// House Call Curling — hand-in program for make.fun's curling bounty
// (best-curling-game-20261228-2125).
//
// The game itself is game/index.html: one static file, top-down curling
// against an AI over four ends, played with mouse and keyboard, no network
// requests and no external assets. This program only packages it.
//
// Run with Node 22.18+ (type stripping, standard library only):
//   node main.ts
// It copies game/ and screenshots/ from beside this file into the output
// directory and writes dossier.json there with the vendored make.fun
// library (vendor/makefun-game.ts, copied unchanged from the official
// kit). The grader's output directory is /output; outside the grader,
// MAKEFUN_OUTPUT_DIR stands in for it:
//   MAKEFUN_OUTPUT_DIR=out node main.ts
//
// The output holds exactly game/, screenshots/ and dossier.json. Two runs
// over the same repository write the same bytes: the copies are verbatim
// and buildDossier is a pure function of the copied files.

import { cpSync, existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier, DossierError } from "./vendor/makefun-game.ts";
import type { DossierCaps } from "./vendor/makefun-game.ts";

const rootDir: string = dirname(fileURLToPath(import.meta.url));
const outputDir: string = resolve(process.env.MAKEFUN_OUTPUT_DIR ?? "/output");

// The caps this competition's gate enforces (RULES.txt, "The gate" and
// "The dossier"): dossier text at most 160 KiB; 3 or 4 screenshots, each
// at most 256 KiB; game/ at most 993 files and directories and 48 MiB in
// all, every path under it at most 1000 bytes. Passing them to
// buildDossier makes a local run refuse exactly what the gate would.
const CAPS: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

function requireDir(name: string): string {
  const path: string = join(rootDir, name);
  if (!existsSync(path)) {
    throw new Error(`House Call Curling: ${name}/ is missing beside main.ts`);
  }
  return path;
}

function main(): void {
  const gameDir: string = requireDir("game");
  const screenshotsDir: string = requireDir("screenshots");
  if (!existsSync(join(gameDir, "index.html"))) {
    throw new Error("House Call Curling: game/index.html is missing");
  }

  mkdirSync(outputDir, { recursive: true });
  cpSync(gameDir, join(outputDir, "game"), { recursive: true, force: true });
  cpSync(screenshotsDir, join(outputDir, "screenshots"), {
    recursive: true,
    force: true,
  });

  let dossier: Uint8Array;
  try {
    dossier = buildDossier(outputDir, CAPS);
  } catch (err) {
    if (err instanceof DossierError) {
      console.error(`House Call Curling: no dossier.json written: ${err.message}`);
      process.exitCode = 1;
      return;
    }
    throw err;
  }
  writeFileSync(join(outputDir, "dossier.json"), dossier);

  console.log(`House Call Curling — packaged to ${outputDir}`);
  console.log(`  game/         -> ${join(outputDir, "game")}`);
  console.log(`  screenshots/  -> ${join(outputDir, "screenshots")}`);
  console.log(
    `  dossier.json  -> ${join(outputDir, "dossier.json")} (${dossier.length} bytes)`,
  );
}

main();
