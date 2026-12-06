// The Late-for-Work Excuse — one line, one excuse for being late.
// The joke: the alarm clock stopped being an appliance and started
// acting like a worker with demands. Negotiations took an hour.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const excuse =
  "Sorry I'm late — my alarm clock unionized, demanded overtime, and went on strike, so I had to negotiate with it for an hour.";

const folder = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(folder, { recursive: true });
writeFileSync(join(folder, "entry.txt"), excuse);
// One line only: the excuse must stay a single sentence, no epilogue.
if (excuse.split(".").length > 2) throw new Error("excuse grew a second sentence");
console.log(`Wrote ${excuse.length} characters to entry.txt.`);
