import type { ImageMetadata } from "astro";

const imageModules = import.meta.glob<{ default: ImageMetadata }>(
  "../assets/images/**/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}",
  { eager: true }
);

function parseImagePath(modulePath: string): {
  folder: string;
  stem: string;
} | null {
  const cleanPath = modulePath.replace(/\\/g, "/");
  const marker = "/assets/images/";
  const markerIdx = cleanPath.indexOf(marker);
  if (markerIdx === -1) return null;

  const relativePath = cleanPath.slice(markerIdx + marker.length);
  const segments = relativePath.split("/");
  if (segments.length < 2) return null;

  const fileName = segments[segments.length - 1];
  const folder = segments.slice(0, -1).join("/").toLowerCase();
  const dotIdx = fileName.lastIndexOf(".");
  const stem = (dotIdx === -1 ? fileName : fileName.slice(0, dotIdx)).toLowerCase();

  return { folder, stem };
}

/**
 * Find an image inside src/assets/images/<folder>/ by filename stem (without extension).
 */
export function findImage(
  folder: string,
  stem: string
): ImageMetadata | undefined {
  const normalizedFolder = folder.replace(/^\/+|\/+$/g, "").toLowerCase();
  const normalizedStem = stem.toLowerCase();

  for (const [modulePath, mod] of Object.entries(imageModules)) {
    const parsed = parseImagePath(modulePath);
    if (!parsed) continue;
    if (parsed.folder === normalizedFolder && parsed.stem === normalizedStem) {
      return mod.default;
    }
  }

  return undefined;
}

/**
 * Find an image across all of src/assets/images/** by filename stem (without extension).
 * Returns the first match if the same filename exists in multiple folders.
 */
export function findImageByName(stem: string): ImageMetadata | undefined {
  const normalizedStem = stem.toLowerCase();
  const entries = Object.entries(imageModules).sort(([a], [b]) =>
    a.localeCompare(b)
  );

  for (const [modulePath, mod] of entries) {
    const parsed = parseImagePath(modulePath);
    if (!parsed) continue;
    if (parsed.stem === normalizedStem) {
      return mod.default;
    }
  }

  return undefined;
}
