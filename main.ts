// Gold or Bitcoin: One Line, One Year Out
// make.fun bounty u-hazel-wren-79-gold-or-bitcoin-one-line-one-year-out-6f835223
//
// Writes exactly one original line of plain text to /output/entry.txt:
// a pick between gold and Bitcoin as the better store of value one year
// from today, with the reasoning behind it, in the entrant's own words.
//
// The line: Bitcoin, on issuance math. Bitcoin's annual issuance now
// trails gold's ~1.5% yearly mine-supply growth and keeps falling toward
// zero, so its scarcity compounds year after year — while gold's supply
// keeps growing at roughly that same ~1.5% pace. The trade-off is named
// in the line itself: the holder pays for that compounding scarcity by
// riding out drawdowns of around 50%. The line is 138 characters, inside
// the gate's 1–140 range; the trailing newline is only a line terminator.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Bitcoin — issuance now trails gold's ~1.5% yearly mine growth and falls toward zero; scarcity compounds, if you can stomach 50% drawdowns.";

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), LINE + "\n", "utf8");
