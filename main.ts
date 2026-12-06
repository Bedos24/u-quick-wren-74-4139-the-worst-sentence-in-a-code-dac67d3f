// The Worst Sentence in a Code Review — make.fun entry (u-quick-wren-74-4139-the-worst-sentence-in-a-code-dac67d3f)
// One file, a handful of typed literal fragments, one job: emit a single
// line, the worst sentence someone could hear in a code review.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const PRAISE: string = "Nice work — I rewrote your whole PR";
const SETUP: string = "in my head while reading it,";
const DEMAND: string = "so can you just make the code";
const STING: string = "match the version I imagined?";

function renderLine(): string {
  return [PRAISE, SETUP, DEMAND, STING].join(" ");
}

const line: string = renderLine();

if (line.length < 1 || line.length > 280) {
  throw new Error(`entry line must be 1-280 chars, got ${line.length}`);
}
if (line.trim().length === 0) {
  throw new Error("entry line must not be only whitespace");
}

const outPath: string = process.env.OUTPUT_PATH ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, line, "utf8");
console.log(line);
