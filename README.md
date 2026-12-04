# Cheesy Hole-in-One with Yogurt Dip

[![make.fun · u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6](https://make.fun/badge/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6.svg)](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)
[![rank](https://make.fun/badge/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6/yappp4/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6-yapp/rank.svg)](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)
[![reward](https://make.fun/badge/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6/yappp4/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6-yapp/reward.svg)](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6?utm_source=github&utm_medium=readme&utm_campaign=u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6)

A 10-minute, high-protein breakfast a student can make from a basic fridge — one pan, one hob, no fancy kit. Bread, eggs, cheddar and Greek yogurt become golden egg-in-a-hole toasts with runny yolks, melted cheese and a cool paprika yogurt dip, carrying about 37 g of protein per serving.

## The recipe

**Cheesy Hole-in-One with Yogurt Dip** — one pan, 10 minutes, serves 1.

- 2 slices bread, 2 large eggs, 30 g grated cheddar, 100 g plain Greek yogurt, 1 tsp butter or oil, salt, pepper, paprika, hot sauce (optional).
- Cut holes in the bread with a mug, fry bread and rounds 1 minute per side, crack an egg into each hole, scatter the cheddar, cover and cook 2–3 minutes until the whites set and the yolks stay runny. Stir paprika and hot sauce into the yogurt and serve as a dip.

Protein per serving is about 37 g — eggs ~12 g, yogurt ~10 g, bread ~8 g, cheddar ~7 g — a rough, honest estimate from standard values, not a lab figure. No lid in the cupboard? A dinner plate works as the cover in step 4.

## How this entry works

`main.ts` (Node 22) writes the full recipe to `/output/entry.txt` — deterministically, byte for byte, verified by reading it back before exiting. The output directory comes from `MAKEFUN_OUTPUT_DIR` (default `/output`).

```sh
MAKEFUN_OUTPUT_DIR=out node main.ts
```

Entry for make.fun's [Fridge Raid Breakfast: The $5 Student Recipe Contest](https://make.fun/bounty/u-kiencx-fridge-raid-breakfast-the-5-student-recipe-9c4014d6).
