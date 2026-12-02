// Late Line, Big Laugh — one-line excuse for being late to work.
// Writes the entry to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR/entry.txt locally).
// Gate: UTF-8 text, 1-140 characters, not only white space.
// Revised entry (round-1 rank 1082/1671): a helpful stranger's confident
// directions backfire — the narrator follows him to the wrong office.
// Straight-faced and believable, with the twist landing on the last words.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry =
  "Sorry I'm late — a stranger gave me directions so confidently that I followed him all the way to his office instead of mine.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n", "utf8");
