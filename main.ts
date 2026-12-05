import { mkdirSync, writeFileSync } from 'node:fs';

const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
mkdirSync(out, { recursive: true });
const target = out + '/entry.txt';
writeFileSync(target, "$48,017. Monday CME gap-fill buying after 379,443 BTC of three-day liquidation volume lifts Bitcoin off the $40,833 low to close 7 December on Binance BTC/USDT at the exact 38.2% retracement of the 4 December $59,640 high.");
