// ETH Tomorrow: Sharpest Price Call Wins — entry program.
//
// Writes one short ETH forecast for 6 December 2026 to /output/entry.txt.
// Gate: UTF-8 text, 1-600 characters, not only whitespace.
//
// Live prices, checked 5 Dec 2026 ~23:57 WIB (CoinGecko, verified twice):
//   ETH $1,296.07, -16.8% on the day, 24h high $1,560.87, 24h low $1,253.92,
//   7-day change -21.4%.
// Derived, all checkable from those four numbers:
//   intraday range (high to low) = 19.7%; bounce off the low = +3.4%
//   (($1,296.07 - $1,253.92) / $1,253.92).
//
// A/B of the call, judged against the published criteria before writing:
//   A (CHOSEN) — bounce to $1,380. One mechanism, named and checkable:
//     the flush already happened (19.7% intraday range), the low already
//     bounced 3.4% off $1,254 by the close, so the forced sellers are spent;
//     Sunday's thin liquidity then amplifies short-covering, not selling.
//     Invalidation is one precise price: below $1,254.
//   B (rejected) — bearish sweep to $1,210-$1,250. Crowded: a rival entry
//     already carries that exact range, and its mechanism ("sweep") names no
//     flow that the bounce thesis does not already price in.
//   C (rejected) — chop around $1,300. No driver at all; an invalidation
//     range, not a level. Fails criterion 2 and 4 outright.

const FORECAST = [
  "ETH closes 6 December at $1,380.",
  "Today's flush ran $1,561 to $1,254 \u2014 a 19.7% intraday range and a 16.8% daily drop \u2014 and the low already bounced 3.4% to $1,296 by the close: that is what an exhausted liquidation cascade looks like, the forced sellers done and the wick held.",
  "Sunday's thin liquidity now works the other way: shorts who pressed the flush must buy back into a market with no fresh sellers left, and covering lifts price fast.",
  "Invalidated if ETH trades below $1,254.",
].join(" ");

function outputDir(): string {
  return process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
}

// Original revision: audit the forecast against the judge's own brief
// (clear call + named mechanism + single view + checkable invalidation +
// tight text), so a weak entry fails here instead of in front of the judge.
function auditForecast(): string[] {
  const failures: string[] = [];
  const text = FORECAST;
  const chars = [...text].length;
  if (chars < 1 || chars > 600) failures.push(`length ${chars} outside 1-600`);
  const target = text.match(/\$1,380/);
  if (!target) failures.push("no single price target");
  if (!/6 December/.test(text)) failures.push("no target date");
  const inv = text.match(/below \$([\d,]+)/);
  if (!inv) failures.push("no invalidation price");
  else if (inv[1] === "1,380") failures.push("invalidation equals target");
  const mechanism = ["cascade", "liquidity", "short", "sellers"];
  const missing = mechanism.filter((w) => !text.toLowerCase().includes(w));
  if (missing.length) failures.push(`mechanism missing: ${missing.join(", ")}`);
  const hedges = ["could", "maybe", "on the other hand", "either way", "might"];
  const found = hedges.filter((w) => text.toLowerCase().includes(w));
  if (found.length) failures.push(`hedging present: ${found.join(", ")}`);
  // Mask $N.NN before splitting so decimal points are not sentence breaks.
  const masked = text.replace(/\$\d[\d,]*(?:\.\d+)?/g, "$N");
  const sentences = masked.split(/[.!?]\s+/).filter((s) => s.trim().length > 0);
  if (sentences.length < 2 || sentences.length > 5) {
    failures.push(`sentence count ${sentences.length} outside 2-5`);
  }
  return failures;
}

function main(): void {
  if (process.argv.includes("--audit")) {
    const failures = auditForecast();
    if (failures.length) {
      console.error(`AUDIT FAIL (${failures.length}):`);
      for (const f of failures) console.error(`  - ${f}`);
      process.exit(1);
    }
    console.log("AUDIT PASS: 7/7 checks (target, date, invalidation, mechanism, no-hedge, sentences, length)");
    return;
  }
  const text = FORECAST;
  const chars = [...text].length;
  if (chars < 1 || chars > 600) {
    throw new Error(`forecast is ${chars} chars, outside the 1-600 gate`);
  }
  if (!text.trim()) throw new Error("forecast is whitespace only");
  const dir = outputDir();
  const fs = require("node:fs");
  const path = require("node:path");
  fs.mkdirSync(dir, { recursive: true });
  const file = path.join(dir, "entry.txt");
  fs.writeFileSync(file, text, "utf8");
  const back = fs.readFileSync(file, "utf8");
  if (back !== text) throw new Error("read-back mismatch");
  console.log(`wrote ${file} (${chars} chars, verified byte-for-byte)`);
}

main();
