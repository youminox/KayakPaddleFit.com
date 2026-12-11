import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getArticlesByCluster } from "@/lib/articles";
import { getClusterAmazonProduct } from "@/lib/amazon";
import { CLUSTERS, getClusterById, SITE_DOMAIN, SITE_URL } from "@/lib/site";
import AmazonProductCard from "@/components/AmazonProductCard";

export const dynamicParams = false;

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.id }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster: clusterId } = await params;
  const cluster = getClusterById(clusterId);
  if (!cluster) return {};

  const canonical = `${SITE_URL}/category/${cluster.id}/`;
  return {
    title: `${cluster.shortName} — Sizing Guides & Paddle Comparisons`,
    description: cluster.description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      url: canonical,
      siteName: SITE_DOMAIN,
      title: cluster.name,
      description: cluster.description,
    },
  };
}

export default async function ClusterHubPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster: clusterId } = await params;
  const cluster = getClusterById(clusterId);
  if (!cluster) notFound();

  const articles = getArticlesByCluster(cluster.id);
  const transactional = articles.filter((a) => a.type === "transactional");
  const informational = articles.filter((a) => a.type === "informational");
  const featuredWithPhotos = transactional.filter((a) => a.requiresImage && a.image);
  const clusterProduct = getClusterAmazonProduct(cluster.id);

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: cluster.name,
        item: `${SITE_URL}/category/${cluster.id}/`,
      },
    ],
  };

  return (
    <div className="wrap py-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-4 flex items-center gap-1.5 text-xs text-[#4b5d6c]">
        <Link href="/" className="hover:text-[#0284c7]">
          Home
        </Link>
        <span>/</span>
        <span className="font-semibold text-[#0a1824]">{cluster.shortName}</span>
      </nav>

      <header className="rounded-3xl border border-[#1b3448] bg-gradient-to-br from-[#061019] via-[#0a1f30] to-[#0e2d40] p-6 text-white sm:p-8">
        <span className="rounded-full bg-white/10 px-3 py-1 text-[11px] font-bold text-[#7dd3fc]">
          {cluster.eyebrow}
        </span>
        <h1 className="mt-3 font-display text-3xl font-extrabold sm:text-4xl">{cluster.name}</h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-300">
          {cluster.description}
        </p>
        <div className="mt-5 flex flex-wrap items-center gap-3 font-mono text-xs text-[#34d399]">
          <span>{transactional.length} Paddle Comparisons</span>
          <span>·</span>
          <span>{informational.length} Sizing &amp; Measurement Guides</span>
          <span>·</span>
          <Link href="/#selector" className="font-sans font-bold text-[#fbbf24] underline">
            Open Interactive Length Selector →
          </Link>
        </div>
      </header>

      <div className="mt-6">
        <AmazonProductCard product={clusterProduct} />
      </div>

      {/* Featured Visual Buying Guides in this Silo */}
      {featuredWithPhotos.length > 0 && (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-extrabold text-[#0a1824]">
            Featured Photo Paddle Comparisons
          </h2>
          <div className="mt-4 grid gap-6 sm:grid-cols-2">
            {featuredWithPhotos.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                className="card spot group flex flex-col overflow-hidden no-underline"
              >
                <div className="aspect-[3/2] w-full overflow-hidden bg-[#0a1824]">
                  <img
                    src={art.image!}
                    alt={art.imageAlt || art.title}
                    width={art.imageWidth || 840}
                    height={art.imageHeight || 560}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-5">
                  <h3 className="font-display text-lg font-extrabold text-[#0a1824] group-hover:text-[#0284c7]">
                    {art.title}
                  </h3>
                  <p className="mt-2 text-xs text-[#4b5d6c]">{art.metaDescription}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* All Transactional Comparisons in Static HTML (Zero JS Infinite Scroll — 2 Clicks from Home) */}
      <section className="mt-12">
        <h2 className="font-display text-2xl font-extrabold text-[#0a1824]">
          Paddle Reviews &amp; Buyer&apos;s Comparisons ({transactional.length})
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {transactional.map((art) => (
            <li key={art.slug}>
              <Link
                href={`/${art.slug}/`}
                className="block rounded-xl border border-[#d6e2ec] bg-white p-3.5 text-xs transition-colors hover:border-[#0284c7] no-underline"
              >
                <span className="font-display text-sm font-bold text-[#0a1824]">{art.title}</span>
                <span className="mt-1 block line-clamp-2 text-[11px] text-[#4b5d6c]">
                  {art.metaDescription}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* All Informational Guides in Static HTML */}
      <section className="mt-12">
        <h2 className="font-display text-2xl font-extrabold text-[#0a1824]">
          Measurement, Seat-Height &amp; Sizing Guides ({informational.length})
        </h2>
        <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {informational.map((art) => (
            <li key={art.slug}>
              <Link
                href={`/${art.slug}/`}
                className="block rounded-xl border border-[#d6e2ec] bg-white p-3.5 text-xs transition-colors hover:border-[#0284c7] no-underline"
              >
                <span className="font-display text-sm font-bold text-[#0a1824]">{art.title}</span>
                <span className="mt-1 block line-clamp-2 text-[11px] text-[#4b5d6c]">
                  {art.metaDescription}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Cross-Silo Links */}
      <section className="mt-14 border-t border-[#d6e2ec] pt-8">
        <h2 className="font-display text-lg font-extrabold text-[#0a1824]">
          Explore Other Kayak Paddle Sizing Silos
        </h2>
        <div className="mt-3 flex flex-wrap gap-2">
          {CLUSTERS.filter((c) => c.id !== cluster.id).map((c) => (
            <Link
              key={c.id}
              href={`/category/${c.id}/`}
              className="rounded-full border border-[#cbdce8] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0a1824] hover:border-[#0284c7] hover:text-[#0284c7]"
            >
              {c.shortName}
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
