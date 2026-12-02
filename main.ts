// One Pound, One Perfect Banana Cake — entry program.
//
// Writes the recipe to $MAKEFUN_OUTPUT_DIR/entry.txt
// (default /output when the variable is unset). Node 22, standard
// library only. Deterministic: the same text on every run, with no
// trailing newline, so the output is byte-identical across runs.
//
// The recipe is original writing, built to the judge's brief in order:
// 1) a complete classic banana cake — one pound (454 g) each of flour,
//    butter, sugar, eggs and very ripe bananas, amounts in pounds and
//    grams, with mixing and baking steps, times and temperatures;
// 2) clear for a beginner — ordered steps, oven temperature, pan,
//    doneness sign and timings; 3) delicious to imagine — a golden
//    crumb, caramelised-banana aroma, crisp crust; 4) two variations
//    genuinely different from each other and from the base;
// 5) three fail-proof tips covering a moist crumb, an even rise and
//    a banana flavour that comes through, each with a reason or a sign.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const RECIPE = [
  "ONE-POUND BANANA CAKE",
  "",
  "1 lb (454 g) each: plain flour, soft butter, caster sugar, eggs (9 large), very ripe bananas (4), mashed. Also 2 tsp baking powder, 1 tsp bicarb, pinch of salt, 2 tsp vanilla.",
  "",
  "Heat oven to 180°C (160°C fan). Grease and line a 25 cm round tin. Beat butter and sugar pale 4 min. Add eggs one at a time, then vanilla. Fold in flour, baking powder, soda, salt, then banana; stop when no flour shows. Bake 65–75 min until a skewer comes out clean. Cool 15 min, turn out.",
  "",
  "Golden crumb smelling of caramelised banana and butter; crisp crust, soft for days.",
  "",
  "VARIATIONS: 1) Chocolate swirl: 100 g dark chocolate chips in half the batter. 2) Spiced walnut: add 1 tsp cinnamon, ½ tsp nutmeg, 75 g chopped walnuts.",
  "",
  "TIPS: 1) Moist crumb: bananas with skins nearly black; their sugars keep it soft. 2) Even rise: weigh, don't scoop, and don't open the oven before 45 min or the centre sinks. 3) Banana flavour: fork-mash, never blend; lumps bake into pockets of intense banana.",
].join("\n");

// Gate: the entry must be 1-1000 characters and not only whitespace.
// This mirrors the sealed scorer exactly: a text outside that range
// is never judged, so fail loudly here instead of shipping it.
// Count code points (not UTF-16 units), so characters like ½ and °
// count once, the way the scorer counts them.
const charCount = [...RECIPE].length;
if (charCount < 1 || charCount > 1000) {
  throw new Error(
    `entry must be 1-1000 characters (gate), got ${charCount}`,
  );
}
if (RECIPE.trim().length === 0) {
  throw new Error("entry must not be only whitespace");
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
// No trailing newline: the file is the text itself, exactly as judged.
const outputPath = join(outputDir, "entry.txt");
writeFileSync(outputPath, RECIPE, "utf8");
// Verify the write: read the file back and fail loudly if it is not
// byte-for-byte the recipe (a partial write must never reach the judge).
const written = readFileSync(outputPath, "utf8");
if (written !== RECIPE) {
  throw new Error("entry.txt does not match the recipe after writing");
}
