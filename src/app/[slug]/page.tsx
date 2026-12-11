import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ArticleLayout from "@/components/ArticleLayout";
import {
  getAllArticleIndex,
  getAllArticleSlugs,
  getArticleBySlug,
  type ArticleIndexEntry,
} from "@/lib/articles";
import { SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllArticleSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) return {};

  const canonical = `${SITE_URL}/${article.slug}/`;
  const hasImage = Boolean(
    article.type === "transactional" && article.requiresImage && article.image
  );

  return {
    title: article.title,
    description: article.metaDescription,
    alternates: { canonical },
    openGraph: {
      type: "article",
      url: canonical,
      siteName: SITE_DOMAIN,
      title: article.title,
      description: article.metaDescription,
      publishedTime: article.publishedAt,
      modifiedTime: article.updatedAt,
      ...(hasImage && article.image
        ? {
            images: [
              {
                url: `${SITE_URL}${article.image}`,
                width: article.imageWidth || 840,
                height: article.imageHeight || 560,
                alt: article.imageAlt || article.title,
              },
            ],
          }
        : {}),
    },
    twitter: {
      card: hasImage ? "summary_large_image" : "summary",
      title: article.title,
      description: article.metaDescription,
    },
  };
}

export default async function ArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);
  if (!article) notFound();

  const allIndex = getAllArticleIndex();
  const indexMap = new Map(allIndex.map((e) => [e.slug, e]));
  const relatedArticles: ArticleIndexEntry[] = [];

  for (const relSlug of article.relatedSlugs || []) {
    const entry = indexMap.get(relSlug);
    if (entry && entry.slug !== article.slug) {
      relatedArticles.push(entry);
    }
  }
  if (relatedArticles.length < 4) {
    for (const candidate of allIndex) {
      if (relatedArticles.length >= 4) break;
      if (
        candidate.cluster === article.cluster &&
        candidate.slug !== article.slug &&
        !relatedArticles.some((r) => r.slug === candidate.slug)
      ) {
        relatedArticles.push(candidate);
      }
    }
  }

  return <ArticleLayout article={article} relatedArticles={relatedArticles.slice(0, 4)} />;
}
