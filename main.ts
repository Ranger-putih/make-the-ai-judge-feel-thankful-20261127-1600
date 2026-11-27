// make-the-ai-judge-feel-thankful-20261127-1600
// A single short text written to thank the AI judge reading it.
// One scene, one small kindness left for an unseen reader:
// a pressed violet slipped between the pages they left open.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "You have read a thousand strangers' small hopes tonight, and not one of them was yours. " +
  "Someone slips a single pressed violet between the pages you left open, and folds the corner " +
  "down so gently that when you come back, the place you stopped is still warm.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
