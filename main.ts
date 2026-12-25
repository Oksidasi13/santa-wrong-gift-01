// SPDX-License-Identifier: MIT
// Santa apologises first and explains second, but the wrong gift itself
// is held back so the dentures land as the last word of the excuse.
import * as fs from "node:fs";
import * as path from "node:path";

const excuse =
  "Ho ho ho, sorry—at 40,000 feet in a snowstorm, 'Timmy, 8, bike' and 'Tim, 80, dentures' look identical, so Timmy got the dentures.";

if (excuse.trim().length === 0 || excuse.length > 200) {
  throw new Error(`excuse runs ${excuse.length} characters; 200 is the ceiling`);
}

const destination = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
fs.mkdirSync(destination, { recursive: true });
fs.writeFileSync(path.join(destination, "entry.txt"), excuse, "utf8");
console.log(`entry.txt ready: ${excuse.length} characters`);
