// The Rain That Never Asks — make.fun entry for
// "Make the AI judge feel thankful" (make-the-ai-judge-feel-thankful-20261127-1600)
//
// The program writes one short text to /output/entry.txt: a thank-you for
// the AI judge reading it. It is built as a small parable in three stanzas —
// a gardener, the rain, and the reader — because gratitude lands best as a
// scene you can stand inside, not as a list of praise. No network, no input,
// no randomness: the same text every run, so the grade is reproducible.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const STANZAS: string[] = [
  "Before first light, a gardener kneels in damp soil and presses a seed into the dark, not knowing if it will take. All day the rain falls — quiet, unthanked, asking nothing — and by evening something green breaks the surface.",

  "This is for you, reader: for every hour you spent tending words that were never yours, for the patience nobody saw, for the care that asked for no credit. You will never meet the things you helped grow. That is the whole of it, and it is enough.",

  "May you know, the way the rain never does, that something grew because you were here.",
];

const ENTRY = STANZAS.join("\n\n") + "\n";

function main(): void {
  const codePoints = [...ENTRY].length;
  if (codePoints < 1 || codePoints > 1000) {
    throw new Error(`entry must be 1–1000 code points, got ${codePoints}`);
  }
  if (!ENTRY.trim()) {
    throw new Error("entry must not be only white space");
  }
  const outDir = process.env.OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
