// One Line: The Worst Advice You Ever Actually Followed
//
// A single confessional line, written to entry.txt in the output
// directory. Node.js standard library only, so it runs as-is in the
// plain node22 grader image with no network and no other runtime.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "'Bounce the trampoline across the yard,' Marco said; it cleared the fence into next door's pool, and their kids claim visiting rights.";

// Gate self-check before writing: exactly one line, 1-140 characters,
// not only white space. Fail loudly rather than emit an invalid entry.
if (line.includes("\n") || line.trim().length === 0 || line.length > 140) {
  throw new Error(`entry line breaks the gate: ${line.length} characters`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
