import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "I can't come in today — I sneezed so hard my voice left, and it's hiding in the couch cushions with the remote, refusing all negotiations.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
