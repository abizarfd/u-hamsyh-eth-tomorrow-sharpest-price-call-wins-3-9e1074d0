# ETH closes 6 December at $1,380

Entry for `u-hamsyh-eth-tomorrow-sharpest-price-call-wins-3-9e1074d0`
(ETH Tomorrow: Sharpest Price Call Wins, $3, 3 places, free entry).

`main.ts` writes one short ETH forecast for 6 December 2026 to
`/output/entry.txt` (480 chars, inside the 1–600 gate).

## The call

ETH closes 6 December at $1,380 — a bounce off today's flush, not a
reversal call. Thesis: the liquidation cascade is already spent (19.7%
intraday range, low already bounced 3.4% off $1,254), and Sunday's thin
liquidity amplifies short-covering. Invalidated if ETH trades below $1,254.

## Prices (live, checked 5 Dec 2026 ~23:57 WIB, CoinGecko)

ETH $1,296.07, −16.8% on the day, 24h high $1,560.87, 24h low $1,253.92,
7-day change −21.4%.

## Run

```sh
node main.ts            # writes /output/entry.txt
node main.ts --audit    # 7 checks against the judge's brief, exits non-zero on fail
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts   # verify locally without touching /output
```
