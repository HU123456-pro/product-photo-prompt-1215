// One reusable studio-photo prompt formula, plus a filled example.
import { mkdirSync, writeFileSync } from "node:fs";

const entry = "FORMULA: Studio photo of [PRODUCT], [ANGLE: 45°/front/top], on [BACKGROUND colour/material], [LIGHTING: softbox left + fill right], [LENS: 85mm, f/8], [STYLE: clean e-commerce], sharp label, true colours, soft shadow, no hands/props/text. EXAMPLE: Studio photo of a matte black travel mug, 45° angle, on warm-grey seamless paper, softbox left + fill right, 85mm at f/8, clean e-commerce style, sharp logo, true colours, soft shadow, no hands, props or text.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry + "\n", "utf8");
console.log(entry);
