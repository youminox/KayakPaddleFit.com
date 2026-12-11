import { NextResponse } from "next/server";
import { getAllArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_URL } from "@/lib/site";

export const dynamic = "force-static";
export const dynamicParams = false;

const CHUNK_SIZE = 500;

export function generateStaticParams() {
  const totalArticles = getAllArticleIndex().length;
  const articleChunks = Math.max(1, Math.ceil(totalArticles / CHUNK_SIZE));
  return [
    { id: "core.xml" },
    ...Array.from({ length: articleChunks }, (_, i) => ({ id: `articles-${i + 1}.xml` })),
  ];
}

export async function GET(
  _req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const { id } = await context.params;
  const lastmod = new Date().toISOString().slice(0, 10);
  let urls: Array<{ loc: string; lastmod: string; priority: string }> = [];

  if (id === "core.xml") {
    urls = [
      { loc: `${SITE_URL}/`, lastmod, priority: "1.0" },
      { loc: `${SITE_URL}/guides/`, lastmod, priority: "0.9" },
      { loc: `${SITE_URL}/about/`, lastmod, priority: "0.6" },
      { loc: `${SITE_URL}/affiliate-disclosure/`, lastmod, priority: "0.4" },
      { loc: `${SITE_URL}/privacy-policy/`, lastmod, priority: "0.4" },
      { loc: `${SITE_URL}/terms-of-service/`, lastmod, priority: "0.4" },
      { loc: `${SITE_URL}/contact/`, lastmod, priority: "0.5" },
      ...CLUSTERS.map((c) => ({
        loc: `${SITE_URL}/category/${c.id}/`,
        lastmod,
        priority: "0.85",
      })),
    ];
  } else {
    const match = /^articles-(\d+)\.xml$/.exec(id);
    if (!match) return new NextResponse("Not found", { status: 404 });
    const page = Number(match[1]);
    const all = getAllArticleIndex();
    const slice = all.slice((page - 1) * CHUNK_SIZE, page * CHUNK_SIZE);
    urls = slice.map((a) => ({
      loc: `${SITE_URL}/${a.slug}/`,
      lastmod: a.updatedAt || lastmod,
      priority: a.requiresImage ? "0.85" : a.type === "transactional" ? "0.78" : "0.72",
    }));
  }

  const xml =
    `<?xml version="1.0" encoding="UTF-8"?>\n` +
    `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls
      .map(
        (u) =>
          `  <url>\n    <loc>${u.loc}</loc>\n    <lastmod>${u.lastmod}</lastmod>\n    <priority>${u.priority}</priority>\n  </url>`
      )
      .join("\n") +
    `\n</urlset>\n`;

  return new NextResponse(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
}
