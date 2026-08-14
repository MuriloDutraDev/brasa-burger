import sharp from "sharp";
import process from "node:process";

const [input, output] = process.argv.slice(2);

if (!input || !output) {
  throw new Error("Use: node scripts/removeChromaKey.mjs <input> <output>");
}

const { data, info } = await sharp(input).ensureAlpha().raw().toBuffer({ resolveWithObject: true });

for (let index = 0; index < data.length; index += 4) {
  const red = data[index];
  const green = data[index + 1];
  const blue = data[index + 2];
  const distance = Math.hypot(red, 255 - green, blue);
  const alpha = Math.max(0, Math.min(255, ((distance - 28) / 115) * 255));

  data[index + 3] = Math.min(data[index + 3], alpha);

  if (alpha < 245 && green > red && green > blue) {
    data[index + 1] = Math.min(green, Math.max(red, blue) * 1.08);
  }
}

await sharp(data, { raw: info }).webp({ quality: 90, alphaQuality: 95 }).toFile(output);
