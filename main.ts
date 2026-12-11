// Agents vs Humans: One Sentence on Who Ships Better Apps — entry program.

// Writes a single sentence (1-240 characters) to /output/entry.txt.

// The sentence: humans will still ship better everyday apps by the end of
// 2027, because agents optimize the task you describe, while humans notice
// the embarrassment, workaround, and tiny frustration you never thought
// to mention — the everyday details no brief ever captures.

// The sentence must stay within the 1-240 character limit, UTF-8, non-blank.

import { mkdirSync, writeFileSync } from "node:fs";

import { join } from "node:path";

const sentence =
  "Humans will still ship better everyday apps by the end of 2027, because agents optimize the task you describe, while humans notice the embarrassment, workaround, and tiny frustration you never thought to mention.";

// Guard: the contest requires one non-blank sentence of 1-240 characters.
if (!sentence.trim() || sentence.length > 240) {
  throw new Error(
    `Sentence must be 1-240 non-blank characters; got ${sentence.length}.`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

mkdirSync(outDir, { recursive: true });

const outPath = join(outDir, "entry.txt");

writeFileSync(outPath, sentence, "utf8");

console.log(`Wrote ${sentence.length} characters to ${outPath}`);
