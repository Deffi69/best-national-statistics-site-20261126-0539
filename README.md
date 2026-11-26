# Japan in Numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/Deffi69/best-national-statistics-site-20261126-0539/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/Deffi69/best-national-statistics-site-20261126-0539/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

[![Bounty](https://img.shields.io/badge/bounty-%2450-brightgreen)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![Competition](https://img.shields.io/badge/make.fun-best--national--statistics--site--20261126--0539-blue)](https://make.fun/c/best-national-statistics-site-20261126-0539)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](LICENSE)

A national statistics site for the [make.fun "Make the best national
statistics site" bounty](https://make.fun/c/best-national-statistics-site-20261126-0539) — $50, closes 29 Nov 2026 12:39 WIB.

**Japan in Numbers** counts one country carefully: 123.9 million people, a
$4.03 trillion economy, and the oldest population on Earth. Its signature
visual is the upside-down population pyramid — widest in the middle, narrow
at the bottom — drawn in code, like every chart on the site.

## What is inside

- **Overview** — headline indicators, the inverted population pyramid (2024,
  toggle between thousands and percent of population), and the shrinking
  population trend since the 2010 peak.
- **Prefectures** — a working explorer for all 47 prefectures: search by name
  or capital, filter by region, sort by population, area or density, plus a
  top-ten bar chart.
- **Economy** — nominal GDP 2000–2024 with a year-range toggle, government
  debt, unemployment and trade.
- **Society** — the ageing curve (65+ share 2000–2024), fertility, life
  expectancy, median age and urbanisation.
- **Geography & nature** — Fuji, volcanoes, earthquakes, islands and land use.
- **Daily life** — the Shinkansen, working hours, vending machines and
  convenience stores.
- **Sources & methodology** — every figure traced to its source and year.

## Run it

```sh
node serve.ts   # then open http://localhost:8080
```

The site is plain static files under `app/` — no build step, no network
request, no framework. All charts are drawn on `<canvas>` from the figures
in `app/data.js`.

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
