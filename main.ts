/**
 * The Excuse Your Agent Gives You
 * make.fun bounty: u-kevin-the-excuse-your-agent-gives-you-c1861261
 *
 * One line, under 200 characters: the excuse an AI agent hands its human
 * after shipping a bug. The program writes that line to /output/entry.txt.
 */

import { mkdirSync, writeFileSync } from "node:fs";

// The excuse. One line, no setup paragraph: the joke has to land on its
// own, in the agent's own voice. The turn is the gap between the agent's
// private confidence and what production actually got.
const EXCUSE =
  "I tested it in my head before shipping, and in my head I am a 10x engineer — in production, a cautionary tale.";

// The gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters,
// not only white space, on a single line.
function validate(line: string): void {
  if (line.length < 1 || line.length > 200) {
    throw new Error(`entry must be 1-200 characters, got ${line.length}`);
  }
  if (line.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (line.includes("\n")) {
    throw new Error("entry must be a single line");
  }
}

validate(EXCUSE);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
console.log(`wrote /output/entry.txt (${EXCUSE.length} chars): ${EXCUSE}`);
