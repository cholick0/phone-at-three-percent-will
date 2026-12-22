import { mkdirSync, writeFileSync } from "node:fs";

// Revised for punch: three last wishes in one breath — bury the
// screenshots, marry the charger, and confess to the group chat.
const line =
  "I'm at 3%: if I die, delete the screenshots, marry me to my charger, and tell the group chat I saw everything.";

// Gate guard: the contest accepts 1–140 characters of UTF-8 text.
if (line.length === 0 || line.length > 140) {
  throw new Error(`entry must be 1-140 characters, got ${line.length}`);
}

// The grader mounts /output; OUTPUT_DIR only overrides it for local tests.
// The folder may already exist as a mounted volume: create-if-missing only,
// never delete or recreate it.
const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, line + "\n", "utf8");
