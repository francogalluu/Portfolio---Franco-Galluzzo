/**
 * Bakes light WebP copies of the project images for phones/tablets (< 1024px).
 * Desktop keeps loading the original files; portfolio.jsx swaps to these via projectWebSrc():
 *   assets/<dir>/<name>.<ext>  ->  assets/<dir>/web/<name>.webp
 * Alpha is kept (phone mockups and Sportaz cut-outs are transparent PNGs).
 *
 *   npm run bake-projects
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(__dirname, "..");

/* [source, max width] — keep in sync with PROJECTS / PROJECT_STORY in portfolio.jsx */
const JOBS = [
  // card artwork (home list)
  ["assets/simul-hero.png", 1200],
  ["assets/Frame 14.png", 1200],
  ["assets/sportaz-hero.png", 1200],
  // detail banners (very wide, cropped on phones: keep more pixels)
  ["assets/simul-detail-hero.png", 1800],
  ["assets/Fovere_Screenshots/Frame 11 (1).png", 1800],
  ["assets/Sportaz/Frame 17.png", 1800],
  // story images
  ["assets/Simul_Screenshots/Device-1.png", 1000],
  ["assets/Simul_Screenshots/Device-2.png", 1000],
  ["assets/Simul_Screenshots/Device-3.png", 1000],
  ["assets/Simul_Screenshots/Device-4.png", 1000],
  ["assets/Simul_Screenshots/Device-5.png", 1000],
  ["assets/Fovere_Screenshots/Device.png", 1000],
  ["assets/Fovere_Screenshots/Device-1.png", 1000],
  ["assets/Fovere_Screenshots/Device-2.png", 1000],
  ["assets/Fovere_Screenshots/Device-3.png", 1000],
  ["assets/Sportaz/edited-image-1780941151368.png", 1000],
  ["assets/Sportaz/image (1).png", 1000],
  ["assets/Sportaz/edited-image-1780940884682.png", 1000],
];

export function webPathFor(src) {
  const dir = path.posix.dirname(src);
  const base = path.posix.basename(src).replace(/\.[^.]+$/, "");
  return `${dir}/web/${base}.webp`;
}

let total = 0;
let saved = 0;
for (const [src, maxW] of JOBS) {
  const inFile = path.join(ROOT, src);
  if (!fs.existsSync(inFile)) {
    console.warn("missing", src);
    continue;
  }
  const outRel = webPathFor(src);
  const outFile = path.join(ROOT, outRel);
  fs.mkdirSync(path.dirname(outFile), { recursive: true });
  await sharp(inFile)
    .resize({ width: maxW, withoutEnlargement: true })
    .webp({ quality: 82, alphaQuality: 90, effort: 5 })
    .toFile(outFile);
  const a = fs.statSync(inFile).size;
  const b = fs.statSync(outFile).size;
  total += a;
  saved += a - b;
  console.log(`${src} -> ${outRel}  ${(a / 1024).toFixed(0)}KB -> ${(b / 1024).toFixed(0)}KB`);
}
console.log(`total ${(total / 1048576).toFixed(1)}MB, saved ${(saved / 1048576).toFixed(1)}MB`);
