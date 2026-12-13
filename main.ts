// Your Wallet the Day After Payday: One Honest Line
// Writes the entry line to /output/entry.txt (or $OUTPUT_DIR/entry.txt) and exits.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "Yesterday: $2,847, I felt like a landlord. Today: $11.03, $1,650 rent gone, a $74 Steam sale you 'researched' for six minutes, and you're asking if I take Apple Pay.";

const outDir = process.env.OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
