// Moves one page's images from Dropbox to Vercel Blob, named from their alt text.
//
// Solution (System) pages:
//   node scripts/migrate-images-to-blob.mjs --slug flood-barriers          dry run (default)
//   node scripts/migrate-images-to-blob.mjs --slug flood-barriers --upload-only   upload to Blob, database unchanged
//   node scripts/migrate-images-to-blob.mjs --slug flood-barriers --live   upload + update MongoDB
//
// Any other collection (Home, About, Services...): finds every Dropbox image in the document.
//   node scripts/migrate-images-to-blob.mjs --collection homes [--slug <slug>] [--upload-only | --live]
//   Without --slug the collection's single document is used. Videos, PDFs and other files,
//   the seo block and HTML content fields are listed as skipped and left on Dropbox.
//   Optional .image-migration/<target>/names.json { "<field path>": "file name text" } overrides
//   the file name of an image (its alt text is not changed).
//   Optional .image-migration/<target>/alts.json { "<field path>": "alt text" } supplies the alt
//   for images whose alt is empty (existing alt text is never overwritten).
//
// Videos and PDFs (generic mode only): add --media videos or --media documents.
//   node scripts/migrate-images-to-blob.mjs --collection homes --media videos [--upload-only | --live]
//   Files are uploaded unchanged as videos/<title>.<ext> or documents/<title>.<ext> and served as
//   www.dosteen.com/videos/... or /documents/... (rewrites in next.config.ts, which must be deployed
//   before --live). Names come from the item's title, or names.json in .image-migration/<target>-<media>/.
//
// Dry run: downloads and converts every image into .image-migration/<slug>/ and prints the plan.
//          Nothing is uploaded and the database is not touched.
// Live:    backs up the page document, uploads each image to Blob as images/<alt-text>.<ext>,
//          then points the page at /images/<alt-text>.<ext> and fills any empty alt text.
// Dropbox files are never modified or deleted.

import { createHash } from "node:crypto";
import fs from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import mongoose from "mongoose";
import sharp from "sharp";
import { head, put } from "@vercel/blob";

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
process.loadEnvFile(path.join(ROOT, ".env.local"));

const args = process.argv.slice(2);
const argValue = (flag) => {
  const i = args.indexOf(flag);
  const value = i >= 0 ? args[i + 1] : undefined;
  return value && !value.startsWith("--") ? value : undefined;
};
const slug = argValue("--slug");
const collectionName = argValue("--collection");
const live = args.includes("--live");
const uploadOnly = !live && args.includes("--upload-only");
if ((!slug && !collectionName) || (args.includes("--slug") && !slug) || (args.includes("--collection") && !collectionName)) {
  console.error("Usage: node scripts/migrate-images-to-blob.mjs --slug <page-slug> [--upload-only | --live]");
  console.error("       node scripts/migrate-images-to-blob.mjs --collection <name> [--slug <slug>] [--upload-only | --live]");
  process.exit(1);
}
const systemMode = !collectionName;
const media = argValue("--media");
if (args.includes("--media") && (systemMode || !["videos", "documents"].includes(media))) {
  console.error("--media takes videos or documents, together with --collection");
  process.exit(1);
}
const target = (systemMode ? slug : slug ? `${collectionName}-${slug}` : collectionName) + (media ? `-${media}` : "");
if ((live || uploadOnly) && !process.env.BLOB_READ_WRITE_TOKEN) {
  console.error("BLOB_READ_WRITE_TOKEN is missing from .env.local");
  process.exit(1);
}

const OUT_DIR = path.join(ROOT, ".image-migration", target);
const MAX_WIDTH = 2560; // above the largest size next/image serves (1920)
const PHOTO_QUALITY = 85;
const MAX_NAME_LENGTH = 80;

const CONTENT_TYPES = { webp: "image/webp", jpg: "image/jpeg", jpeg: "image/jpeg", png: "image/png", gif: "image/gif", svg: "image/svg+xml", avif: "image/avif" };

const clean = (text) => (typeof text === "string" ? text.replace(/\s+/g, " ").trim() : "");

// "FLOOD BARRIERS" -> "Flood Barriers"; mixed-case text is kept as written.
const readable = (text) =>
  text && text === text.toUpperCase() ? text.toLowerCase().replace(/\b\p{L}/gu, (c) => c.toUpperCase()) : text;

// "<text>-<suffix>", shortening only the text part so a suffix like "gallery-2" is never cut off.
function fileBaseName(text, suffix) {
  const end = suffix ? slugify(suffix) : "";
  if (!end) return slugify(text);
  return `${slugify(text, MAX_NAME_LENGTH - end.length - 1)}-${end}`;
}

function slugify(text, maxLength = MAX_NAME_LENGTH) {
  const base = text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  if (base.length <= maxLength) return base;
  return base.slice(0, maxLength).replace(/-[^-]*$/, "");
}

// Every image field rendered on a System (solution detail) page, with the text used when alt is empty.
function collectImages(doc) {
  const pageTitle = readable(clean(doc.firstSection?.title)) || slug;
  const images = [];
  const add = (field, url, alt, fallback, hasAltField = true) => {
    if (typeof url !== "string" || !url.startsWith("https://dl.dropboxusercontent.com/")) return;
    images.push({ field, altField: hasAltField ? `${field}Alt` : null, url, alt: clean(alt), fallback: readable(clean(fallback)) });
  };

  const first = doc.firstSection ?? {};
  add("firstSection.image", first.image, first.imageAlt, pageTitle);
  add("firstSection.thumbnailImage", first.thumbnailImage, first.thumbnailImageAlt, `${pageTitle} thumbnail`);
  add("thumbnail", doc.thumbnail, doc.thumbnailAlt, `${pageTitle} thumbnail`);
  (doc.secondSection?.items ?? []).forEach((item, i) =>
    add(`secondSection.items.${i}.image`, item.image, item.imageAlt, item.title));
  (doc.fourthSection?.items ?? []).forEach((item, i) => {
    add(`fourthSection.items.${i}.logo`, item.logo, item.logoAlt, `${clean(item.title)} icon`);
    add(`fourthSection.items.${i}.image`, item.image, item.imageAlt, item.title);
  });
  (doc.fifthSection?.items ?? []).forEach((item, i) =>
    add(`fifthSection.items.${i}.image`, item.image, item.imageAlt, item.title));
  (doc.images ?? []).forEach((url, i) => add(`images.${i}`, url, "", `${pageTitle} ${i + 1}`, false));

  return images;
}

const DROPBOX_PREFIX = "https://dl.dropboxusercontent.com/";
const SITE_URL = "https://www.dosteen.com";
const IMAGE_EXTENSIONS = new Set(["jpg", "jpeg", "jfif", "png", "webp", "gif", "svg", "avif"]);
// --media: Blob folder (= URL path on www.dosteen.com) and content type per extension.
const MEDIA_TYPES = {
  mp4: { media: "videos", type: "video/mp4" },
  mov: { media: "videos", type: "video/quicktime" },
  webm: { media: "videos", type: "video/webm" },
  pdf: { media: "documents", type: "application/pdf" },
};
const SKIPPED_KEYS = new Set(["_id", "__v", "seo", "createdAt", "updatedAt"]);
const HTML_KEYS = new Set(["content", "html", "body", "description"]);
const TITLE_KEYS = ["title", "name", "heading", "clientName", "label"];

const decodeEntities = (text) =>
  text.replace(/&quot;/g, '"').replace(/&#39;|&apos;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&nbsp;/g, " ").replace(/&amp;/g, "&");

const getPath = (obj, dotted) => dotted.split(".").reduce((o, k) => o?.[k], obj);

const extensionOf = (url) => (new URL(url).pathname.match(/\.([a-z0-9]+)$/i)?.[1] ?? "").toLowerCase();

// Every Dropbox image anywhere in a non-System document. Alt text comes from the image's own
// alt field (<key>Alt, or imageAlt for image-like keys); file names fall back to the nearest title.
function collectGenericImages(doc) {
  const images = [];
  const skipped = [];
  const docTitle = readable(clean(doc.firstSection?.title ?? doc.bannerSection?.title ?? doc.title)) || collectionName;

  const walk = (value, pathParts, ancestors) => {
    if (typeof value === "string") {
      if (!value.includes("dropbox")) return;
      const field = pathParts.join(".");
      const key = pathParts[pathParts.length - 1];
      if (media && (HTML_KEYS.has(key) || !value.startsWith(DROPBOX_PREFIX))) {
        skipped.push({ field, reason: "Dropbox link inside text (not handled with --media)" });
        return;
      }
      if (media) {
        const ext = extensionOf(value);
        if (MEDIA_TYPES[ext]?.media !== media) {
          if (!IMAGE_EXTENSIONS.has(ext)) skipped.push({ field, reason: `.${ext || "?"} file (not ${media})` });
          return;
        }
        // File named after the title of the item that holds it (video slide, document card...).
        let title = "";
        for (let i = ancestors.length - 1; i >= 0 && !title; i--) {
          const a = ancestors[i];
          if (a && !Array.isArray(a)) title = clean(TITLE_KEYS.map((k) => a[k]).find((t) => typeof t === "string" && t.trim()));
        }
        images.push({ field, url: value, media: true, ext, alt: "", altField: null, fallback: readable(title) || docTitle, nameHint: "" });
        return;
      }
      if (HTML_KEYS.has(key) || !value.startsWith(DROPBOX_PREFIX)) {
        // Rich-text HTML (e.g. blog content): migrate <img src="dropbox..."> tags in place.
        const tags = value.match(/<img\b[^>]*>/gi) || [];
        let handled = 0;
        for (const tag of tags) {
          const srcRaw = tag.match(/\ssrc="([^"]+)"/i)?.[1];
          if (!srcRaw || !srcRaw.startsWith(DROPBOX_PREFIX)) continue;
          const url = srcRaw.replace(/&amp;/g, "&");
          if (!IMAGE_EXTENSIONS.has(extensionOf(url))) continue;
          const alt = decodeEntities(tag.match(/\salt="([^"]*)"/i)?.[1] ?? "");
          images.push({ field, html: true, tag, srcRaw, url, alt: clean(alt), altField: null, fallback: readable(clean(TITLE_KEYS.map((k) => ancestors[ancestors.length - 1]?.[k]).find(Boolean) ?? docTitle)), nameHint: "" });
          handled++;
        }
        const dropboxLinks = (value.match(/https:\/\/dl\.dropboxusercontent\.com\//g) || []).length;
        if (dropboxLinks > handled) skipped.push({ field, reason: `${dropboxLinks - handled} Dropbox link(s) in text that are not <img> images` });
        else if (!dropboxLinks) skipped.push({ field, reason: "mentions Dropbox but has no direct Dropbox file link" });
        return;
      }
      const ext = extensionOf(value);
      if (!IMAGE_EXTENSIONS.has(ext)) {
        skipped.push({ field, reason: `.${ext || "?"} file (not an image)` });
        return;
      }

      const parent = ancestors[ancestors.length - 1];
      const isArrayItem = Array.isArray(parent);
      const owner = isArrayItem ? ancestors[ancestors.length - 2] : parent;
      const parentPath = pathParts.slice(0, isArrayItem ? -2 : -1);

      let altKey = null;
      if (!isArrayItem && owner && typeof owner === "object") {
        if (`${key}Alt` in owner) altKey = `${key}Alt`;
        else if (/image$/i.test(key) && "imageAlt" in owner) altKey = "imageAlt";
        else if (key === "src" && "alt" in owner) altKey = "alt"; // { src, alt } photo objects (gallery)
      }
      const alt = altKey ? clean(owner[altKey]) : "";

      const titleOf = (a) => (a && !Array.isArray(a) ? clean(TITLE_KEYS.map((k) => a[k]).find((t) => typeof t === "string" && t.trim())) : "");
      const ownTitle = readable(titleOf(owner));

      // Images inside a record of their own (a project, blog post...: an array item with a slug)
      // are described by that record's title, not by a generic section heading.
      let entityIndex = -1;
      for (let i = ancestors.length - 1; i > 0; i--) {
        const a = ancestors[i];
        if (a && !Array.isArray(a) && typeof a.slug === "string" && Array.isArray(ancestors[i - 1])) { entityIndex = i; break; }
      }
      const entity = entityIndex >= 0 ? ancestors[entityIndex] : null;
      const entityTitle = entity ? readable(clean(entity.title || entity.firstSection?.title || entity.name)) : "";

      let fallback, variant = "";
      if (ownTitle) {
        fallback = /logo/i.test(key) ? `${ownTitle} icon` : /thumbnail/i.test(key) ? `${ownTitle} thumbnail` : ownTitle;
      } else if (entityTitle) {
        // Alt text is the record's title; the file name gets a short suffix so names stay unique.
        fallback = entityTitle;
        // An index right above the image counts only when it is below the record itself
        // (thirdSection.items.N.image), not the record's own index (blogs.N.coverImage).
        const indexPos = isArrayItem ? pathParts.length - 1 : pathParts.length - 2;
        const position = indexPos > entityIndex - 1 ? Number(pathParts[indexPos]) + 1 : NaN;
        if (isArrayItem) variant = `gallery ${position}`;
        else if (/thumbnail/i.test(key)) variant = "thumbnail";
        else if (/logo/i.test(key)) variant = "icon";
        else if (Number.isFinite(position)) variant = `image ${position}`;
        else if (key !== "image") variant = key.replace(/image$/i, "").replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase();
      } else {
        // Nearest title in an enclosing object.
        let title = "";
        for (let i = ancestors.length - 1; i >= 0 && !title; i--) title = titleOf(ancestors[i]);
        title = readable(title) || docTitle;
        const photoIndex = key === "src" && /^\d+$/.test(pathParts[pathParts.length - 2] ?? "") ? Number(pathParts[pathParts.length - 2]) + 1 : null;
        fallback = isArrayItem ? `${title} ${Number(key) + 1}` : photoIndex ? `${title} photo ${photoIndex}` : /logo/i.test(key) ? `${title} icon` : /thumbnail/i.test(key) ? `${title} thumbnail` : title;
      }

      // Images sharing one alt field (desktopImage/mobileImage -> imageAlt) get a distinguishing word.
      if (!variant && altKey === "imageAlt" && key !== "image") variant = key.replace(/image$/i, "").replace(/([a-z])([A-Z])/g, "$1 $2").toLowerCase();
      images.push({
        field,
        altField: altKey ? [...parentPath, altKey].join(".") : null,
        url: value,
        alt,
        fallback: readable(clean(fallback)),
        nameHint: variant,
      });
      return;
    }
    if (value && typeof value === "object" && !(value instanceof Date) && !value._bsontype) {
      for (const [k, v] of Object.entries(value)) {
        // seo blocks are skipped at any depth (e.g. thirdSection.items.N.seo on Services).
        if (k === "seo") {
          if (JSON.stringify(v ?? "").includes("dropbox")) skipped.push({ field: [...pathParts, "seo.*"].join("."), reason: "SEO fields (separate step)" });
          continue;
        }
        if (pathParts.length === 0 && SKIPPED_KEYS.has(k)) continue;
        walk(v, [...pathParts, k], [...ancestors, value]);
      }
    }
  };

  walk(doc, [], []);
  return { images, skipped };
}

async function readNameOverrides(file = "names.json") {
  try {
    return JSON.parse(await fs.readFile(path.join(OUT_DIR, file), "utf8"));
  } catch {
    return {};
  }
}

async function download(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`Download failed (${res.status}): ${url}`);
  return Buffer.from(await res.arrayBuffer());
}

// SVGs over this size that wrap an embedded photo (data:image/...) are rendered to WebP instead.
const SVG_PHOTO_MIN_BYTES = 200 * 1024;

// Photos -> WebP q85, PNGs with transparency -> lossless WebP, SVG/GIF unchanged
// (except SVGs that are just a wrapped photo, which become WebP at 2x their size).
// Keeps the original whenever WebP would not be smaller.
async function convert(buffer, url) {
  let ext = (new URL(url).pathname.match(/\.([a-z0-9]+)$/i)?.[1] ?? "").toLowerCase();
  if (ext === "jfif") ext = "jpg"; // JFIF is JPEG; keep a standard extension if the original is kept
  const wrappedPhoto = ext === "svg" && buffer.length > SVG_PHOTO_MIN_BYTES && /data:image\/(png|jpe?g|webp)/.test(buffer.toString("latin1"));
  if ((ext === "svg" && !wrappedPhoto) || ext === "gif") return { buffer, ext, note: "kept as is" };

  const image = (wrappedPhoto ? sharp(buffer, { density: 144, limitInputPixels: false }) : sharp(buffer)).rotate();
  const meta = await image.metadata();
  const lossless = meta.format === "png" && meta.hasAlpha;
  const webp = await image
    .resize({ width: MAX_WIDTH, withoutEnlargement: true })
    .webp(lossless ? { lossless: true, effort: 6 } : { quality: PHOTO_QUALITY, effort: 6 })
    .toBuffer();

  if (webp.length >= buffer.length) return { buffer, ext: ext === "jpeg" ? "jpg" : ext, note: "original smaller, kept" };
  const note = wrappedPhoto ? `svg-wrapped photo -> ${lossless ? "lossless webp" : `webp q${PHOTO_QUALITY}`}` : lossless ? "lossless webp" : `webp q${PHOTO_QUALITY}`;
  return { buffer: webp, ext: "webp", note };
}

async function existingBlobSize(pathname) {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return null;
  try {
    return (await head(pathname)).size;
  } catch {
    return null;
  }
}

// A name already in Blob is reused only if it holds this exact file (a re-run); otherwise "-2", "-3"...
async function uniqueName(base, ext, taken, buffer, folder = "images") {
  for (let n = 1; ; n++) {
    const name = `${n === 1 ? base : `${base}-${n}`}.${ext}`;
    if (taken.has(name)) continue;
    const size = await existingBlobSize(`${folder}/${name}`);
    if (size === null || size === buffer.length) {
      taken.add(name);
      return { name, alreadyUploaded: size !== null };
    }
  }
}

const kb = (bytes) => `${Math.round(bytes / 1024)} KB`;

async function main() {
  await mongoose.connect(process.env.MONGODB_URI);
  const collection = mongoose.connection.db.collection(systemMode ? "systems" : collectionName);
  let doc;
  if (systemMode) {
    doc = await collection.findOne({ slug });
    if (!doc) throw new Error(`No solution page with slug "${slug}"`);
  } else if (slug) {
    doc = await collection.findOne({ slug });
    if (!doc) throw new Error(`No document with slug "${slug}" in ${collectionName}`);
  } else {
    const count = await collection.countDocuments();
    if (count !== 1) throw new Error(`${collectionName} has ${count} documents; pass --slug to pick one`);
    doc = await collection.findOne({});
  }

  let images, skipped = [];
  if (systemMode) images = collectImages(doc);
  else ({ images, skipped } = collectGenericImages(doc));

  if (skipped.length) {
    console.log(`\nSkipped (left on Dropbox):`);
    for (const s of skipped) console.log(`  ${s.field}: ${s.reason}`);
  }
  if (!images.length) {
    console.log(`No Dropbox ${media ?? "images"} left on this page.`);
    return;
  }

  await fs.mkdir(OUT_DIR, { recursive: true });
  const overrides = await readNameOverrides();
  // Optional alts.json { "<field path>": "alt text" }: used only where the alt is empty, never overwrites.
  const altOverrides = await readNameOverrides("alts.json");
  const taken = new Set();
  const plan = [];
  const byContent = new Map(); // sha1 of converted file -> name already planned in this run

  for (const img of images) {
    const alt = img.alt || altOverrides[img.field] || img.fallback;
    const baseName = overrides[img.field] ? slugify(overrides[img.field]) : fileBaseName(alt, img.nameHint);
    const original = await download(img.url);
    if (img.media) {
      // Videos and PDFs are uploaded unchanged, one file per field (no merging of identical files).
      const folder = MEDIA_TYPES[img.ext].media;
      const { name, alreadyUploaded } = await uniqueName(baseName, img.ext, taken, original, folder);
      await fs.writeFile(path.join(OUT_DIR, name), original);
      // Documents get a full URL: the Resources download gate stores it and /api/download/[token]
      // redirects to it with NextResponse.redirect, which rejects relative URLs.
      const newUrl = folder === "documents" ? `${SITE_URL}/${folder}/${name}` : `/${folder}/${name}`;
      plan.push({ ...img, finalAlt: alt, altFilled: false, folder, name, alreadyUploaded, duplicate: false, newUrl, before: original.length, after: original.length, note: "uploaded as is" });
      continue;
    }
    let converted;
    try {
      converted = await convert(original, img.url);
    } catch (error) {
      // e.g. a JPEG that is truncated on Dropbox itself: leave it where it is and report it.
      console.log(`\nSKIPPED (left on Dropbox) ${img.field}: source image is damaged (${error.message.split("\n")[0]})`);
      continue;
    }
    // The same file used twice in one document (e.g. a blog's thumbnail and cover) is uploaded once.
    const hash = createHash("sha1").update(converted.buffer).digest("hex");
    const duplicateOf = byContent.get(hash);
    const { name, alreadyUploaded } = duplicateOf
      ? { name: duplicateOf, alreadyUploaded: false }
      : await uniqueName(baseName, converted.ext, taken, converted.buffer);
    if (!duplicateOf) {
      byContent.set(hash, name);
      await fs.writeFile(path.join(OUT_DIR, name), converted.buffer);
    }
    plan.push({ ...img, finalAlt: alt, altFilled: !img.alt && Boolean(img.altField), name, alreadyUploaded, duplicate: Boolean(duplicateOf), newUrl: `/images/${name}`, before: original.length, after: converted.buffer.length, note: duplicateOf ? "same file as another image here, reused" : converted.note });
  }

  console.log(`\n${live ? "LIVE" : uploadOnly ? "UPLOAD ONLY" : "DRY RUN"}: ${target} (${plan.length} ${media ?? "images"})\n`);
  for (const p of plan) {
    console.log(`${p.field}`);
    if (p.media) console.log(`  title: ${p.finalAlt}`);
    else console.log(`  alt:  ${p.finalAlt}${p.altFilled ? "   [alt was empty, will be filled]" : ""}`);
    console.log(`  url:  ${p.newUrl.startsWith("http") ? "" : SITE_URL}${p.newUrl}`);
    console.log(`  size: ${kb(p.before)} -> ${kb(p.after)} (${p.note})\n`);
  }
  const before = plan.reduce((s, p) => s + p.before, 0);
  const after = plan.reduce((s, p) => s + p.after, 0);
  console.log(`Total: ${kb(before)} -> ${kb(after)}. Converted files: ${OUT_DIR}`);
  await fs.writeFile(path.join(OUT_DIR, "plan.json"), JSON.stringify(plan, null, 2));

  if (!live && !uploadOnly) {
    console.log("\nDry run only. Nothing uploaded, database unchanged. Re-run with --upload-only or --live.");
    return;
  }

  console.log("");
  for (const p of plan) {
    if (p.duplicate) continue;
    if (p.alreadyUploaded) {
      console.log(`Already in Blob: ${p.name}`);
      continue;
    }
    const blob = await put(`${p.folder ?? "images"}/${p.name}`, await fs.readFile(path.join(OUT_DIR, p.name)), {
      access: "public",
      contentType: p.media ? MEDIA_TYPES[p.ext].type : CONTENT_TYPES[p.name.split(".").pop()],
      addRandomSuffix: false,
      cacheControlMaxAge: 31536000,
    });
    console.log(`Uploaded ${p.name} -> ${blob.url}`);
  }

  if (uploadOnly) {
    console.log("\nUpload only. Database unchanged; the page still uses Dropbox.");
    return;
  }

  const set = {};
  for (const p of plan) {
    if (p.html) continue;
    set[p.field] = p.newUrl;
    if (p.altFilled) set[p.altField] = p.finalAlt;
  }

  // HTML fields: swap each image's src (and its file-name title attribute) inside the exact <img> tag.
  // Every tag must still be present exactly as read, otherwise nothing is written.
  for (const field of new Set(plan.filter((p) => p.html).map((p) => p.field))) {
    let html = getPath(doc, field);
    for (const p of plan.filter((x) => x.html && x.field === field)) {
      if (!html.includes(p.tag)) throw new Error(`Aborted before any database change: <img> tag not found as expected in ${field}`);
      const newTag = p.tag.replace(p.srcRaw, p.newUrl).replace(/(\stitle=")[^"]*(")/i, `$1${p.name}$2`);
      html = html.split(p.tag).join(newTag);
    }
    if (html.includes(DROPBOX_PREFIX) && plan.some((p) => p.html && p.field === field && html.includes(p.srcRaw))) {
      throw new Error(`Aborted before any database change: an image URL was not replaced in ${field}`);
    }
    set[field] = html;
  }

  const backupFile = path.join(ROOT, ".image-migration", "backups", `${systemMode ? "system" : "collection"}-${target}-${Date.now()}.json`);
  await fs.mkdir(path.dirname(backupFile), { recursive: true });
  await fs.writeFile(backupFile, JSON.stringify(doc, null, 2));
  console.log(`\nBackup written: ${backupFile}`);
  await collection.updateOne({ _id: doc._id }, { $set: set });
  console.log(`\nDatabase updated (${Object.keys(set).length} fields). Dropbox files untouched.`);
}

main()
  .catch((error) => {
    console.error(error.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
