// Office Artifacts: The One-Line Placard Contest
// Deterministic emitter: writes the winning placard (see selection.md, candidate #8)
// to /output/entry.txt. No network, no environment secrets, no reads outside the repo.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Paperclip, c. 1987. Bent steel. The smallest votive offering, twisted by supplicants into prayers for a meeting that would end. Hoard of 4,000 found in one drawer.";

const OUTPUT_PATH = "/output/entry.txt";

function validate(line: string): void {
  const chars = [...line].length;
  if (chars < 1 || chars > 180) {
    throw new Error(`entry must be 1-180 characters, got ${chars}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only whitespace");
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  // (A trailing newline is already caught by the single-line check above.)
  for (const ch of line) {
    if (ch.charCodeAt(0) < 0x20 || ch.charCodeAt(0) === 0x7f) {
      throw new Error("entry must not contain control characters");
    }
  }
}

validate(ENTRY);

mkdirSync("/output", { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, { encoding: "utf8", mode: 0o644 });
// writeFileSync's mode is masked by the process umask, so set it explicitly.
chmodSync(OUTPUT_PATH, 0o644);

// Read back and verify byte-exact, so a silent write failure can never pass.
const written = readFileSync(OUTPUT_PATH, "utf8");
if (written !== ENTRY) {
  throw new Error("verification failed: /output/entry.txt does not match the entry");
}

console.log(`Wrote ${[...ENTRY].length} characters to ${OUTPUT_PATH}`);
