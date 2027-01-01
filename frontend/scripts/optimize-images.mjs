import { stat } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const images = [
  ["code_snippet", 1000],
  ["my_profile", 800],
  ["emusa_project", 1200],
  ["bobcat_project", 1200],
  ["nbe_project", 1200],
  ["prism_project", 1200],
  ["pgp_project", 1200],
  ["pepsico_project", 1200],
  ["personal_portfolio", 1200],
];

for (const [name, width] of images) {
  const source = fileURLToPath(new URL(`../src/assets/images/${name}.png`, import.meta.url));
  const target = fileURLToPath(new URL(`../src/assets/images/${name}.webp`, import.meta.url));
  const original = await stat(source);
  const result = await sharp(source)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality: 85, effort: 4 })
    .toFile(target);

  if (result.size >= original.size) {
    throw new Error(`${name}: optimized image must be smaller than its source`);
  }
  console.log(`${name}: ${original.size} -> ${result.size} bytes (${result.width}x${result.height})`);
}
