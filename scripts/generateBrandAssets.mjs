import { writeFile } from "node:fs/promises";
import { Buffer } from "node:buffer";
import pngToIco from "png-to-ico";
import sharp from "sharp";

const overlay = Buffer.from(`
  <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="shade" x1="0" x2="1">
        <stop offset="0" stop-color="#090909" stop-opacity=".98"/>
        <stop offset=".58" stop-color="#090909" stop-opacity=".72"/>
        <stop offset="1" stop-color="#090909" stop-opacity=".16"/>
      </linearGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#shade)"/>
    <circle cx="82" cy="82" r="7" fill="#f46a1f"/>
    <text x="70" y="178" fill="#f5f5f5" font-family="Arial Narrow, sans-serif" font-size="90" font-weight="900" letter-spacing="2">BRASA</text>
    <text x="70" y="258" fill="#f46a1f" font-family="Arial Narrow, sans-serif" font-size="90" font-weight="900" letter-spacing="2">BURGER</text>
    <text x="74" y="328" fill="#b8b8b8" font-family="Arial, sans-serif" font-size="25" font-weight="600" letter-spacing="4">SMASH ARTESANAL • CANOAS</text>
    <rect x="70" y="372" width="160" height="4" rx="2" fill="#f46a1f"/>
    <text x="70" y="450" fill="#f5f5f5" font-family="Arial, sans-serif" font-size="34" font-weight="700">Fogo. Técnica. Sabor.</text>
  </svg>`);

await sharp("src/assets/images/menu/fogo-duplo.webp")
  .resize(1200, 630, { fit: "cover", position: "right" })
  .composite([{ input: overlay }])
  .webp({ quality: 88 })
  .toFile("public/images/og/brasa-burger-og.webp");

await sharp("public/favicon.svg").resize(180, 180).png().toFile("public/apple-touch-icon.png");
await sharp("public/favicon.svg").resize(32, 32).png().toFile("public/icons/favicon-32.png");
await writeFile("public/favicon.ico", await pngToIco("public/icons/favicon-32.png"));
