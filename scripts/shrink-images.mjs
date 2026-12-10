import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = path.resolve(import.meta.dirname, "..");
const IMAGES_DIR = path.join(ROOT, "src", "assets", "images");
const PUBLIC_DIR = path.join(ROOT, "public");

const ONE_MB = 1024 * 1024;
const MAX_PHOTO_BYTES = 450 * 1024;
const MAX_LOGO_BYTES = 100 * 1024;
const MAX_FAVICON_BYTES = 40 * 1024;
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

function fmtKB(bytes) {
  return `${(bytes / 1024).toFixed(2)} KB`;
}

async function encodePngUnderLimit(pipeline, maxBytes) {
  let buf = await pipeline.clone().png({ compressionLevel: 9 }).toBuffer();
  if (buf.length <= maxBytes) return buf;

  for (const quality of [95, 90, 85, 80, 70, 60]) {
    buf = await pipeline
      .clone()
      .png({ compressionLevel: 9, palette: true, quality })
      .toBuffer();
    if (buf.length <= maxBytes) return buf;
  }
  return buf;
}

async function encodeJpegUnderLimit(pipeline, maxBytes) {
  for (const quality of [80, 75, 70, 65, 60, 55, 50]) {
    const buf = await pipeline
      .clone()
      .jpeg({ quality, progressive: true, mozjpeg: true })
      .toBuffer();
    if (buf.length <= maxBytes) return { buf, quality };
  }
  const buf = await pipeline
    .clone()
    .jpeg({ quality: 45, progressive: true, mozjpeg: true })
    .toBuffer();
  return { buf, quality: 45 };
}

async function main() {
  const report = [];

  // 1. Delete duplicate drone-view in gallery/ while keeping campus/drone-view
  const campusDrone = walkFiles(path.join(IMAGES_DIR, "campus")).find(
    (p) => path.basename(p, path.extname(p)).toLowerCase() === "drone-view"
  );
  const galleryDrone = walkFiles(path.join(IMAGES_DIR, "gallery")).find(
    (p) => path.basename(p, path.extname(p)).toLowerCase() === "drone-view"
  );
  if (campusDrone && galleryDrone) {
    const before = fs.statSync(galleryDrone).size;
    fs.unlinkSync(galleryDrone);
    report.push(
      `DELETED DUPLICATE: ${path.relative(ROOT, galleryDrone)} (${fmtKB(before)} -> removed; kept ${path.relative(ROOT, campusDrone)})`
    );
  }

  // 2. Resize logo.png to 600px wide PNG under 100 KB
  const logoPath = path.join(IMAGES_DIR, "logo", "logo.png");
  if (fs.existsSync(logoPath)) {
    const logoBefore = fs.statSync(logoPath).size;
    const logoInput = fs.readFileSync(logoPath);
    const logoPipeline = sharp(logoInput).resize(600, null, {
      withoutEnlargement: true,
    });
    const logoOut = await encodePngUnderLimit(logoPipeline, MAX_LOGO_BYTES);
    fs.writeFileSync(logoPath, logoOut);
    const meta = await sharp(logoOut).metadata();
    report.push(
      `LOGO: ${path.relative(ROOT, logoPath)} (${fmtKB(logoBefore)} -> ${fmtKB(logoOut.length)}, ${meta.width}x${meta.height})`
    );
  }

  // 3. Generate public/favicon.png (256x256 PNG < 40 KB) and public/apple-touch-icon.png (180x180 PNG)
  if (fs.existsSync(logoPath)) {
    const logoBytes = fs.readFileSync(logoPath);

    const faviconPath = path.join(PUBLIC_DIR, "favicon.png");
    const faviconBefore = fs.existsSync(faviconPath)
      ? fs.statSync(faviconPath).size
      : 0;
    const faviconPipeline = sharp(logoBytes).resize(256, 256, {
      fit: "contain",
      background: { r: 0, g: 0, b: 0, alpha: 0 },
    });
    const faviconOut = await encodePngUnderLimit(
      faviconPipeline,
      MAX_FAVICON_BYTES
    );
    fs.writeFileSync(faviconPath, faviconOut);
    report.push(
      `FAVICON: ${path.relative(ROOT, faviconPath)} (${fmtKB(faviconBefore)} -> ${fmtKB(faviconOut.length)}, 256x256)`
    );

    const appleIconPath = path.join(PUBLIC_DIR, "apple-touch-icon.png");
    const appleBefore = fs.existsSync(appleIconPath)
      ? fs.statSync(appleIconPath).size
      : 0;
    const appleOut = await sharp(logoBytes)
      .resize(180, 180, {
        fit: "contain",
        background: { r: 255, g: 255, b: 255, alpha: 1 },
      })
      .png({ compressionLevel: 9 })
      .toBuffer();
    fs.writeFileSync(appleIconPath, appleOut);
    report.push(
      `APPLE TOUCH ICON: ${path.relative(ROOT, appleIconPath)} (${appleBefore ? fmtKB(appleBefore) : "new"} -> ${fmtKB(appleOut.length)}, 180x180)`
    );
  }

  // 4. Shrink every photo > 1 MB in src/assets/images to max 2000px longest side, JPEG <= 450 KB, delete old PNG
  const allAssets = walkFiles(IMAGES_DIR);
  for (const filePath of allAssets) {
    const ext = path.extname(filePath).toLowerCase();
    if (!EXTENSIONS.has(ext)) continue;
    if (path.resolve(filePath) === path.resolve(logoPath)) continue;

    const beforeBytes = fs.statSync(filePath).size;
    if (beforeBytes <= ONE_MB) continue;

    const inputBuf = fs.readFileSync(filePath);
    const resized = sharp(inputBuf).resize(2000, 2000, {
      fit: "inside",
      withoutEnlargement: true,
    });

    const { buf, quality } = await encodeJpegUnderLimit(
      resized,
      MAX_PHOTO_BYTES
    );
    const stem = path.basename(filePath, ext);
    const outPath = path.join(path.dirname(filePath), `${stem}.jpg`);
    fs.writeFileSync(outPath, buf);
    if (path.resolve(outPath) !== path.resolve(filePath)) {
      fs.unlinkSync(filePath);
    }

    const meta = await sharp(buf).metadata();
    report.push(
      `PHOTO: ${path.relative(ROOT, filePath)} -> ${path.relative(ROOT, outPath)} (${fmtKB(beforeBytes)} -> ${fmtKB(buf.length)}, ${meta.width}x${meta.height}, q=${quality})`
    );
  }

  console.log("=== SHRINK REPORT ===");
  for (const line of report) {
    console.log(line);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
