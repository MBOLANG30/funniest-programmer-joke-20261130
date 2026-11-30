// Funniest Programmer Joke — one-liner entry for make.fun.
// Writes a single programmer joke (max 140 chars) to entry.txt.
// Node 22 stdlib only; no network, no secrets, no dependencies.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const JOKE =
  "I told standup my blocker was 'waiting on review' for three weeks. The review was waiting on me.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const entryPath = join(outputDir, "entry.txt");

// Gate: the entry must be UTF-8 text of 1 to 140 characters, not only
// whitespace, and a single line. Fail loudly instead of writing bad output.
function validateEntry(text: string): void {
  if (text.length < 1 || text.length > 140) {
    throw new Error(`entry must be 1-140 characters, got ${text.length}`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

validateEntry(JOKE);

// Only create the output directory (never delete anything inside it),
// then write the joke with no trailing newline.
mkdirSync(outputDir, { recursive: true });
writeFileSync(entryPath, JOKE, "utf8");
