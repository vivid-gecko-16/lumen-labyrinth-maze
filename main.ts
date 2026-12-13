// Entry program for make.fun's "Make the best maze game" bounty.
//
// Copies game/ and screenshots/ from this repository to the output
// directory (/output in the grader, $MAKEFUN_OUTPUT_DIR outside it).
//
// NOTE: before submitting, add vendor/makefun-game.ts copied unchanged
// from the competition kit and write /output/dossier.json with its
// buildDossier(), as the bounty rules require. That file must come from
// the kit byte-for-byte, so it is intentionally not hand-written here.
import { cpSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(out, { recursive: true });
cpSync(join(root, "game"), join(out, "game"), { recursive: true });
if (existsSync(join(root, "screenshots"))) {
  cpSync(join(root, "screenshots"), join(out, "screenshots"), {
    recursive: true,
  });
}
console.log(`Lumen Labyrinth copied to ${out}`);
