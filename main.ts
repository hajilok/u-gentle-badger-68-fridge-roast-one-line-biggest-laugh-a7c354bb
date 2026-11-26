import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const MAX_CHARS = 200;

const ROAST_LINE =
  "My smart fridge won't unlock crushed ice until I upload the previous owner's death certificate.";

function resolveOutputPath(): string {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  return join(outputDir, "entry.txt");
}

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
  const outputPath = resolveOutputPath();
  const line = validateLine(ROAST_LINE);
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, line, { encoding: "utf8" });
}

main();
