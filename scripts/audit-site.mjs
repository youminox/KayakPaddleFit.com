#!/usr/bin/env node
/**
 * Per-Batch & Final Full-Site Content & Asset Auditor for KayakPaddleFit.com
 * Verifies:
 * - Word-count gates: informational >= 850 words, transactional >= 1,100 words
 * - Exact image cap: <= 20 total .webp files in public/images/articles, each < 100 KB,
 *   ONLY on transactional items with requiresImage === true
 * - ZERO images on the 980 imageless transactional articles & 1,500 informational articles
 * - Zero banned AI clichés, valid internal links, and status consistency
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const IMAGES_DIR = path.join(ROOT, "public", "images", "articles");
const MAX_IMAGE_BYTES = 100 * 1024;
const MAX_PROJECT_IMAGES = 20;

const BANNED_PHRASES = [
  "in today's fast-paced world",
  "delve into",
  "whether you're a seasoned pro or a beginner",
  "in conclusion",
  "game-changer",
  "look no further",
];

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const validSlugs = new Set(plan.map((i) => i.slug));
const imageAllowedSlugs = new Set(
  plan.filter((i) => i.type === "transactional" && i.requiresImage === true).map((i) => i.slug)
);
const completed = plan.filter((i) => i.status === "completed");

const errors = [];
let infoChecked = 0;
let transWithImgChecked = 0;
let transNoImgChecked = 0;
let minInfoWords = Infinity;
let maxInfoWords = 0;
let minTransWords = Infinity;
let maxTransWords = 0;
let maxImgBytes = 0;

const diskWebps = fs.existsSync(IMAGES_DIR)
  ? fs.readdirSync(IMAGES_DIR).filter((f) => f.endsWith(".webp"))
  : [];

if (diskWebps.length > MAX_PROJECT_IMAGES) {
  errors.push(
    `CRITICAL: Disk image count (${diskWebps.length}) exceeds strict cap of ${MAX_PROJECT_IMAGES}!`
  );
}
for (const f of diskWebps) {
  const slug = f.replace(/\.webp$/, "");
  if (!imageAllowedSlugs.has(slug)) {
    errors.push(`Unauthorized image on disk for non-requiresImage slug: ${f}`);
  }
  const sz = fs.statSync(path.join(IMAGES_DIR, f)).size;
  maxImgBytes = Math.max(maxImgBytes, sz);
  if (sz === 0 || sz >= MAX_IMAGE_BYTES) {
    errors.push(`Image size out of bounds (${sz} bytes) for ${f}`);
  }
}

for (const item of completed) {
  const artPath = path.join(ARTICLES_DIR, `${item.slug}.json`);
  if (!fs.existsSync(artPath)) {
    errors.push(`Missing article JSON for completed item: ${item.slug}`);
    continue;
  }
  const raw = fs.readFileSync(artPath, "utf8");
  const lower = raw.toLowerCase();
  for (const phrase of BANNED_PHRASES) {
    if (lower.includes(phrase)) {
      errors.push(`Banned AI cliché "${phrase}" found in ${item.slug}`);
    }
  }

  const art = JSON.parse(raw);

  if (!art.title || !art.metaDescription || !art.directAnswer) {
    errors.push(`Missing core SEO fields (title/metaDescription/directAnswer) in ${item.slug}`);
  }
  for (const rel of art.relatedSlugs || []) {
    if (!validSlugs.has(rel)) {
      errors.push(`Invalid relatedSlug "${rel}" in ${item.slug}`);
    }
  }

  if (item.type === "informational") {
    infoChecked++;
    minInfoWords = Math.min(minInfoWords, art.wordCount);
    maxInfoWords = Math.max(maxInfoWords, art.wordCount);
    if (art.wordCount < 850) {
      errors.push(`Informational wordCount < 850 (${art.wordCount}): ${item.slug}`);
    }
    if (art.image) {
      errors.push(`Informational article must NOT have image field: ${item.slug}`);
    }
  } else {
    minTransWords = Math.min(minTransWords, art.wordCount);
    maxTransWords = Math.max(maxTransWords, art.wordCount);
    if (art.wordCount < 1100) {
      errors.push(`Transactional wordCount < 1100 (${art.wordCount}): ${item.slug}`);
    }
    if (item.requiresImage === true) {
      transWithImgChecked++;
      const imgPath = path.join(IMAGES_DIR, `${item.slug}.webp`);
      if (!art.image || !fs.existsSync(imgPath)) {
        errors.push(`Missing WebP image for requiresImage=true transactional article: ${item.slug}.webp`);
      }
    } else {
      transNoImgChecked++;
      if (art.image) {
        errors.push(`Transactional requiresImage=false article must NOT have image field: ${item.slug}`);
      }
    }
  }
}

const usedPromptsCount = fs.existsSync(USED_PROMPTS_PATH)
  ? JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8")).length
  : 0;
if (usedPromptsCount > MAX_PROJECT_IMAGES) {
  errors.push(`used-image-prompts.json has ${usedPromptsCount} entries (max ${MAX_PROJECT_IMAGES})`);
}

if (errors.length > 0) {
  console.error(`AUDIT FAILED (${errors.length} errors):`);
  for (const e of errors.slice(0, 30)) console.error(" -", e);
  process.exit(1);
}

console.log(
  `AUDIT PASS: ${completed.length}/${plan.length} completed | Transactional: ${transWithImgChecked + transNoImgChecked} (${transWithImgChecked} with <100KB WebP, ${transNoImgChecked} clean no-img, ${minTransWords === Infinity ? 0 : minTransWords}–${maxTransWords} words) | Informational: ${infoChecked} (${minInfoWords === Infinity ? 0 : minInfoWords}–${maxInfoWords} words, 0 images) | Disk WebPs: ${diskWebps.length}/${MAX_PROJECT_IMAGES} (max ${(maxImgBytes / 1024).toFixed(1)} KB).`
);
