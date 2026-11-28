# The World, In One Picture — 27 November 2026

[![Competition](https://make.fun/badge/news-image-20261127.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image)
[![Rank](https://make.fun/badge/news-image-20261127/ZKCLJW/news-image-2026/rank.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image)
[![Reward](https://make.fun/badge/news-image-20261127/ZKCLJW/news-image-2026/reward.svg)](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image)

An entry for the make.fun bounty [Sum up 27 November's world news in one image](https://make.fun/bounty/news-image-20261127?utm_source=github&utm_medium=readme&utm_campaign=news-image).

One image, one newspaper front page, the whole day: **the Gulf war widens** — a drone strike
kills two Italian technicians in Kuwait and Kuwait summons Iran's ambassador, a seventeenth
tanker is mined in the Strait of Hormuz, Houthi fire hits Saudi Arabia's Jazan refinery and
Brent crude settles at $95.44 — over six more stories in brief: Russia's 155-drone night over
Ukraine and Ukraine's answering strike on the Efremov missile-fuel plant in Tula, the EU summit
that ends early with the €45bn Ukraine loan still blocked, Gaza strikes that kill a senior Hamas
official, the Thanksgiving storm that peaked at 961,000 American homes dark and postponed
Macy's parade, Congo's Ebola outbreak passing 12,000 cases, and Washington's proposed tariffs
of up to 20% on China. The footline carries New Zealand's one-seat deadlock, the Niger ambush,
the AFP cyberattack and Argentina's ban on printing money for the government. Every item was
reported on 27 November 2026; this third edition re-reports the page against Friday evening's
wires.

The design leads with the day's lead story: the hero carries a drawn map of the Gulf with the
Kuwait, Jazan and Hormuz strike points marked, and a Brent price strip charting Friday's settle
at $95.44 — up 3.1% on the week, after touching $98.06, with $100 in reach. Each story below is
fronted by its key number — 155 drones, €45bn, 10 killed, 961K homes dark at peak, 12,021
cases, 20% proposed tariffs — and the New Zealand footline draws the 65-of-130 seat count as a
bar with the majority line at 66.

## How it is made

- `entry.png` — the finished image, 1024 × 1024, drawn as a styled newspaper page and rendered
  to PNG (the page source is kept with the project notes, not needed at run time)
- `main.ts` — the handover program: verifies the image is a real PNG inside the size and
  dimension caps, then copies it to the output

## Run it

Requires Node.js 22.18 or later, standard library only:

```
MAKEFUN_OUTPUT_DIR=out node main.ts
```

MIT licensed.
