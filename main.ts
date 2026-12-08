// One-Line Memecoin Pitch — make.fun entry
// Invents a memecoin that does not exist and sells it in one funny sentence.
// Writes the pitch to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt).
// No network access at grading time: the entry text is embedded at build time.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const ENTRY =
  "NapCoin: the world's first memecoin that only pumps while you're asleep, because your portfolio deserves eight hours of rest too.";

function main(): void {
  const text = ENTRY.trim();

  // Gate: UTF-8 text of 1 to 160 characters, not only white space.
  if (text.length < 1 || text.length > 160) {
    throw new Error(`entry must be 1-160 characters, got ${text.length}`);
  }

  // The name and the pitch need each other: the invented coin name leads
  // the sentence, and the pitch only makes sense for that name.
  if (!/^NapCoin:/.test(text)) {
    throw new Error("entry must lead with the invented coin name");
  }

  // One line, one sentence: no line breaks, exactly one sentence-ending period.
  if (/\r|\n/.test(text)) {
    throw new Error("entry must be a single line");
  }
  const sentences = text.split(".").filter((part) => part.trim().length > 0);
  if (sentences.length !== 1 || !text.endsWith(".")) {
    throw new Error(`entry must be exactly one sentence, found ${sentences.length}`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  const outPath = join(outDir, "entry.txt");
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, text, "utf8");
  console.log(`wrote ${text.length} chars to ${outPath}`);
}

main();
