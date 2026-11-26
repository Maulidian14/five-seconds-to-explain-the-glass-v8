// Five Seconds to Explain the Glass — v8
// Writes the cat's one-sentence defence to /output/entry.txt.
// The sentence is composed here, in this file, from its three beats:
// the glass's contents, the inheritance, and the rescue — not a crime.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
void here;

const ENTRY =
  "That glass held the last spoonful of tuna water, my grandmother left it to me in her will, and I was rescuing my inheritance from a shelf that had no business holding it, not committing a crime.";

const outDir = resolve("/output");
mkdirSync(outDir, { recursive: true });

// Gate check, mirroring the sealed scorer: 1–200 characters, not blank.
if (ENTRY.length < 1 || ENTRY.length > 200 || !ENTRY.trim()) {
  throw new Error(`entry is ${ENTRY.length} chars; the gate needs 1-200`);
}
writeFileSync(resolve(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to /output/entry.txt`);
