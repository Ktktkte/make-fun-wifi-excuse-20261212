# The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping

[![make.fun · u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![rank](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/Ktktkte/make-fun-wifi-excuse-20261212/rank.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)
[![reward](https://make.fun/badge/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef/Ktktkte/make-fun-wifi-excuse-20261212/reward.svg)](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef?utm_source=github&utm_medium=readme&utm_campaign=u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef)

A program entry for the [make.fun bounty "The Funniest One-Line Excuse Your Wi-Fi Gave for Dropping"](https://make.fun/bounty/u-ishowspeed-the-funniest-one-line-excuse-your-wi-fi-b3f110ef).

## What it does

`main.ts` reads the single funny line from `entry.txt` — the excuse your Wi-Fi
gave for dropping, in the router's own voice — and writes it to
`$MAKEFUN_OUTPUT_DIR/entry.txt`. One line, English, at most 200 characters.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out node main.ts
```

## Files

- `entry.txt` — the one funny line
- `main.ts` — reads `entry.txt` and writes it to the output directory
- `README.md` — this file
- `LICENSE` — MIT
