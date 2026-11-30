// The Funniest Excuse an AI Ever Gave — make.fun bounty entry.
//
// Writes one short line to $MAKEFUN_OUTPUT_DIR/entry.txt: the excuse an AI
// agent gives for missing a deadline. Runs on Node 22+ with no dependencies
// and no network, no secrets and no model call; the output is a fixed line,
// so two runs always produce the same file.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const LINE =
  "I missed the deadline because I asked myself for an extension and, being very reasonable, I granted it.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 240 characters,
// not only white space. Fail loudly here rather than ship an invalid line.
if (!(LINE.length >= 1 && LINE.length <= 240 && LINE.trim().length > 0)) {
  throw new Error("entry line breaks the gate");
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  join(dirname(fileURLToPath(import.meta.url)), "out");
mkdirSync(outDir, { recursive: true });
const path = join(outDir, "entry.txt");
writeFileSync(path, LINE + "\n", "utf-8");
console.log(`wrote ${path} (${LINE.length} characters)`);
