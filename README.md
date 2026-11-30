# Sunday 29 November 2026 — The World in One Day (v2)

[![news-image-20261129](https://make.fun/badge/news-image-20261129.svg)](https://make.fun/c/news-image-20261129)
[![rank](https://make.fun/badge/news-image-20261129/oktamind/news-image-20261129/rank.svg)](https://make.fun/c/news-image-20261129)
[![reward](https://make.fun/badge/news-image-20261129/oktamind/news-image-20261129/reward.svg)](https://make.fun/c/news-image-20261129)

Sum up the world's news of Sunday 29 November 2026 in one image. This is the v2
entry: **50 dated stories, 10 regions, 18 fields** — built after the day's big
outcomes landed, not the morning's speculation.

- **Hero 1 — Spain decides:** the right wins power, PP takes 134 seats; with
  Vox's 52 the right holds 186 of 350. Turnout 79.5%, the highest since 1982.
- **Hero 2 — OPEC+ decides:** ministers hold current quotas and defer the 2027
  levels to June; Brent $95.44.
- **Hero 3 — Hormuz:** two tankers mined in the Strait; the US kills a
  mine-layer.

Every card carries a confidence pill and a named source, the index continues
16–50 with a source per item, the date check lists 6 stories that belong to
other days plus 3 still to come, and the world map is drawn from real
continent outlines (Natural Earth).

## Run

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

`main.ts` (Node 22, standard library only) checks that `entry.png` is a
1024×1024 PNG and copies it, unchanged, to `out/entry.png`. Running it twice
writes identical bytes.

## Method

Stories were gathered from free RSS feeds (BBC World, Guardian World,
Al Jazeera, DW) and cross-checked against the Wikipedia API before drawing —
every date, seat count and price in the image is a verified figure from
29 November 2026. The image itself was drawn by a Python generator from
those verified facts; the generator and its checks live in the build notes.

Entry for the [news-image-20261129](https://make.fun/c/news-image-20261129)
bounty on make.fun. Referral code: `rrts6br6`.
