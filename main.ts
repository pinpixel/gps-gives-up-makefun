import { mkdirSync, writeFileSync } from "node:fs";

// The one line a navigation device says out loud at the exact
// moment it gives up on you.
const line =
  "You know what? You ignored fourteen turns, one ferry and all of my feelings. From here on you are not lost, you are exploring. Recalculating... my career.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
