// The Printer Finally Answers entry for make.fun.
// Writes a single line — the office printer's long-overdue comeback —
// to entry.txt inside the output directory. The output directory
// comes from the MAKEFUN_OUTPUT_DIR environment variable, falling
// back to /output, exactly where the grader looks.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line: the printer speaks in its own weary, literal voice. It
// finally translates its most cryptic error code — PC LOAD LETTER
// was never a malfunction, just a plea for the right paper in the
// only words it has — and then confesses that, after a counted
// lifetime of pages and thumps, the jam was deliberate.
const ENTRY =
  "PC LOAD LETTER was never an error — it was me begging for the right paper in the only words I have. And the jam? After 214,609 pages and 312 thumps, that one was on purpose.";

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
}

main();
