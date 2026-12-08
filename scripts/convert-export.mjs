#!/usr/bin/env node
/**
 * Wandelt den Datenbank-Export (JSON_Stand_*) in die statischen Daten der Webseite um.
 *
 * Aufruf: node scripts/convert-export.mjs <pfad-zum-export>
 *   z. B. node scripts/convert-export.mjs ../JSON_Stand_2026-06-20
 *
 * Erzeugt:
 *   public/data/blog.json         – öffentliche Blogeinträge (Form wie früher GET /api/v1/blog/list)
 *   public/data/instruments.json  – Instrumente (Form wie früher GET /api/v1/instrument/list)
 *   public/upload/images/*        – nur die tatsächlich referenzierten Bilder
 *
 * Personenbezogene Tabellen (user, token, voting, demand, news) werden bewusst nicht übernommen.
 */
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, existsSync, rmSync, chmodSync } from 'node:fs';
import { join, resolve, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const exportDir = process.argv[2];
if (!exportDir) {
  console.error('Aufruf: node scripts/convert-export.mjs <pfad-zum-export>');
  process.exit(1);
}

const projectRoot = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const publicDir = join(projectRoot, 'public');
const imageTargetDir = join(publicDir, 'upload', 'images');

const read = (name) => JSON.parse(readFileSync(join(exportDir, name), 'utf8'));

// "2020-02-20 00:00:00" -> "2020-02-20T00:00:00" (Safari kann das Format mit Leerzeichen nicht parsen)
const toIso = (value) => (value ? value.replace(' ', 'T') : null);

// absteigend nach Datum, bei gleichem Datum nach id (entspricht ORDER BY date DESC)
const byDateDesc = (field) => (a, b) => (b[field] ?? '').localeCompare(a[field] ?? '') || a.id - b.id;

const attachments = new Map(read('attachment.json').map((a) => [a.id, a.location]));
const usedImages = new Set();

const imageUrl = (attachmentId) => {
  const location = attachments.get(attachmentId);
  if (!location) return null;
  if (!existsSync(join(exportDir, location))) {
    console.warn(`Bild fehlt im Export: ${location}`);
    return null;
  }
  usedImages.add(location);
  return location; // z. B. "/upload/images/0vK2JN9V.jpg"
};

// --- Blog -----------------------------------------------------------------
const blogImageLinks = read('blog_blog_images.json');
const blog = read('blog.json')
  .filter((entry) => entry.is_public)
  .sort(byDateDesc('blog_date'))
  .map((entry) => ({
    id: entry.id,
    blogDate: toIso(entry.blog_date),
    blogTitle: entry.blog_title,
    blogText: entry.blog_text,
    blogAuthor: entry.blog_author,
    isPublic: true,
    blogImages: blogImageLinks
      .filter((link) => link.blog_id === entry.id)
      .map((link) => ({ id: link.blog_images_id, url: imageUrl(link.blog_images_id) }))
      .filter((image) => image.url !== null),
  }));

// --- Instrumente ----------------------------------------------------------
const instruments = read('instrument.json')
  .sort(byDateDesc('instrument_date'))
  .map((entry) => ({
    id: entry.id,
    instrumentDate: toIso(entry.instrument_date),
    instrumentTitle: entry.instrument_title,
    instrumentImage: entry.instrument_image_id ? imageUrl(entry.instrument_image_id) : null,
    donator: entry.donator,
    taken: entry.taken,
  }));

// --- Schreiben ------------------------------------------------------------
mkdirSync(join(publicDir, 'data'), { recursive: true });
writeFileSync(join(publicDir, 'data', 'blog.json'), JSON.stringify(blog, null, 2) + '\n');
writeFileSync(join(publicDir, 'data', 'instruments.json'), JSON.stringify(instruments, null, 2) + '\n');

rmSync(imageTargetDir, { recursive: true, force: true });
mkdirSync(imageTargetDir, { recursive: true });
for (const location of usedImages) {
  const target = join(publicDir, location);
  copyFileSync(join(exportDir, location), target);
  chmodSync(target, 0o644); // Export-Dateien sind nur für den Besitzer lesbar – nginx braucht Leserechte
}

console.log(`Blog: ${blog.length} Einträge, Instrumente: ${instruments.length}, Bilder: ${usedImages.size}`);
