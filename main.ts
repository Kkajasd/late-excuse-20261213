// One Line: The Funniest Excuse for Being Late (make.fun)
// Writes exactly one deadpan excuse to /output/entry.txt.
// Gate: UTF-8, 1-200 characters, a single line. The guard below keeps
// the entry inside the gate even if the line is ever edited.
import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Sorry I'm late — I spent eleven blocks stuck behind a man walking his tortoise on a leash, and overtaking felt legally complicated.";

if (line.length < 1 || line.length > 200 || /[\r\n]/.test(line)) {
  throw new Error(`entry out of gate: ${line.length} chars`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
