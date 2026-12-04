import { mkdirSync, writeFileSync } from "node:fs";

// SOL Tomorrow call, built 4 Dec 2026 16:43 WIB from live CoinGecko data:
// SOL $66.84 (+1.67% 24h, 24h volume $8.3B), 2-day range $63.20-$72.66.
// The bounce off the $63.20 low peaked at $69.34 and is fading into lower
// highs, so the call is for a drift down toward $64 on 5 December.
const CALL =
  "SOL ends 5 December near $64 ($62-$66): the bounce off the $63.20 low is fading into lower highs after $8.3B of sell-side volume. A close above $70 breaks the lower-high sequence and kills this call.";

mkdirSync(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", { recursive: true });
const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeFileSync(`${outDir}/entry.txt`, CALL, "utf8");
