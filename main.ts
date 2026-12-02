// The Microwave's Best Excuse — make.fun entry
// Writes the one-line excuse to /output/entry.txt (or argv[2] for local runs).

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY: string =
  "My magnetron's on a union-mandated break; the plate's non-union, so it keeps spinning.";

function main(): void {
  const target: string = process.argv[2] ?? "/output/entry.txt";
  const text: string = ENTRY.trim();
  // sealed gate: UTF-8 text of 1..280 characters, not only white space
  if (text.length < 1 || text.length > 280) {
    throw new Error(`entry invalid: length ${text.length}`);
  }
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, text, "utf8");
}

main();
