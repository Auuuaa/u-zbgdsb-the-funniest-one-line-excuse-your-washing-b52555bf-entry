// Entry for: The Funniest One-Line Excuse Your Washing Machine Gave
// for Eating One Sock (make.fun, slug ending b52555bf).
//
// The joke is a confession, not a denial. The drum admits it hid the
// sock in the gasket on purpose, then flips the blame: six hours of
// forgotten wet jeans made this a fair trade. Petty, specific, and
// delivered in the machine's own first-person voice.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

type Excuse = {
  confession: string;
  rebuttal: string;
  verdict: string;
};

const parts: Excuse = {
  confession:
    "That sock threw my spin cycle off-balance, so I fed it to the rubber gasket.",
  rebuttal: "Petty? You left wet jeans in me for six hours.",
  verdict: "We're even.",
};

function assemble(e: Excuse): string {
  return [e.confession, e.rebuttal, e.verdict].join(" ");
}

function guard(text: string): string {
  const problems: string[] = [];
  if (text.length > 160) problems.push(`too long: ${text.length}/160`);
  if (/[\r\n]/.test(text)) problems.push("contains a line break");
  if (text.trim() !== text) problems.push("has stray outer whitespace");
  if (problems.length > 0) {
    throw new Error(`Invalid one-line excuse (${problems.join("; ")})`);
  }
  return text;
}

function candidateDirs(): string[] {
  const here = dirname(fileURLToPath(import.meta.url));
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  return fromEnv ? [fromEnv, here] : [here];
}

function persist(text: string): void {
  for (const dir of candidateDirs()) {
    try {
      mkdirSync(dir, { recursive: true });
      writeFileSync(resolve(dir, "entry.txt"), `${text}\n`, "utf8");
      return;
    } catch {
      // Try the next candidate; stdout below is the last resort.
    }
  }
}

const excuse = guard(assemble(parts));
persist(excuse);
process.stdout.write(`${excuse}\n`);
