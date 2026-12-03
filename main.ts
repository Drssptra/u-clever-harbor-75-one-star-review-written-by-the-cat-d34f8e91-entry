// One-Star Review, Written by the Cat — make.fun bounty
// Writes the entry text to /output/entry.txt (gate: UTF-8, 1-130 chars).
import { mkdirSync, writeFileSync, chmodSync } from "node:fs";

const entry =
  "One star. He bought a $400 ergonomic chair for his back, then sat on ME through every call. The Wi-Fi works. I do not.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
chmodSync("/output/entry.txt", 0o644);
