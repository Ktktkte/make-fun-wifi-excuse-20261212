import { readFileSync, mkdirSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// The entry lives next to this script, never relative to the caller's cwd.
const scriptDir = dirname(fileURLToPath(import.meta.url));
const entryPath = join(scriptDir, "entry.txt");

function loadLine(): string {
  const raw = readFileSync(entryPath, "utf8");
  const lines = raw.split("\n").filter((l) => l.trim().length > 0);
  if (lines.length !== 1) {
    throw new Error(`entry.txt must hold exactly one line, found ${lines.length}`);
  }
  const line = lines[0].trim();
  if (line.length > 200) {
    throw new Error(`entry line is ${line.length} chars, over the 200-char limit`);
  }
  return line;
}

function main(): void {
  const line = loadLine();

  const outDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outDir) throw new Error("MAKEFUN_OUTPUT_DIR is not set");

  // Write ONLY into the grader-provided output dir; never touch the script dir,
  // and never delete the output dir (it may be a mount).
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
}

main();
