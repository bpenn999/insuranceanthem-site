// Shared naming for the responsive WebP copies of blog featured photos.
// scripts/blog-webp.mjs (prebuild) writes them; BlogLayout.astro links them.
// Names carry a content hash of the source file, because public/_headers caches
// images for 7 days and the daily writer can overwrite a photo under the same name.
import { createHash } from 'node:crypto';
import { existsSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

export const BLOG_WEBP_WIDTHS = [480, 800, 1200];
export const BLOG_WEBP_DIR = '/blog/_webp';

/** '/blog/x-photo.jpg' -> [{ url, file, width }] or [] when the source isn't a local raster. */
export function blogWebpVariants(image, root = process.cwd()) {
  if (typeof image !== 'string' || !/^\/blog\/[^/]+\.(jpe?g|png)$/i.test(image)) return [];
  const src = join(root, 'public', image);
  if (!existsSync(src)) return [];
  const hash = createHash('sha1').update(readFileSync(src)).digest('hex').slice(0, 8);
  const base = image.replace(/^\/blog\//, '').replace(/\.(jpe?g|png)$/i, '');
  return BLOG_WEBP_WIDTHS.map((width) => {
    const url = `${BLOG_WEBP_DIR}/${base}-${hash}-${width}.webp`;
    return { url, width, file: join(root, 'public', url) };
  });
}
