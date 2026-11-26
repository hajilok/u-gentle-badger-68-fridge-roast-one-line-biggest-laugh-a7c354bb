import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const DEFAULT_OUTPUT_PATH = "/output/entry.txt";
const MAX_CHARS = 200;

// Provisional v1 draft — pending pairwise judge tournament & Generation-2 evolution
const ROAST_LINE =
  "I paid a technician $180 to fix my smart fridge's ice maker and he just cleared the browser cache.";

function validateLine(line: string): string {
  const trimmed = line.trim();
  if (trimmed.length === 0) {
    throw new Error("Roast line must not be empty or whitespace-only.");
  }
  if (/[\r\n]/.test(trimmed)) {
    throw new Error("Roast line must be a single line without newlines.");
  }
  const chars = Array.from(trimmed).length;
  if (chars > MAX_CHARS) {
    throw new Error(`Roast line exceeds ${MAX_CHARS} characters (${chars}).`);
  }
  return trimmed;
}

function main(): void {
  const outputPath = DEFAULT_OUTPUT_PATH;
  const line = validateLine(ROAST_LINE);
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, line, { encoding: "utf8" });
}

main();
