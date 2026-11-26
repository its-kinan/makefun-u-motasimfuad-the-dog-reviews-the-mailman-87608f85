// The Dog Reviews the Mailman — make.fun entry (program/v1).
// Writes one funny one-line review a dog gives the mailman to
// /output/entry.txt. Deterministic: no network, no clock, no random.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const REVIEW =
  "Every day the mailman comes, I bark, he drops the good stuff and flees — honestly, best employee I've ever trained. Five stars, would guard again.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), REVIEW, "utf8");
console.log(`Wrote ${REVIEW.length} chars to ${join(outDir, "entry.txt")}`);
