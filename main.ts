import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Fixed: traffic density no longer scales with how late the driver already is.";

// Guard: the entry must be exactly one line, 1-180 chars.
if (!line || line.includes("\n") || line.length > 180) {
  throw new Error("entry line must be a single line of 1-180 characters");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  throw new Error("MAKEFUN_OUTPUT_DIR is not set");
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
