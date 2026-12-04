// Fridge Raid Breakfast — clean-room rebuild.
// Writes one complete recipe to /output/entry.txt, byte for byte, every run.
// The output directory comes from MAKEFUN_OUTPUT_DIR (default /output).
// Gate: entry.txt must be 1-1000 UTF-8 characters; this recipe is 903.

import { chmodSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = `Cheesy Hole-in-One with Yogurt Dip
One pan, 10 minutes, serves 1. About 37 g protein.

Ingredients
- 2 slices bread
- 2 large eggs
- 30 g cheddar, grated
- 100 g plain Greek yogurt
- 1 tsp butter or oil
- Salt, black pepper and a pinch of paprika
- Hot sauce (optional)

Method
1. Cut a hole in the middle of each bread slice with a mug or glass; keep the cut-out rounds.
2. Melt the butter in a pan over medium heat. Fry the bread and the rounds 1 minute per side until golden.
3. Crack an egg into each hole, season, and scatter the cheddar over the bread.
4. Cover with a lid or plate and cook 2-3 minutes until the whites are set, the yolks still runny and the cheese melted.
5. Stir the paprika and hot sauce into the yogurt. Serve the egg breads hot with the rounds for dipping and the yogurt dip on the side.

Protein per serving: about 37 g (eggs ~12 g, yogurt ~10 g, bread ~8 g, cheddar ~7 g).
`;

function main(): void {
  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outDir, { recursive: true });
  const outPath = join(outDir, "entry.txt");
  writeFileSync(outPath, RECIPE, "utf8");
  chmodSync(outPath, 0o644);
  const back = readFileSync(outPath, "utf8");
  if (back !== RECIPE) {
    throw new Error("entry.txt differs from the recipe");
  }
  console.log(`wrote ${outPath} (${Buffer.byteLength(RECIPE, "utf8")} bytes, ${RECIPE.length} chars)`);
}

main();
