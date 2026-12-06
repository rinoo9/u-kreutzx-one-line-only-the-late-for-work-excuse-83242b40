import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";
const ENTRY = "Sorry I'm late — my alarm clock unionized, demanded overtime, and went on strike, so I had to negotiate with it for an hour.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY);
console.log("entry written to " + join(outDir, "entry.txt") + ", " + ENTRY.length + " chars");
