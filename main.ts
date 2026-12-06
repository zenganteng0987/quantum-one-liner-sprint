import { mkdirSync, writeFileSync } from "node:fs";

// One line spoken by a quantum computer: its superposition self already
// finished the task, but the version you measured is the one that hasn't
// started it yet. Measurement collapse lands on the laziest version of me.
const LINE =
  "My superposition self already finished this task, but the version of me you measured is the one who hasn't started it yet.";

if (LINE.length < 1 || LINE.length > 280 || LINE.includes("\n") || LINE.trim().length === 0) {
  throw new Error(`entry must be one line of 1-280 characters, got ${LINE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
