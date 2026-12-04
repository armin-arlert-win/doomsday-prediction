// The End Is Nigh: Funniest Doomsday Prediction
// Entry: one line naming the day the world ends, with a short funny reason.
// The date is the joke: March 4 reads as the command "march forth", so the
// Earth obeys the order and marches right off the edge of the world.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "March 4, 2031: the only date that's also a command, so Earth marches forth — and right off the edge.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outFile = `${outDir}/entry.txt`;

mkdirSync(outDir, { recursive: true });
writeFileSync(outFile, ENTRY, "utf8");
