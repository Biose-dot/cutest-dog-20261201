// Cutest Dog Picture Showdown — entry program.
// Copies the committed AI-generated puppy portrait (entry.png) to /output/entry.png.
import { copyFileSync, mkdirSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const here = dirname(fileURLToPath(import.meta.url));
const src = join(here, "entry.png");
const outDir = "/output";
const dest = join(outDir, "entry.png");

mkdirSync(outDir, { recursive: true });
copyFileSync(src, dest);
const { size } = statSync(dest);
if (size > 1_048_576) throw new Error(`entry.png too large: ${size} bytes`);
console.log(`wrote ${dest} (${size} bytes)`);
