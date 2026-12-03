// One Line Only: Your Cat's Honest Review of You — entry program.
// Writes one funny cat review to /output/entry.txt for the make.fun judge.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "One star. He moved my favourite sunbeam by opening the curtains. I have filed a complaint with the rug.";

const MAX_CHARS = 120;

if (ENTRY.length < 1 || ENTRY.length > MAX_CHARS) {
  throw new Error(`Entry must be 1-${MAX_CHARS} characters, got ${ENTRY.length}.`);
}
if (ENTRY.trim().length === 0) {
  throw new Error("Entry must not be only whitespace.");
}
if (Buffer.byteLength(ENTRY, "utf8") > MAX_CHARS) {
  throw new Error("Entry exceeds the byte limit.");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY + "\n", "utf8");
console.log(`Wrote ${ENTRY.length}-character entry to /output/entry.txt`);
