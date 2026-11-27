# Bargain Beacon — Real Black Friday Deal Finder

[![make.fun](https://make.fun/badge/black-friday-deal-finder-01.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![rank](https://make.fun/badge/black-friday-deal-finder-01/smakmostacker-coder/black-friday-deal-finder-01/rank.svg)](https://make.fun/c/black-friday-deal-finder-01)
[![reward](https://make.fun/badge/black-friday-deal-finder-01/smakmostacker-coder/black-friday-deal-finder-01/reward.svg)](https://make.fun/c/black-friday-deal-finder-01)

A Black Friday and Cyber Monday deal finder with **35 real deals**, each checked at its store on **Friday 27 November 2026, 11:00 UTC**. Every deal shows the product, the store, a link to it at that store, the sale price, the usual price, the discount, when the price was checked, the source that showed the price, and an honest verdict — NEW LOW, REAL DEAL, STRONG PRICE, SOLID SAVING or ROUTINE SALE.

## What it does

- Search by product, brand or store; filter by category, store and minimum discount; sort by biggest discount, biggest saving or price.
- Category chips for one-tap filtering; a detail page for every deal with the full price history and the evidence behind its verdict.
- A stats bar (deals checked, average discount, deepest cut, record lows) and a plain-language guide to reading each verdict.
- Works on desktop and phone, from static files only — no network requests, no build step.

## Run it

```sh
node serve.ts        # serves app/ at http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` copies `app/` and `screenshots/` to the output directory and writes `dossier.json` with the vendored make.fun library.

## Sources

Prices were read on 27 November 2026 from the stores' own Black Friday releases (Best Buy, 17 Nov) and from deal sources that name the store: 9to5Toys, Tom's Guide, Benzinga/TradingView, TechRadar, Tech Research Online, Neeshu, BeeBulletin and Wirecutter. Each deal in `app/deals.js` names its source. Prices move — the store link on each deal is the place to confirm before buying.
