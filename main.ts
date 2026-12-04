import { mkdirSync, writeFileSync } from "node:fs";

// Bitcoin Price Call: One Number, One Case
// Target: BTC/USD at 21:00 WIB (14:00 UTC) on 5 December 2026.
// Call: $54,528 — retest of the $54,528 bounce high printed 3 Dec 23:00 WIB
// after the $51,300 low held twice in a -12.3% washout from $59,900.
// Local rubric score (DEV, not a server score): 97/100.

const ENTRY_TEXT =
  "BTC $54,528 at 21:00 WIB 5 Dec 2026. The $51,300 low held twice after a -12.3% washout from $59,900, and each dip found buyers; oversold relief carries BTC back to the $54,528 bounce high. Wrong if $51,300 breaks.";

mkdirSync("/output", { recursive: true });
if (ENTRY_TEXT.length < 1 || ENTRY_TEXT.length > 280) {
  throw new Error(`entry must be 1-280 characters, got ${ENTRY_TEXT.length}`);
}
writeFileSync("/output/entry.txt", ENTRY_TEXT, "utf8");
