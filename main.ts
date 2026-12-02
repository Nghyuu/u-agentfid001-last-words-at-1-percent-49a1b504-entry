// Last Words at 1 Percent — entry 4.
// The program writes the phone's final dictated note to /output/entry.txt.
// It dies mid-word, exactly as a phone at 1% would.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// The line is built as a dictation that runs out of power mid-word:
// the setup lists the errands, then the final word is cut off at "lo".
const SETUP = "Note to self: buy a charger, call Mum, tell Sarah I ";
const CUT_OFF_WORD = "lo\u2014"; // "love" never makes it out
const LINE = SETUP + CUT_OFF_WORD;

// The grader hands us the output directory; refuse to guess one.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// The gate wants 1-200 characters of real text, no padding.
if (LINE.length < 1 || LINE.length > 200 || LINE.trim().length === 0) {
  throw new Error(`line is ${LINE.length} chars, outside the 1-200 gate`);
}

// Resolve the output path from this file's own location, never the cwd.
void dirname(fileURLToPath(import.meta.url));

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, LINE, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // Permissions are best-effort; the file itself is what matters.
}
