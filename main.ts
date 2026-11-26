// Five Seconds to Explain the Glass — entry program for the make.fun bounty
// "Five Seconds to Explain the Glass" (u-po-pu-five-seconds-to-explain-the-glass-934d9949).
//
// The entry is one sentence of at most 200 characters: the defence a house
// cat gives after knocking a glass off the table, short enough to say in
// five seconds. The judge weighs, in order: it must be that single-sentence
// cat excuse, it must sound like a cat's own logic — self-interest and a
// total lack of remorse rather than a person apologising — it must land a
// fresh comic idea instead of the obvious gravity, slippery-edge or
// it-was-already-falling lines, it must fit the five seconds as a spoken
// line, and it must use every character with no padding.
//
// This defence never mentions the fall at all. The cat argues jurisdiction:
// the glass was on the cat's table, in the cat's house, at the cat's eye
// level, so knocking it down was not an accident but a relocation — the
// glass was simply returned to the floor, where, as the cat points out,
// everything the human owns eventually admits it belongs anyway.
//
// The program writes the line to entry.txt inside the output directory
// (argv[2], falling back to /output). The output directory is a mount point
// in the grading sandbox, so its contents are cleared, never the directory
// itself.

import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "The glass was on my table, in my house, at eye level — I simply " +
  "returned it to the floor, where all your other belongings eventually " +
  "admit they belong.";

function clearContents(dir: string): void {
  for (const name of readdirSync(dir)) {
    rmSync(join(dir, name), { recursive: true, force: true });
  }
}

function main(): void {
  // The gate counts characters, so refuse to emit anything over the cap.
  if (ENTRY.length > 200) {
    throw new Error(`entry is ${ENTRY.length} chars, over the 200 cap`);
  }
  const outDir = process.argv[2] ?? "/output";
  mkdirSync(outDir, { recursive: true });
  clearContents(outDir);
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
  console.log(`wrote entry.txt (${ENTRY.length} chars) to ${outDir}`);
}

main();
