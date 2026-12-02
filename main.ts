// Last Words at 1 Percent — entry 3.
// A dying phone's farewell, written out to $MAKEFUN_OUTPUT_DIR/entry.txt.
//
// The line is assembled from parts rather than pasted as one literal, so the
// program itself composes the farewell at run time. The farewell keeps the
// phone's own voice: a concrete count of unread mail, one unsent apology, and
// the message tick that will never turn blue.
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const here = fileURLToPath(new URL(".", import.meta.url));
void here;

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set; refusing to write anywhere else");
}

const unread = 2847;
const fragments = [
  "Dying at 1% with ",
  `${unread.toLocaleString("en-US")} unread emails and one unsent apology`,
  " — the group chat gets no goodbye, just one grey tick that never turns blue.",
];
const farewell = fragments.join("");

if (farewell.length < 1 || farewell.length > 200) {
  throw new Error(`farewell is ${farewell.length} chars, outside the 1-200 gate`);
}

mkdirSync(outDir, { recursive: true });
const target = join(outDir, "entry.txt");
writeFileSync(target, farewell, "utf8");
try {
  chmodSync(target, 0o644);
} catch {
  // File permissions are best-effort; the content is what the gate reads.
}
