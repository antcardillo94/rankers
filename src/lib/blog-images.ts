import type { ImageMetadata } from 'astro';

const files = import.meta.glob<{ default: ImageMetadata }>('/src/assets/blog/**/*.{jpg,jpeg,png,webp,avif,gif,JPG,JPEG,PNG,WEBP}', { eager: true });

/** Finds an image chosen in the CMS. A deleted file gives undefined, so the page is built without it. */
export function blogImage(path?: string): ImageMetadata | undefined {
  if (!path) return undefined;
  const image = files[decodeURI(path).replace(/^(\.\.\/)+/, '/src/')]?.default;
  if (!image) console.warn(`[blog] Image not found, so it was left out: ${path}`);
  return image;
}
