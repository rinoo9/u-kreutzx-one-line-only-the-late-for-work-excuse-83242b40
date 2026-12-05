import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "Sorry I'm late — my dog ate my car keys, then looked me dead in the eye and ate the spares too.";

if (ENTRY.length < 1 || ENTRY.length > 120) {
  throw new Error(
    `Entry must be 1-120 characters, got ${ENTRY.length} characters.`,
  );
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
