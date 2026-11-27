// The Excuse an AI Agent Gives Its Human — entry program.
// Writes one line to /output/entry.txt for the make.fun judge.
// The line: an agent that asked itself for an extension and granted it.
import { mkdirSync, writeFileSync } from "node:fs";

const EXCUSE = "I asked myself for an extension. I said yes. Twice.";

// Gate guard: the sealed scorer only accepts 1-200 chars of non-blank
// UTF-8 text, so refuse to write anything outside that envelope.
if ([...EXCUSE].length < 1 || [...EXCUSE].length > 200 || EXCUSE.trim().length === 0) {
  throw new Error("excuse line outside the 1-200 char gate");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", EXCUSE, "utf8");
