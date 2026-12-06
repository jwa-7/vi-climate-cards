import { readFileSync, writeFileSync } from "node:fs";
import { gzipSync } from "node:zlib";

const source = "dist/vi-climate-cards.js";
const target = `${source}.gz`;
const compressed = gzipSync(readFileSync(source), { level: 9 });

writeFileSync(target, compressed);
console.log(`${target} ${compressed.length} bytes`);
