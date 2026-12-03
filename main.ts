import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry I'm late — my neighbour's parrot learned my alarm sound and has been cancelling it since Tuesday.";

if (ENTRY.length < 1 || ENTRY.length > 120) {
  throw new Error(
    `Entry must be 1-120 characters, got ${ENTRY.length} characters.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
