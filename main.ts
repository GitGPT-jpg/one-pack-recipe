import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY = `One pack, seriously upgraded.

BROTH: 500 ml water, the pack's seasoning, 1 tbsp soy sauce, 1 tsp sesame oil, 1 tsp chilli crisp, juice of half a lime.
PROTEIN: 1 egg, 80 g sliced chicken thigh.
VEG: a handful of spinach, 4 sliced mushrooms, 2 spring onions.
TOPPINGS: sesame seeds, crushed peanuts.

1. Boil the water; whisk in seasoning, soy, sesame oil and chilli crisp. Simmer 1 min on medium.
2. Add chicken and mushrooms; cook 3 min on medium-high.
3. Add noodles; cook 2 min, stirring once. Spinach in for the last 30 seconds.
4. Crack in the egg, lid on, low heat 2 min for a jammy yolk.
5. Pour into a warm bowl, squeeze over the lime, scatter spring onions, sesame and crushed peanuts.

VARIATIONS: swap chicken for 100 g firm tofu plus 1 tsp miso; or go tom yum with extra lime and bruised lemongrass.
TIPS: bloom the broth before the noodles go in; hold back 2 tbsp of water before serving so the bowl stays rich, not soupy; eat within 5 minutes — noodles wait for no one.`;

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${join(outDir, "entry.txt")}`);
