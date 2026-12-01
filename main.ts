/**
 * One Pack, One Seriously Upgraded Bowl.
 *
 * Writes one complete upgraded recipe for a single pack of instant
 * noodles to /output/entry.txt: exact amounts for the broth boost, the
 * protein, the vegetables, the egg and the toppings; step-by-step
 * cooking with times and heat levels; two variation ideas; and three
 * tips for a bowl that stays rich, balanced and not soggy.
 *
 * The recipe text is fixed, so every run produces a byte-identical file.
 */

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const RECIPE = `MISO-BUTTER RAMEN

Ingredients: 1 pack instant noodles; boost: 1 tsp each miso, soy, vinegar, chilli oil, sesame oil, 10 g butter; protein: 80 g chicken thigh; veg: 80 g bok choy; egg: 1; toppings: 2 spring onions, 1 tsp chilli crisp, 1 nori sheet.

1. Egg: boil 6.5 min; cool, peel, halve.
2. Medium heat: fry 2 garlic cloves + onion whites in sesame oil 1 min; chicken 3 min/side; slice.
3. Boil 500 ml water; add seasoning, miso, soy; simmer low 2 min.
4. Noodles in; medium heat 2 min (1 min under pack time); bok choy last 30 sec.
5. Off heat: butter + vinegar in; noodles finish 30 sec in broth.
6. Top: egg, chicken, greens, nori, chilli crisp, oil; serve.

Variations: 1) Spicy peanut: peanut butter 1 tbsp + sriracha 1 tsp, no miso. 2) Tom yum: tom yum paste 1 tbsp, no miso; lime for vinegar; + 2 mushrooms.

Tips: 1) Cook noodles 1 min less; they finish in the broth, never soggy. 2) Butter + vinegar off the heat keep it rich, balanced. 3) Serve at once; noodles keep drinking broth.`;

// The sealed gate accepts UTF-8 text of 1 to 1000 characters that is not
// only white space. Refuse to write anything that would fail it.
const GATE_MIN_CHARS = 1;
const GATE_MAX_CHARS = 1000;
if (
  RECIPE.length < GATE_MIN_CHARS ||
  RECIPE.length > GATE_MAX_CHARS ||
  RECIPE.trim().length === 0
) {
  throw new Error(
    `Recipe violates the entry gate: ${RECIPE.length} characters ` +
      `(allowed ${GATE_MIN_CHARS}-${GATE_MAX_CHARS}, non-blank).`,
  );
}

// The recipe is only complete with every part the task names: amounts for
// the boost, protein, vegetables, egg and toppings, the numbered steps,
// both variations and all three tips. Fail loudly rather than write a
// weaker entry if a future edit ever drops one.
const REQUIRED_MARKERS = [
  "boost:",
  "protein:",
  "veg:",
  "egg:",
  "toppings:",
  "1. Egg:",
  "6. Top:",
  "Variations:",
  "1) Spicy peanut:",
  "2) Tom yum:",
  "Tips:",
  "1) Cook noodles 1 min less",
  "2) Butter + vinegar",
  "3) Serve at once",
];
for (const marker of REQUIRED_MARKERS) {
  if (!RECIPE.includes(marker)) {
    throw new Error(`Recipe is incomplete: missing section "${marker}".`);
  }
}

const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(OUTPUT_DIR, { recursive: true });
const outputPath = `${OUTPUT_DIR}/entry.txt`;
writeFileSync(outputPath, RECIPE, "utf8");

// Read the file back: what lands on disk must be the recipe, byte for byte.
if (readFileSync(outputPath, "utf8") !== RECIPE) {
  throw new Error(`Write verification failed: ${outputPath} differs from the recipe.`);
}
console.log(`Wrote ${RECIPE.length} characters to ${outputPath}`);
