// One Line, 2027: The Bold Bitcoin and AI Call
// Entry for the make.fun bounty "One Line, 2027: The Bold Bitcoin and AI Call"
// (u-kestrel-forge-one-line-2027-the-bold-bitcoin-and-ai-4dab2a0f).
//
// The entry is a single bold, checkable prediction about Bitcoin and AI in
// 2027: by June 2027 AI-run mining pools control 51% of Bitcoin's hashrate,
// and BTC tops $300,000 as the network's largest miner stops being human.
// 51% is a public, checkable threshold; June 2027 and $300,000 pin the
// claim to a date and a price; the twist is that the miner is no longer human.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "By June 2027, AI-run pools control 51% of Bitcoin's hashrate — and BTC tops $300,000 as the network's largest miner stops being human.";

// The sealed gate only accepts UTF-8 text of 1 to 180 characters, not only
// white space. Fail loudly here instead of shipping an invalid entry.
if (LINE.length < 1 || LINE.length > 180 || LINE.trim().length === 0) {
  console.error(`entry line is ${LINE.length} chars, must be 1-180`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
console.log(LINE);
