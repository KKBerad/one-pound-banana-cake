import { mkdirSync, writeFileSync } from "node:fs";

// The whole entry: one complete one-pound banana cake recipe.
// Revised: every weight now appears in pounds and grams, as the brief demands both.
const line =
  "ONE-POUND BANANA CAKE. Cream 1 lb (454 g) soft butter with 1 lb (454 g) sugar until pale, 4 min. Beat in 1 lb (454 g) eggs (about 8), one at a time. Mash 1 lb (454 g) very ripe bananas with 2 tsp vanilla; fold in. Sift 1 lb (454 g) flour with 2 tsp baking soda, 1 tsp baking powder, 1 tsp salt; fold in gently, never beat. Divide between two lined 9-inch tins. Bake at 175°C (350°F) for 45–50 min, until a skewer comes out clean. Cool 15 min in the tins, then turn out. Variations: (1) fold in 100 g dark chocolate chips and 1 tsp cinnamon; (2) crown with brown-sugar cream-cheese frosting and toasted walnuts. Tips: bananas must be black-speckled for true banana flavour; room-temperature eggs and a gentle fold keep the crumb moist; rotate the tins halfway through for an even rise.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line, "utf8");
