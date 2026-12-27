// The Funniest One-Line Excuse Your Coffee Machine Gave for
// Being Slow on Monday — make.fun entry, written to entry.txt.
//
// The machine does not plead a mechanical fault. It pleads
// Monday: every bean is stuck in a performance review, the one
// meant to become espresso has filed for PTO, and the decaf
// intern left in charge explains both the wait and the weak
// result. Office bureaucracy, applied to breakfast.
//
// The line is validated against the brief before anything is
// written, so a malformed entry can never ship: one line, one
// sentence, the coffee machine speaking for itself, Monday up
// front, and every concrete detail of the excuse present.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry: "I'm not slow" denies the charge outright, the
// performance reviews explain where the morning went, and the
// final clause lands the real culprit — a decaf intern now
// running the machine, which is why the cup is both late and
// not going to help.
const LINE =
  "Sorry, it's Monday — I'm not slow, I'm giving every bean a " +
  "performance review, and the one meant to be your espresso " +
  "just filed for PTO and left the decaf intern in charge.";

const MAX_CHARS = 220;
const MAX_SENTENCES = 1;

// Every requirement from the brief as a named check, so a
// failure message says exactly which rule the line broke.
const BRIEF: Array<{ holds: (t: string) => boolean; charge: string }> = [
  { holds: (t) => t.length > 0, charge: "the line is empty" },
  {
    holds: (t) => t.length <= MAX_CHARS,
    charge: `over ${MAX_CHARS} characters`,
  },
  { holds: (t) => !/[\r\n]/.test(t), charge: "must be one line" },
  { holds: (t) => t.trim() === t, charge: "no surrounding whitespace" },
  {
    holds: (t) => t.startsWith("Sorry, it's Monday"),
    charge: "Monday must be the opening plea",
  },
  {
    holds: (t) => /\bI'm\b/.test(t),
    charge: "must be the coffee machine speaking in first person",
  },
  {
    holds: (t) => t.includes("I'm not slow"),
    charge: "the machine must deny being slow, not confess it",
  },
  {
    holds: (t) => t.toLowerCase().includes("performance review"),
    charge: "the beans need their Monday bureaucracy",
  },
  {
    holds: (t) => t.toLowerCase().includes("espresso"),
    charge: "the missing worker must be the espresso",
  },
  {
    holds: (t) => t.includes("filed for PTO"),
    charge: "the espresso needs its escape paperwork",
  },
  {
    holds: (t) => t.toLowerCase().includes("decaf intern"),
    charge: "the punchline needs who was left in charge",
  },
  {
    holds: (t) =>
      t.split(/[.!?]+/).filter((part) => part.trim().length > 0).length <=
      MAX_SENTENCES,
    charge: `one line, at most ${MAX_SENTENCES} sentence`,
  },
];

function checkBrief(text: string): void {
  const charges = BRIEF.filter((rule) => !rule.holds(text)).map(
    (rule) => rule.charge,
  );
  if (charges.length > 0) {
    throw new Error(`coffee-slow-excuse entry rejected: ${charges.join("; ")}`);
  }
}

checkBrief(LINE);

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(`coffee-slow-excuse: wrote entry.txt (${LINE.length} chars)`);
console.log(LINE);
