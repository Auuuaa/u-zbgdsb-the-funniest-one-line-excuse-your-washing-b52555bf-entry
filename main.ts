// The Funniest One-Line Excuse Your Washing Machine Gave for Eating One Sock
//
// Why this line works:
// - First-person washing-machine voice: the machine confesses, not denies.
// - Petty and specific: an off-balance spin cycle, the rubber gasket as
//   the hiding place, and the all-too-real crime of wet jeans left sitting
//   in the drum for six hours.
// - Punchline: "We're even" turns a lost sock into a settled grudge —
//   the machine isn't broken, it's keeping score.

import { writeFileSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const line =
  "That sock threw my spin cycle off-balance, so I fed it to the rubber gasket. Petty? You left wet jeans in me for six hours. We're even.";

if (line.length > 160) {
  throw new Error(`Excuse is ${line.length} characters; limit is 160.`);
}
if (line.includes("\n") || line.includes("\r")) {
  throw new Error("Excuse must be exactly one line.");
}

const scriptDir = dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR;

let written = false;
if (outputDir) {
  try {
    mkdirSync(outputDir, { recursive: true });
    writeFileSync(join(outputDir, "entry.txt"), line + "\n", "utf8");
    written = true;
  } catch {
    written = false;
  }
}
if (!written) {
  try {
    writeFileSync(join(scriptDir, "entry.txt"), line + "\n", "utf8");
  } catch {
    // Output directory may be read-only; the line still prints below.
  }
}

console.log(line);
