// One Line, No Mercy: Roast Your Codebase
// Writes exactly one roast line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Node 22+, stdlib only, deterministic, no network, no secrets.
// The line is validated against the bounty gate before writing:
// UTF-8, 1-180 characters, a single line, no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "This repo has 47 TODOs, 12 FIXMEs, and one comment that just says 'sorry': the apology is the only honest documentation in here.";

// Gate check: fail loudly instead of writing an invalid entry.
if (LINE.length < 1 || LINE.length > 180) {
  throw new Error(`roast line must be 1-180 chars, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r") || LINE.trim() === "") {
  throw new Error("roast line must be a single non-blank line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
