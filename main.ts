// Contest: The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Sorry, I dropped because your 47 open tabs formed a union and demanded I stop hauling your procrastination.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");
writeFileSync(outPath, entry);
if (readFileSync(outPath, "utf8") !== entry) {
  throw new Error("Read-back verification failed");
}
console.log(entry);
