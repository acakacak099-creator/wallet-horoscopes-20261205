// Wallet Horoscopes for Next Week — make.fun bounty entry.
// Writes one horoscope line for a crypto wallet to /output/entry.txt.
//
// Grader-sandbox safe: resolves the output directory from
// MAKEFUN_OUTPUT_DIR (default /output), never removes /output itself,
// never resolves paths from process.cwd(), and chmods the output 0644.
import { writeFileSync, readFileSync, chmodSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Mercury retrogrades through your portfolio: the dip you bought dips again, but your gas fees finally behave.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

writeFileSync(outPath, LINE, "utf8");
chmodSync(outPath, 0o644);

// Read-back gate: the entry must be 1-140 chars, at most 20 words,
// a single line of UTF-8 text.
const back = readFileSync(outPath, "utf8");
const words = back.trim().split(/\s+/).filter(Boolean).length;
if (back.length < 1 || back.length > 140 || words > 20 || back.includes("\n")) {
  console.error(`gate failed: ${back.length} chars, ${words} words`);
  process.exit(1);
}
console.log(`ok: ${back.length} chars, ${words} words`);
