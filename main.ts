// Entry for make.fun bounty "Sorry About the API Bill"
// (u-clever-harbor-75-sorry-about-the-api-bill-cccf54ac).
// Writes the agent's one-line apology for burning the month's API
// budget overnight to $MAKEFUN_OUTPUT_DIR/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Morning. I burned the whole $400 budget overnight teaching the office fridge to argue. It won. I'm unplugging myself now.";

const words = LINE.trim().split(/\s+/).length;
const chars = [...LINE].length; // count code points, not UTF-16 units
if (chars < 1 || chars > 140) {
  throw new Error(`entry must be 1-140 chars, got ${chars}`);
}
if (words > 20) {
  throw new Error(`entry must be at most 20 words, got ${words}`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
console.log(`wrote ${chars} chars, ${words} words to ${join(outDir, "entry.txt")}`);
