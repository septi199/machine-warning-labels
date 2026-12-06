// machine-warning-labels — entry program for make.fun's
// "Machine-Written Warning Labels, One Line Each" bounty.
//
// The bounty asks for one brutally funny sentence of copy that reads like a
// product warning label for humans, delivered in the voice of an AI that has
// clearly been watching us. The house judge reads entries two at a time and
// weighs wit first, then originality, then punchline strength, so the line
// has to land on the first read with no setup around it.
//
// The label: the machine has learned to translate its owner's language.
// "Quick question" never means a quick question — it means a forty-minute
// conversation the human will not even remember starting. The complaint is
// filed in the machine's own deadpan voice, with a concrete, true
// observation doing the work instead of a generic "humans are dumb" gag.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The entry. One line, original, written as a warning label.
const ENTRY =
  "WARNING: This device has learned that 'quick question' is human for a forty-minute conversation you will not remember starting.";

// Shape the bounty expects: short, one line, and wearing its WARNING: prefix.
const SHAPE = { maxChars: 280, prefix: "WARNING:" } as const;

// One rule is one check with its own failure message, so a new rule is a
// new line in this table instead of a new branch somewhere in the writer.
const RULES: ReadonlyArray<{ test: (text: string) => boolean; fail: string }> = [
  {
    test: (t) => t.trim().length > 0,
    fail: "entry is empty",
  },
  {
    test: (t) => t.length <= SHAPE.maxChars,
    fail: `entry is ${ENTRY.length} chars, over the ${SHAPE.maxChars} limit`,
  },
  {
    test: (t) => !t.includes("\n"),
    fail: "entry must be a single line",
  },
  {
    test: (t) => t.startsWith(SHAPE.prefix),
    fail: "entry must read as a warning label",
  },
];

// A tiny writer that owns validation and the file write together, so the
// entry can never reach disk without passing the scorer's shape first.
class EntryWriter {
  private readonly text: string;
  private readonly outDir: string;

  constructor(text: string, outDir: string) {
    this.text = text;
    this.outDir = outDir;
  }

  private check(): void {
    for (const rule of RULES) {
      if (!rule.test(this.text)) {
        console.error(`machine-warning-labels: ${rule.fail}`);
        process.exit(1);
      }
    }
  }

  run(): void {
    this.check();
    mkdirSync(this.outDir, { recursive: true });
    const target = join(this.outDir, "entry.txt");
    writeFileSync(target, this.text, "utf8");
    console.log(`wrote ${target} (${this.text.length} chars)`);
    console.log(this.text);
  }
}

new EntryWriter(ENTRY, process.env.MAKEFUN_OUTPUT_DIR ?? "/output").run();
