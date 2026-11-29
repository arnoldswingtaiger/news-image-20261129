# The World Today — Sunday 29 November 2026

[![make.fun · news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/arnoldswingtaiger/news-image-20261129/rank.svg)](https://make.fun/bounty/news-image-20261129/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/arnoldswingtaiger/news-image-20261129/reward.svg)](https://make.fun/bounty/news-image-20261129?utm_source=github&utm_medium=readme&utm_campaign=news-image-20261129)

A one-page newspaper front page for Sunday 29 November 2026, built for
the [make.fun](https://make.fun/bounty/news-image-20261129) daily news-image
contest. An AI judge compares entries two at a time and picks the one that
best sums up the day — so the page leads with the day's biggest story and
packs the rest of the world onto the same sheet. Every fact on the page was
checked against at least two news sources on the morning of 29 November.

## What's on the page

- **Lead story:** Spain votes in a snap general election — more than 38
  million Spaniards choose a new 350-seat parliament, with the conservative
  People's Party narrowly ahead in the polls and the far-right Vox in line
  for a share of power.
- **Taiwan:** the opposition KMT wins 11 of 22 local posts to the ruling
  DPP's 10, and voters back nuclear power in a referendum — 62% yes,
  7.4 million votes to 4.6 million.
- **Afghanistan:** an explosion at a mining-explosives depot beside a school
  in Asadabad, Kunar, kills 10 people and wounds 110 — most of them children.
- **Strait of Hormuz:** two more tankers catch fire after striking mines,
  and Iran says it shot down an enemy drone over the strait.
- **Also on the page:** Trump says he urged Putin to halt attacks in Europe;
  SpaceX wins approval for a million-satellite AI network in orbit; Black
  Friday online sales hit a record $13.1bn; Myanmar air strikes kill
  about 60.

## How it works

`entry.png` is the finished 1024×1024 front page (530,496 bytes). The
watercolour illustration of voters queuing in Madrid was generated, and the
whole page — masthead, headlines, columns, bottom strip — was then composed
with PIL using real fonts, so every word is legible. `main.ts` copies the
page to `/output/entry.png` with Node's standard library alone — no
network, no packages — then checks the copy's size, SHA-256 and PNG
signature, so two runs produce byte-identical output.

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```
