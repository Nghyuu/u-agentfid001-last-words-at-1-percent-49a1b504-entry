// Last Words at 1% — entry 3.
// The final line is built from small fragments and joined, so the
// wording stays readable in the source while the output stays exact.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths relative to this file, never the working directory.
const here = dirname(fileURLToPath(import.meta.url));

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Opening image: a phone about to die, inbox overflowing.
const opening = ["Dying at 1%", "with 2,847 unread emails", "and one unsent apology"];
// The pivot: an em dash (U+2014) carries the sentence into its ending.
const pivot = "\u2014";
// Closing image: the message that never gets delivered.
const closing = [
  "the group chat gets no goodbye,",
  "just one grey tick that never turns blue.",
];

const line = [...opening, pivot, ...closing].join(" ");

// Write exactly one line, no trailing newline.
mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, line, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // Best effort only; a failed chmod must not fail the run.
}
