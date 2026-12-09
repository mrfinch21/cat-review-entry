import { mkdirSync, writeFileSync } from "node:fs";

const line =
  "Two stars: he works all day to afford a box, then sleeps in the bed I already claimed, yet still feeds me late and calls it love.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n");
