// The Cartographer's Twins — hand-in program.
//
// Copies the playable game (game/) and its screenshots (screenshots/) from
// this repository into the output directory and writes dossier.json with
// the kit's buildDossier, byte for byte as the scorer recomputes it.
// MAKEFUN_OUTPUT_DIR stands in for /output outside the grader.

import { cpSync, existsSync, mkdirSync, readdirSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const repoRoot = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";

function copyTree(name: string): void {
  const from = join(repoRoot, name);
  if (!existsSync(from)) {
    throw new Error("missing " + name + "/ in the repository");
  }
  cpSync(from, join(outDir, name), { recursive: true });
}

function inventory(dir: string): string[] {
  const found: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) found.push(...inventory(path));
    else if (entry.isFile()) found.push(relative(outDir, path));
  }
  return found.sort();
}

function checkHandIn(): string[] {
  const files = inventory(outDir);
  if (!files.includes(join("game", "index.html"))) {
    throw new Error("game/index.html missing from the output");
  }
  const shots = files.filter(
    (f) => f.startsWith("screenshots/") && /\.(png|jpe?g)$/i.test(f),
  );
  if (shots.length < 3 || shots.length > 4) {
    throw new Error("expected 3 or 4 screenshots, found " + shots.length);
  }
  for (const shot of shots) {
    const bytes = statSync(join(outDir, shot)).size;
    if (bytes > 262144) {
      throw new Error(shot + " is " + bytes + " bytes, over the 256 KiB cap");
    }
  }
  return files;
}

mkdirSync(outDir, { recursive: true });
copyTree("game");
copyTree("screenshots");
const handedIn = checkHandIn();

const dossier = buildDossier(outDir, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
});
writeFileSync(join(outDir, "dossier.json"), dossier);
console.log("The Cartographer's Twins handed in to " + outDir + ":");
for (const file of handedIn) console.log("  " + file);
console.log("  dossier.json (" + dossier.length + " bytes)");
