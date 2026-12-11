import fs from "node:fs";
import path from "node:path";

export interface ArticleProductReview {
  name: string;
  badge: string;
  bestFor: string;
  lengthRange: string;
  weightOz: string;
  shaftBlade: string;
  ferruleType: string;
  priceRange: string;
  keySpecs: string[];
  analysis: string;
  pros: string[];
  cons: string[];
  queryUS: string;
  queryES: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  callout?: {
    title: string;
    body: string;
  };
  table?: {
    caption?: string;
    headers: string[];
    rows: string[][];
  };
  bullets?: string[];
}

export interface ArticleFaq {
  question: string;
  answer: string;
}

export interface ArticleData {
  id: number;
  slug: string;
  type: "transactional" | "informational";
  cluster: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  title: string;
  metaDescription: string;
  publishedAt: string;
  updatedAt: string;
  readTime: string;
  wordCount: number;
  requiresImage: boolean;
  image: string | null;
  imageAlt: string | null;
  imageWidth: number | null;
  imageHeight: number | null;
  directAnswer: string;
  keyTakeaways: string[];
  paddleSpecBadge: {
    targetKayakWidth: string;
    seatHeightFactor: string;
    recommendedLength: string;
  };
  comparisonTable?: {
    headers: string[];
    rows: string[][];
  };
  products?: ArticleProductReview[];
  sections: ArticleSection[];
  buyersGuide?: {
    heading: string;
    paragraphs: string[];
    checklist: string[];
  };
  faqs: ArticleFaq[];
  relatedSlugs: string[];
  amazonProductFocus: string;
}

export interface ArticleIndexEntry {
  id: number;
  slug: string;
  type: "transactional" | "informational";
  cluster: string;
  title: string;
  metaDescription: string;
  wordCount: number;
  requiresImage: boolean;
  image: string | null;
  imageAlt: string | null;
  imageWidth: number | null;
  imageHeight: number | null;
  updatedAt: string;
}

const CONTENT_DIR = path.join(process.cwd(), "src", "content");
const ARTICLES_DIR = path.join(CONTENT_DIR, "articles");
const INDEX_PATH = path.join(CONTENT_DIR, "articles-index.json");
const IMAGES_DIR = path.join(process.cwd(), "public", "images", "articles");

let cachedIndex: ArticleIndexEntry[] | null = null;

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 64);
}

export function getAllArticleIndex(): ArticleIndexEntry[] {
  if (cachedIndex) return cachedIndex;
  if (!fs.existsSync(INDEX_PATH)) return [];
  const raw = JSON.parse(fs.readFileSync(INDEX_PATH, "utf8")) as ArticleIndexEntry[];
  cachedIndex = raw;
  return raw;
}

export function getAllArticleSlugs(): string[] {
  return getAllArticleIndex().map((a) => a.slug);
}

export function getArticleBySlug(slug: string): ArticleData | null {
  const filePath = path.join(ARTICLES_DIR, `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;
  return JSON.parse(fs.readFileSync(filePath, "utf8")) as ArticleData;
}

export function getArticlesByCluster(clusterId: string): ArticleIndexEntry[] {
  return getAllArticleIndex().filter((a) => a.cluster === clusterId);
}

/**
 * STRICT HOME GALLERY FILTER:
 * Returns ONLY transactional articles with requiresImage === true AND a verified local .webp (< 100 KB) on disk.
 * Never returns imageless articles or placeholders.
 */
export function getFeaturedTransactionalArticlesWithImages(limit = 20): ArticleIndexEntry[] {
  const all = getAllArticleIndex();
  const out: ArticleIndexEntry[] = [];
  for (const entry of all) {
    if (entry.type !== "transactional" || !entry.requiresImage || !entry.image) continue;
    const diskFile = path.join(IMAGES_DIR, `${entry.slug}.webp`);
    if (fs.existsSync(diskFile)) {
      const sz = fs.statSync(diskFile).size;
      if (sz > 0 && sz < 100 * 1024) {
        out.push(entry);
      }
    }
    if (out.length >= limit) break;
  }
  return out;
}

export function getFeaturedInformationalArticles(limit = 6): ArticleIndexEntry[] {
  return getAllArticleIndex()
    .filter((a) => a.type === "informational")
    .slice(0, limit);
}
