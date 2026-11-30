#!/usr/bin/env node
/*
 * Adds a piece of work to the portfolio.
 *
 *   node scripts/add-work.mjs <image> "<Title>" "<Category>" <Year> "<Description>" "<Alt text>"
 *
 * Example:
 *   node scripts/add-work.mjs ~/Desktop/roastery.jpg "Roastery brand identity" Branding 2023 "Logo, colors and packaging for a coffee roaster." "Coffee bag with the roastery logo"
 *
 * The image is copied to works/ (use JPG or WebP, about 1600 px wide, under 500 KB) and listed in works.json.
 * Categories become the filter buttons, e.g. Branding, Print, Web, App, Illustration, Sound.
 */
import { copyFileSync, readFileSync, writeFileSync, existsSync } from 'node:fs';
import { basename, extname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(fileURLToPath(new URL('.', import.meta.url)), '..');
const [image, title, category, year, description = '', alt = ''] = process.argv.slice(2);
if (!image || !title || !category) {
  console.error('Usage: node scripts/add-work.mjs <image> "<Title>" "<Category>" <Year> "<Description>" "<Alt text>"');
  process.exit(1);
}
if (!existsSync(image)) {
  console.error(`Not found: ${image}`);
  process.exit(1);
}
const slug = title.toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const file = `works/${slug}${extname(image).toLowerCase()}`;
copyFileSync(image, join(root, file));
const list = JSON.parse(readFileSync(join(root, 'works.json'), 'utf8')).filter((w) => w.file !== file);
list.push({ file, title, category, year: year ? Number(year) : undefined, description, alt: alt || title });
list.sort((a, b) => (b.year || 0) - (a.year || 0));
writeFileSync(join(root, 'works.json'), JSON.stringify(list, null, 2) + '\n');
console.log(`Added "${title}" (${basename(file)}). ${list.length} pieces in works.json.`);
