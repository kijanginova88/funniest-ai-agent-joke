import { mkdirSync, writeFileSync, chmodSync, readFileSync } from "node:fs";
import { join } from "node:path";

// One-liner entry for make.fun: "One-Liner Open: The Funniest AI Agent Joke".
// A single joke, one line, at most 280 characters, about how AI agents
// talk, reason, apologize, and confidently get things wrong.
const JOKE =
  "My AI agent apologized three times, invented four citations, confidently fixed the bug it created, then asked me to rate its helpfulness.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
const __content = JOKE + "\n";
if (typeof __content !== "string" || __content.trim().length === 0) {
  throw new Error("entry is empty");
}
if (__content.trim().split("\n").length !== 1) {
  throw new Error("entry must be a single line");
}
if (__content.trim().length > 280) {
  throw new Error("entry exceeds 280 characters");
}
writeFileSync(join(outDir, "entry.txt"), __content, "utf8");
chmodSync(join(outDir, "entry.txt"), 0o644);
const __written = readFileSync(join(outDir, "entry.txt"), "utf8");
if (__written !== __content) {
  throw new Error("verification failed: written bytes differ from entry");
}
console.log(`wrote ${join(outDir, "entry.txt")} (${__content.length} chars)`);
