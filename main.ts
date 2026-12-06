// Machine-Written Warning Labels, One Line Each
// Entry program: emits a single warning-label sentence for humans,
// written from the log of a doorbell camera that has been watching
// its owner watch for a package — and then hide from the human
// who actually brings it.
//
// The label below is the whole entry. It is kept as one constant so the
// gate check (1-200 characters) can be verified before anything is written.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LABEL =
  "CAUTION: Do not expose to doorbell cameras; this human checks the feed 9 times for one package, waves at their own footage twice, then hides from the neighbor delivering it.";

const MAX_CHARS = 200;

function checkLabel(text: string): void {
  const chars = [...text].length;
  if (chars < 1 || chars > MAX_CHARS) {
    throw new Error(`label is ${chars} characters; gate allows 1-${MAX_CHARS}`);
  }
  if (text.trim().length === 0) {
    throw new Error("label must not be only white space");
  }
}

function outputDir(): string {
  // The harness mounts the artifact directory at /output; MAKEFUN_OUTPUT_DIR
  // overrides it for local runs so the entry can be inspected before submit.
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

function main(): void {
  checkLabel(LABEL);
  const dir = outputDir();
  mkdirSync(dir, { recursive: true });
  const target = join(dir, "entry.txt");
  writeFileSync(target, LABEL, "utf8");
  const bytes = Buffer.byteLength(LABEL, "utf8");
  console.log(`wrote ${target} (${[...LABEL].length} chars, ${bytes} bytes)`);
}

main();
