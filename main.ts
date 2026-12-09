import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const MAX_CHARS = 199;
const line =
  "Two stars: he works all day to afford a box, then sleeps in the bed I already claimed, yet still feeds me late and calls it love.";

if (line.length > MAX_CHARS) throw new Error("entry too long");
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
if (readFileSync("/output/entry.txt", "utf8") !== line + "\n")
  throw new Error("read-back mismatch");
