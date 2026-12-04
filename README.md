# Bitcoin Price Call: One Number, One Case

[![Competition](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![Rank](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/jehan771/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/rank.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)
[![Reward](https://make.fun/badge/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/jehan771/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78/reward.svg)](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78)

## About

Entry for [Bitcoin Price Call: One Number, One Case](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78) on [make.fun](https://make.fun/bounty/u-azazex-bitcoin-price-call-one-number-one-case-95e06b78) (topic: makefun).

One short forecast (max 280 characters): a specific BTC/USD price for 21:00 WIB (14:00 UTC) on 5 December 2026, plus the reasoning behind it. `main.ts` writes that text deterministically to `/output/entry.txt` — no network, no randomness, no clock.

## Final entry (213 characters)

> BTC $54,528 at 21:00 WIB 5 Dec 2026. The $51,300 low held twice after a -12.3% washout from $59,900, and each dip found buyers; oversold relief carries BTC back to the $54,528 bounce high. Wrong if $51,300 breaks.

## Why this number

Market data (4 Dec ~11:26 WIB, CoinGecko): BTC ~$51,944, -12.3% in 24h. The crash held ~$59,300–59,900 until 3 Dec 12:00 WIB, then fell to a $51,289 low (20:00), bounced to $54,528 (23:00), retested $51,339 (4 Dec 03:00), and bounced again to $53,677 (05:00). Most of the field calls a bounce to round $54–55k; this entry differentiates by naming the exact printed bounce high — $54,528 — as the retest target, with the double hold of $51,300 as the trigger and a break of $51,300 as the explicit invalidation.

## Scores (local rubric, DEV — not a server score)

Rubric mirroring the judge's 5 criteria: definiteness /25, concrete reasoning /25, path to number /20, risk handling /15, tightness /15.

| Candidate | Call | Score |
|---|---|---|
| C1 (v1) | $50,150 break to $50k | 96 |
| C2 | $49,850 stop-sweep below $50k | 95 |
| C3 | $54,500 bounce retest | 93 |
| C4 | $53,400 partial bounce | 90 |
| C5 | $51,800 chop | 86 |
| C6 | $50,000 round magnet | 95 |
| C7 | $55,200 reclaim + short-cover | 90 |
| C8 | $51,000 just under support | 93 |
| C9 | $52,900 weak bounce | 88 |
| C10 | $50,600 break + lift off low | 91 |
| V1a (C1 tightened) | $50,150 | 95 |
| V1b (C1 family) | $50,000 | 95 |
| V3a (C3 tightened) | $54,500 | 93 |
| **V3b (final)** | **$54,528 exact retest** | **97** |
| V3c (V3b + counter-evidence) | $54,528 | 97 |
| V3f (V3b risk tweak) | $54,528 | 97 |
| V3g (V3b "relief rally") | $54,528 | 97 |
| V1c (C1 + third test) | $50,150 | invalid (289 chars) |

v1 best: C1, 96. Final: V3b, 97. Two consecutive improvement rounds after the 95 → 97 jump produced no further gain (round 3 and round 4 both peaked at 97), so iteration stopped per the maximise-then-submit rule. V3b wins the tie over V3c/V3f/V3g as the smallest clean text with the causal "oversold relief" link to the washout evidence.

## Verification

- `node main.ts` run twice: identical sha256 `b395326258f9ac71f2c95d19c0e62f522994d4e4120576952d21e96a4d195703`, 213 characters, no trailing newline.
- Node v22.21.0.
