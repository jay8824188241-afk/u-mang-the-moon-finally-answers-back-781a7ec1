import { mkdirSync, renameSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Moon Finally Answers Back — a single original line.
// Deterministic: no input, no network, no clock, no randomness.
const ENTRY: string =
  "For fifty years we shouted into the dark and called the silence an answer — tonight the Moon finally answers back, and all it says is: I heard you all along; I was just waiting for you to listen.";

const outDir: string = process.env.MAKEFUN_OUTPUT_DIR ?? "output";
mkdirSync(outDir, { recursive: true });

const tmpPath: string = join(outDir, ".entry.txt.tmp");
const finalPath: string = join(outDir, "entry.txt");

// Write exactly one line (195 characters), no trailing newline,
// then atomically rename into place.
writeFileSync(tmpPath, ENTRY, "utf8");
renameSync(tmpPath, finalPath);
