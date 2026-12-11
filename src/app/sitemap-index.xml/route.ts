import { NextResponse } from "next/server";
import { getAllArticleIndex } from "@/lib/articles";
import { SITE_URL } from "@/lib/site";

export const dynamic = "force-static";

const CHUNK_SIZE = 500;

export async function GET() {
  const totalArticles = getAllArticleIndex().length;
  const articleChunks = Math.max(1, Math.ceil(totalArticles / CHUNK_SIZE));
  const lastmod = new Date().toISOString().slice(0, 10);

  const locs = [
    `${SITE_URL}/sitemaps/core.xml`,
    ...Array.from({ length: articleChunks }, (_, i) => `${SITE_URL}/sitemaps/articles-${i + 1}.xml`),
  ];

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    locs
      .map(
        (loc) =>
          `  <sitemap>\n    <loc>${loc}</loc>\n    <lastmod>${lastmod}</lastmod>\n  </sitemap>`
      )
      .join("\n") +
    `\n</sitemapindex>\n`;

  return new NextResponse(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
