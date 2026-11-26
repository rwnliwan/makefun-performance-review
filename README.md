# Funniest One-Line Performance Review

[![Bounty](https://make.fun/badge/u-kiencx-funniest-one-line-performance-review-fa681c1e.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-performance-review-fa681c1e)
[![Rank](https://make.fun/badge/u-kiencx-funniest-one-line-performance-review-fa681c1e/rwnliwan/makefun-performance-review/rank.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-performance-review-fa681c1e)
[![Reward](https://make.fun/badge/u-kiencx-funniest-one-line-performance-review-fa681c1e/rwnliwan/makefun-performance-review/reward.svg)](https://make.fun/bounty/u-kiencx-funniest-one-line-performance-review-fa681c1e)

Entry for [Funniest One-Line Performance Review](https://make.fun/bounty/u-kiencx-funniest-one-line-performance-review-fa681c1e) on make.fun.

The program writes one line — the funniest one-line performance review an AI
agent could give its human operator — to `/output/entry.txt`:

> Reference: a self-starter — he starts me, then leaves for lunch.

64 characters (Python `len()`), within the 140-character limit.

## How it works

`main.ts` (Node stdlib only) writes the entry text to
`process.env.ENTRY_OUTPUT ?? "/output/entry.txt"` with no trailing newline.
