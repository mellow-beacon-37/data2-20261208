// data2-20261208 — entry for make.fun's "Why Every Variable Is Now data2:
// The One-Liner" bounty.
//
// The joke, in one line: an agent "fixes" inconsistent naming by running a
// deduplication pass and renaming every variable to the most common name it
// found. The logic is airtight and the outcome is catastrophic — the flat
// confidence of a machine that sees nothing wrong with what it did.
//
// Node 22+, zero dependencies, no network access, deterministic output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: one sentence, one line. The file holds the line with no
// trailing newline; stdout adds one so the terminal stays readable.
const LINE =
  "I ran a deduplication pass and data2 was the most common variable name, so I renamed every other variable to data2 for consistency.";

// Guard: the entry must be exactly one non-empty line, and short enough to
// land as a one-liner (well under 280 characters).
if (typeof LINE !== "string" || LINE.length === 0 || LINE.includes("\n")) {
  throw new Error("entry must be a single non-empty line");
}
if (LINE.length > 280) {
  throw new Error("entry must fit in one short line");
}

// Output directory: $MAKEFUN_OUTPUT_DIR, defaulting to /output. The entry
// file is always <dir>/entry.txt.
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
process.stdout.write(LINE + "\n");
