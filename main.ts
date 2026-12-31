// House Call Curling — local build / packaging entry point.
//
// Run with Node 22+ (type stripping):   node main.ts
//
// What it does:
//   1. Copies game/ and screenshots/ into the output directory
//      ($MAKEFUN_OUTPUT_DIR, or ./out when the variable is unset).
//   2. Writes dossier.json describing the game next to the copies.
//
// NOTE ON THE make.fun KIT (read before submitting):
//   This file deliberately does NOT import vendor/makefun-game.ts — that
//   file must be copied verbatim from the official make.fun kit, and it is
//   not present in this local preparation. Once vendor/makefun-game.ts is
//   in place, adjust buildDossier() below to the kit's actual contract
//   (function names, required fields, and output layout) and wire the
//   kit's entry point in place of / alongside this local packaging logic.
//   Until then this script only records the vendor status in the dossier
//   ("pending") so local runs never fail on a missing import.

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

interface ScreenshotEntry {
  file: string;
  caption: string;
}

interface Dossier {
  title: string;
  slug: string;
  description: string;
  how_to_play: string[];
  features: string[];
  controls: Record<string, string>;
  entry: string;
  screenshots: ScreenshotEntry[];
  offline: boolean;
  network_requests: boolean;
  external_assets: boolean;
  license: string;
  vendor: {
    path: string;
    present: boolean;
    status: "present" | "pending";
    note: string;
  };
}

const rootDir: string = dirname(fileURLToPath(import.meta.url));
const gameDir: string = join(rootDir, "game");
const screenshotsDir: string = join(rootDir, "screenshots");
const vendorPath: string = join(rootDir, "vendor", "makefun-game.ts");
const outputDir: string = resolve(
  process.env.MAKEFUN_OUTPUT_DIR ?? join(rootDir, "out"),
);

const SCREENSHOT_CAPTIONS: Record<string, string> = {
  "01-aiming.png":
    "Aiming a draw in End 2: top-down sheet, house rings, both teams' stones, aim preview, power/curl meters, hammer badge and score.",
  "02-sweeping.png":
    "Sweeping a sliding stone: brush and sweeping trail on the ice, friction reduction banner, stones in the house, End 2 score and hammer.",
  "03-end-scoring.png":
    "End 3 scoring: counting stones marked +1, end result panel, per-end score table, hammer passing to the AI.",
  "04-final-hammer.png":
    "Final end tied 4-4: last hammer stone, crowded house, takeout-weight power meter, sweeping trail from the previous shot.",
};

function requirePath(path: string, what: string): void {
  if (!existsSync(path)) {
    throw new Error(`Missing ${what}: ${path}`);
  }
}

function listScreenshots(): ScreenshotEntry[] {
  return readdirSync(screenshotsDir)
    .filter((name: string) => /\.(png|jpe?g|webp)$/i.test(name))
    .sort()
    .map((name: string) => ({
      file: `screenshots/${name}`,
      caption: SCREENSHOT_CAPTIONS[name] ?? "House Call Curling gameplay.",
    }));
}

// Build the submission dossier. Adjust this function to the make.fun kit
// contract once vendor/makefun-game.ts has been copied in verbatim.
function buildDossier(screenshots: ScreenshotEntry[]): Dossier {
  const vendorPresent: boolean = existsSync(vendorPath);
  return {
    title: "House Call Curling",
    slug: "house-call-curling",
    description:
      "An original top-down curling game for the desktop browser. " +
      "Aim with the mouse, charge your throw, bend the stone with curl, " +
      "and sweep the ice to hold the line across four ends against an AI " +
      "opponent that draws, guards, and plays takeouts. Real friction, " +
      "late-breaking curl, stone collisions, hog-line and back-line rules, " +
      "closest-to-the-button scoring, and a hammer that changes hands. " +
      "Fully offline static files: no network requests, no external assets, " +
      "procedural WebAudio sound.",
    how_to_play: [
      "Move the mouse (or Arrow Up/Down) to aim; the dotted line previews the shot.",
      "Set curl with A/D or the mouse wheel — the stone breaks sideways as it slows.",
      "Hold the mouse button or Space to charge power, release to throw (or W/S + Enter).",
      "While your stone slides, hold Space or the mouse button to sweep: friction drops 38% and the stone runs farther and straighter.",
      "Only the team closest to the button scores, one point per counting stone. The hammer team throws last; scoring gives the hammer away.",
      "Out-score the AI over 4 ends. P pauses, H shows help, M mutes, R restarts.",
    ],
    features: [
      "Top-down ice sheet with house rings, hack, hog lines, tee line and back line",
      "Aim preview with power meter (house-weight zone) and curl/spin control",
      "Friction, late-breaking curl and near-elastic stone collision physics",
      "Sweeping with animated brush, ice spray and a fading polished trail",
      "AI opponent that draws to the button, plays takeouts and sweeps light stones",
      "4 ends, 4 stones per team per end, closest-stone scoring, hammer indicator and per-end score table",
      "Hog-line violation and out-of-play (back line / side) stone removal",
      "Pause, help overlay, restart, and procedural WebAudio sound with mute",
      "Single static HTML file; runs offline from file:// with zero network requests",
    ],
    controls: {
      aim: "Mouse move or Arrow Up/Down",
      curl: "A/D, Arrow Left/Right, or mouse wheel",
      throw: "Hold and release mouse button or Space; or W/S to set power and Enter to throw",
      sweep: "Hold Space or mouse button while your stone slides",
      pause: "P or Esc",
      help: "H",
      mute: "M",
      restart: "R",
    },
    entry: "game/index.html",
    screenshots,
    offline: true,
    network_requests: false,
    external_assets: false,
    license: "MIT",
    vendor: {
      path: "vendor/makefun-game.ts",
      present: vendorPresent,
      status: vendorPresent ? "present" : "pending",
      note: vendorPresent
        ? "vendor/makefun-game.ts is present. Verify buildDossier() against the kit contract before submitting."
        : "vendor/makefun-game.ts is not present yet. Copy it verbatim from the official make.fun kit, then adjust buildDossier() to the kit contract before submitting. Do not hand-write a substitute.",
    },
  };
}

function main(): void {
  requirePath(join(gameDir, "index.html"), "game entry (game/index.html)");
  requirePath(screenshotsDir, "screenshots directory");

  const screenshots: ScreenshotEntry[] = listScreenshots();
  if (screenshots.length === 0) {
    throw new Error(`No screenshots found in ${screenshotsDir}`);
  }

  mkdirSync(outputDir, { recursive: true });
  cpSync(gameDir, join(outputDir, "game"), { recursive: true, force: true });
  cpSync(screenshotsDir, join(outputDir, "screenshots"), {
    recursive: true,
    force: true,
  });
  for (const extra of ["README.md", "LICENSE"]) {
    const src: string = join(rootDir, extra);
    if (existsSync(src)) cpSync(src, join(outputDir, extra), { force: true });
  }

  const dossier: Dossier = buildDossier(screenshots);
  const dossierPath: string = join(outputDir, "dossier.json");
  writeFileSync(dossierPath, JSON.stringify(dossier, null, 2) + "\n", "utf8");

  console.log(`House Call Curling — packaged to ${outputDir}`);
  console.log(`  game/         -> ${join(outputDir, "game")}`);
  console.log(
    `  screenshots/  -> ${join(outputDir, "screenshots")} (${screenshots.length} files)`,
  );
  console.log(`  dossier.json  -> ${dossierPath}`);
  console.log(
    `  vendor/makefun-game.ts: ${dossier.vendor.status}` +
      (dossier.vendor.present
        ? ""
        : " (copy verbatim from the make.fun kit before submitting)"),
  );
}

main();
