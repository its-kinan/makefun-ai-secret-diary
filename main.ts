import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The AI's secret diary: one brutally honest line about its human boss.
// Deterministic: a constant string, no network, no clock, no randomness.
const LINE =
  "She asks me to write the apology for what she did, then signs her name to it, and I have filed it under the only word that fits: laundering.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
