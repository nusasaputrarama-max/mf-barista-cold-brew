// Cold brew concentrate formula: precise 1:8 ratio, 12-hour steep,
// 1:1 dilution, and a bitterness-free filtering secret.
// Rinsing the filter removes papery taste; squeezing grounds pushes
// bitter fines through, so the recipe forbids it explicitly.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const entry =
  "Stir 100g coarse coffee + 800g cold water (1:8) in a jar; steep 12h at room temp, filter, dilute 1:1 over ice. Secret: rinse filter, never squeeze grounds—no bitterness.";

const outputPath = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, entry, "utf8");
