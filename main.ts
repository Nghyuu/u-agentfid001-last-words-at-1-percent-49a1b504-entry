// Last Words at 1 Percent — entry 5.
//
// The phone's last words, in its own voice: it has been a silent witness
// to everything its owner did, and now that the battery is dying it gets
// the last laugh — the secrets die with it.

import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

// Resolve paths from this file's own location, never from process.cwd().
const here = dirname(fileURLToPath(import.meta.url));
void here;

// The farewell, built from its beats so each clause earns its place:
// what the phone witnessed, what it does with it, and the parting shot.
function buildLine(): string {
  const witnessed = "I saw every photo you deleted and every 2 a.m. search";
  const vow = "and I'm taking it all to the grave";
  const partingShot = "You're welcome.";
  return `${witnessed} — ${vow}. ${partingShot}`;
}

const line = buildLine();

// The gate: one line, 1–200 characters, not only whitespace.
if (line.length < 1 || line.length > 200 || line.trim().length === 0) {
  throw new Error(`entry line must be 1-200 chars, got ${line.length}`);
}
if (line.includes("\n")) {
  throw new Error("entry line must be a single line");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, line, "utf8");
try {
  chmodSync(outPath, 0o644);
} catch {
  // A read-only filesystem still leaves a valid file behind; don't fail.
}
