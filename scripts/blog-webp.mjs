#!/usr/bin/env node
// prebuild: responsive WebP copies of every blog featured photo (public/blog/*.jpg|png)
// into public/blog/_webp/ (git-ignored, regenerated each build; existing files skipped).
// 12/12/2026 PSI: the AZ plan-ending post scored 96 mobile with a 155 KB 1200w JPEG as LCP.
import { readdirSync, mkdirSync, existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import sharp from 'sharp';
import { blogWebpVariants } from '../src/lib/blog-webp.mjs';

const dir = join(process.cwd(), 'public', 'blog');
mkdirSync(join(dir, '_webp'), { recursive: true });
let made = 0, kept = 0;
for (const name of readdirSync(dir)) {
  if (!/\.(jpe?g|png)$/i.test(name) || / \d+\./.test(name)) continue; // skip iCloud "x 2.jpg" copies
  if (!statSync(join(dir, name)).isFile()) continue;
  for (const v of blogWebpVariants(`/blog/${name}`)) {
    if (existsSync(v.file)) { kept++; continue; }
    await sharp(join(dir, name)).resize({ width: v.width, withoutEnlargement: true }).webp({ quality: 72 }).toFile(v.file);
    made++;
  }
}
console.log(`blog-webp: ${made} written, ${kept} already present`);
