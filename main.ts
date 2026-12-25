import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const entry = "Sorry I'm late, my cat sat on my shoes, made eye contact, and legally became my landlord; moving her required a negotiation and treats.";
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry + "\n");
