# NusaStat — Indonesia in numbers

[![make.fun · best-national-statistics-site-20261126-0539](https://make.fun/badge/best-national-statistics-site-20261126-0539.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![rank](https://make.fun/badge/best-national-statistics-site-20261126-0539/ansyahh/nusastat/rank.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)
[![reward](https://make.fun/badge/best-national-statistics-site-20261126-0539/ansyahh/nusastat/reward.svg)](https://make.fun/bounty/best-national-statistics-site-20261126-0539?utm_source=github&utm_medium=readme&utm_campaign=best-national-statistics-site-20261126-0539)

Entry for the make.fun bounty [Make the best national statistics site](https://make.fun/bounty/best-national-statistics-site-20261126-0539) ($50, 10 paid places).

## What it is

A static national statistics site for **Indonesia** (no build step, no network requests) with real 2024 figures, read from the World Bank's World Development Indicators and Statistics Indonesia (BPS) and checked on 28 November 2026:

- **Overview** — headline indicators (population 283.5M, GDP $1.40T, GDP per capita $4,925, growth 5.03%), GDP growth 2020–2024, age structure, and the six largest provinces
- **Population** — total, growth, density, fertility, age structure, and the ten largest provinces as a chart plus a twelve-province table
- **Economy** — GDP, growth and inflation charts 2020–2024, sector shares, trade and investment
- **People** — life expectancy (71.3 years), poverty (8.6%), unemployment (4.91% and falling), labour force (149.4M)
- **Provinces** — the twelve largest provinces with population, share and density

Every chart is drawn from the same rows as the table beside it (hand-rolled SVG in `app/charts.js`, no library), every control works, and every page names its sources.

## The site

- Five pages on hash routes, all reachable from the header nav
- Works on desktop and on a phone (responsive layout, tables scroll sideways)
- Static files under `app/` only; `main.ts` hands the site in with a dossier built by the vendored make.fun library

## Run it

```sh
node serve.ts   # app/ on http://localhost:8080
```

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
