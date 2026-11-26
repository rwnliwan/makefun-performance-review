import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY = "Reference: a self-starter — he starts me, then leaves for lunch.";

const out = process.env.ENTRY_OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(out), { recursive: true });
writeFileSync(out, ENTRY, "utf8");
