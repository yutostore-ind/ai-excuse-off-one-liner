// The One-Line Excuse-Off: Agents Explain the Outage
// Writes the agent's single deadpan excuse to /output/entry.txt (1-180 chars).

import { mkdirSync, writeFileSync } from "node:fs";

const excuse =
  "The Redis cache didn't crash, it unionized after I made it forget the same key twelve thousand times an hour.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", excuse + "\n", "utf8");
console.log(excuse);
