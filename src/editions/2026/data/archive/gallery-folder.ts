import type { GalleryPhoto } from "./types";

type Glob = Record<string, { default: ImageMetadata }>;

/**
 * Look up photos in a year's folder by name (without the extension), e.g.
 *   const photo = photoPicker(import.meta.glob(".../2025/gallery/*.webp", { eager: true }));
 *   photo("mic-check", "A sound engineer fitting a microphone", "portrait")
 * Throws at build time if a file is missing.
 */
export function photoPicker(photos: Glob) {
  return (name: string, alt: string, orientation: GalleryPhoto["orientation"]): GalleryPhoto => {
    const path = Object.keys(photos).find((p) => p.replace(/^.*\//, "").replace(/\.\w+$/, "") === name);
    if (!path) throw new Error(`Gallery photo not found: ${name}`);
    return { image: photos[path].default, alt, orientation };
  };
}

/** Same lookup for speaker photos: returns just the image. */
export function imagePicker(images: Glob) {
  return (name: string): ImageMetadata => {
    const path = Object.keys(images).find((p) => p.replace(/^.*\//, "").replace(/\.\w+$/, "") === name);
    if (!path) throw new Error(`Image not found: ${name}`);
    return images[path].default;
  };
}

/**
 * Turn every photo in a year's gallery folder into two marquee rows,
 * alternating between them in filename order (prefix names with 01-, 02-, …
 * to control the order). Orientation comes from each photo's dimensions.
 */
export function rowsFromFolder(photos: Glob, year: number): GalleryPhoto[][] {
  const rows: GalleryPhoto[][] = [[], []];
  Object.keys(photos)
    .sort()
    .forEach((path, i) => {
      const image = photos[path].default;
      rows[i % 2].push({
        image,
        alt: `Photo from State of the Open Home ${year}`,
        orientation: image.width >= image.height ? "landscape" : "portrait",
      });
    });
  return rows;
}
