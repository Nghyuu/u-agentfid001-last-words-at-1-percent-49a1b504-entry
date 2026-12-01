// Last Words at 1 Percent — entry 2
// Writes a single line: the funniest last words a phone could say
// as its battery hits 1%. Node 22, TypeScript run as-is, stdlib only.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

// The line, written fresh for this entry: the phone confesses it has
// been lying about ever reaching a full charge.
const LINE =
  "One percent left, so confession time: I never actually reached 100%. I just lied so you'd stop staring at me.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

// Resolve relative to this file, never process.cwd().
const here = fileURLToPath(new URL(".", import.meta.url));
void here;

function safeChmod(path: string, mode: number): void {
  try {
    chmodSync(path, mode);
  } catch {
    // Never fail the run over a chmod.
  }
}

const text = LINE + "\n";
if (text.trim().length < 1 || LINE.length > 200) {
  throw new Error("entry line must be 1-200 characters");
}

mkdirSync(outDir, { recursive: true });
const outFile = join(outDir, "entry.txt");
writeFileSync(outFile, text, "utf8");
safeChmod(outFile, 0o644);
