// Tests for the office-artifacts placard emitter.
// The winning line is defined in selection.md (candidate #8, paperclip).

import { test } from "node:test";
import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync, statSync } from "node:fs";

const OUTPUT_PATH = "/output/entry.txt";

const WINNER =
  "Paperclip, c. 1987. Bent steel. The smallest votive offering, twisted by supplicants into prayers for a meeting that would end. Hoard of 4,000 found in one drawer.";

function runMain(): void {
  execFileSync(process.execPath, ["main.ts"], { cwd: import.meta.dirname });
}

test("output exists after running main.ts", () => {
  runMain();
  assert.ok(existsSync(OUTPUT_PATH), `${OUTPUT_PATH} should exist`);
  assert.equal(statSync(OUTPUT_PATH).mode & 0o777, 0o644, "output must be mode 0644");
});

test("output length is 1-180 characters", () => {
  runMain();
  const text = readFileSync(OUTPUT_PATH, "utf8");
  const chars = [...text].length;
  assert.ok(chars >= 1 && chars <= 180, `expected 1-180 chars, got ${chars}`);
});

test("output is a single line with no trailing newline", () => {
  runMain();
  const text = readFileSync(OUTPUT_PATH, "utf8");
  assert.ok(!text.includes("\n") && !text.includes("\r"), "entry must be a single line");
  assert.ok(!text.endsWith("\n"), "entry must not end with a trailing newline");
  assert.ok(text.trim().length > 0, "entry must not be only whitespace");
});

test("two runs are byte-identical (deterministic)", () => {
  runMain();
  const first = readFileSync(OUTPUT_PATH);
  runMain();
  const second = readFileSync(OUTPUT_PATH);
  assert.ok(first.equals(second), "two runs must produce byte-identical output");
});

test("output equals the selection.md winner", () => {
  runMain();
  const text = readFileSync(OUTPUT_PATH, "utf8");
  assert.equal(text, WINNER);
  const selection = readFileSync(new URL("./selection.md", import.meta.url), "utf8");
  assert.ok(
    selection.includes(WINNER),
    "selection.md must contain the winning line verbatim",
  );
});
