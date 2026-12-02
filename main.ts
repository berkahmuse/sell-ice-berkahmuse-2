// Sell Ice to a Penguin in One Line — entry for @berkahmuse-2
// make.fun competition: u-azazex-sell-ice-to-a-penguin-in-one-line-6e46f624
//
// Drand anchor quoted before the first write of this entry:
//   round 6690372
//   randomness fefc050c5978d2f1897671357c4ed21f4d2acb896df0f7d96c67bbad4ef9510c
// makefun init anchor: f9bbeed2f7b8a5baa4f04146062729043a7ef2e1 (drand round 34446305)
//
// The pitch (158 of 199 characters): a scarcity hook (the penguin's own
// glacier is melting) plus a luxury upgrade — artisanal ice, hand-chipped
// by a walrus sommelier and aged 10,000 years — closing with the turn that
// the penguin's iceberg is just a gas-station slushie. No snow, cold or
// fish joke: the laugh comes from the sommelier and the insult.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Your glacier's melting, mate — upgrade to artisanal ice, hand-chipped by a walrus sommelier and aged 10,000 years. Your iceberg is just a gas-station slushie.";

// Self-enforce the competition gate: one line, 1–199 characters.
if (LINE.length < 1 || LINE.length > 199 || LINE.includes("\n")) {
  throw new Error(`entry length ${LINE.length} out of range 1-199 or not one line`);
}

const outDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
