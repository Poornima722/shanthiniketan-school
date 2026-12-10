import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const IMAGES_DIR = path.join(ROOT, "src", "assets", "images");
const OUTPUT_PATH = path.join(ROOT, "public", "og-image.jpg");

const WIDTH = 1200;
const HEIGHT = 630;
const EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".webp"]);

function walkFiles(dir) {
  if (!fs.existsSync(dir)) return [];
  const results = [];
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const fullPath = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      results.push(...walkFiles(fullPath));
    } else if (entry.isFile()) {
      results.push(fullPath);
    }
  }
  return results.sort((a, b) => a.localeCompare(b));
}

function findImageByStem(dir, stem) {
  const target = stem.toLowerCase();
  for (const filePath of walkFiles(dir)) {
    const ext = path.extname(filePath).toLowerCase();
    const base = path.basename(filePath, ext).toLowerCase();
    if (EXTENSIONS.has(ext) && base === target) {
      return filePath;
    }
  }
  return null;
}

function escapeXml(value) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

async function main() {
  const campusPath =
    findImageByStem(IMAGES_DIR, "campus") ??
    findImageByStem(IMAGES_DIR, "drone-view");

  if (!campusPath) {
    throw new Error("Could not find campus or drone-view image in src/assets/images");
  }

  const logoPath = findImageByStem(path.join(IMAGES_DIR, "logo"), "logo");
  if (!logoPath) {
    throw new Error("Could not find logo image in src/assets/images/logo");
  }

  const schoolName = "Shanthiniketan Public School";
  const tagline = "Learning Today, Leading Tomorrow!";

  const logoSize = 96;
  const boxPadding = 12;
  const boxSize = logoSize + boxPadding * 2;
  const boxX = 56;
  const boxY = 48;

  const logoBuffer = await sharp(logoPath)
    .resize(logoSize, logoSize, {
      fit: "contain",
      background: { r: 255, g: 255, b: 255, alpha: 0 },
    })
    .png()
    .toBuffer();

  const overlaySvg = `
    <svg width="${WIDTH}" height="${HEIGHT}" viewBox="0 0 ${WIDTH} ${HEIGHT}" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="leftShade" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stop-color="#0E3814" stop-opacity="0.88" />
          <stop offset="55%" stop-color="#14471A" stop-opacity="0.56" />
          <stop offset="100%" stop-color="#14471A" stop-opacity="0.18" />
        </linearGradient>
        <linearGradient id="bottomShade" x1="0" y1="1" x2="0" y2="0">
          <stop offset="0%" stop-color="#0B2E10" stop-opacity="0.9" />
          <stop offset="48%" stop-color="#14471A" stop-opacity="0.45" />
          <stop offset="100%" stop-color="#14471A" stop-opacity="0" />
        </linearGradient>
      </defs>

      <rect x="0" y="0" width="${WIDTH}" height="${HEIGHT}" fill="url(#leftShade)" />
      <rect x="0" y="0" width="${WIDTH}" height="${HEIGHT}" fill="url(#bottomShade)" />

      <rect
        x="${boxX}"
        y="${boxY}"
        width="${boxSize}"
        height="${boxSize}"
        rx="20"
        fill="#FFFFFF"
      />

      <rect x="56" y="424" width="76" height="5" rx="2.5" fill="#F59E0B" />

      <text
        x="56"
        y="492"
        font-family="Poppins, Arial, sans-serif"
        font-size="52"
        font-weight="700"
        fill="#FFFFFF"
      >${escapeXml(schoolName)}</text>

      <text
        x="56"
        y="544"
        font-family="Poppins, Arial, sans-serif"
        font-size="28"
        font-weight="500"
        fill="#FFFFFF"
        fill-opacity="0.95"
      >${escapeXml(tagline)}</text>
    </svg>
  `;

  fs.mkdirSync(path.dirname(OUTPUT_PATH), { recursive: true });

  await sharp(campusPath)
    .resize(WIDTH, HEIGHT, { fit: "cover", position: "center" })
    .composite([
      { input: Buffer.from(overlaySvg), top: 0, left: 0 },
      { input: logoBuffer, top: boxY + boxPadding, left: boxX + boxPadding },
    ])
    .jpeg({ quality: 85, mozjpeg: true })
    .toFile(OUTPUT_PATH);

  const stats = fs.statSync(OUTPUT_PATH);
  const meta = await sharp(OUTPUT_PATH).metadata();
  console.log(
    `Created ${OUTPUT_PATH} (${meta.width}x${meta.height}, ${(stats.size / 1024).toFixed(1)} KB)`
  );
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
