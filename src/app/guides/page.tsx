import type { Metadata } from "next";
import Link from "next/link";
import { getAllArticleIndex } from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Complete Directory of All 2,500 Kayak Paddle Sizing Guides & Reviews",
  description:
    "Browse all 10 kayak paddle sizing silos—covering 1,000 adjustable, 4-piece, and fixed paddle comparisons plus 1,500 measurement and elevated-seat guides.",
  alternates: { canonical: `${SITE_URL}/guides/` },
};

export default function GuidesDirectoryPage() {
  const all = getAllArticleIndex();
  const transCount = all.filter((a) => a.type === "transactional").length;
  const infoCount = all.filter((a) => a.type === "informational").length;

  return (
    <div className="wrap py-12">
      <span className="eyebrow">Crawlable HTML Silo Index</span>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#0a1824] sm:text-4xl">
        All {all.length.toLocaleString()} {SITE_DOMAIN} Guides &amp; Paddle Reviews
      </h1>
      <p className="mt-3 max-w-3xl text-sm text-[#4b5d6c]">
        Every guide on {SITE_DOMAIN} is organized within 2 clicks of the homepage across 10 focused
        thematic clusters ({transCount.toLocaleString()} commercial paddle comparisons and{" "}
        {infoCount.toLocaleString()} educational measurement &amp; sizing guides).
      </p>

      <div className="mt-8 grid gap-5 md:grid-cols-2">
        {CLUSTERS.map((cluster) => {
          const items = all.filter((a) => a.cluster === cluster.id);
          const trans = items.filter((a) => a.type === "transactional");
          const info = items.filter((a) => a.type === "informational");
          return (
            <section
              key={cluster.id}
              className="rounded-2xl border border-[#d6e2ec] bg-white p-6 shadow-xs"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wider text-[#0284c7]">
                  {cluster.eyebrow}
                </span>
                <span className="font-mono text-xs font-semibold text-[#059669]">
                  {trans.length} reviews · {info.length} guides
                </span>
              </div>
              <h2 className="mt-2 font-display text-xl font-extrabold text-[#0a1824]">
                <Link href={`/category/${cluster.id}/`} className="hover:text-[#0284c7]">
                  {cluster.name}
                </Link>
              </h2>
              <p className="mt-2 text-xs leading-relaxed text-[#4b5d6c]">{cluster.description}</p>
              <div className="mt-4 space-y-1.5 text-xs">
                {items.slice(0, 5).map((art) => (
                  <div key={art.slug}>
                    <Link
                      href={`/${art.slug}/`}
                      className="text-[#0369a1] hover:text-[#ea580c] hover:underline"
                    >
                      • {art.title}
                    </Link>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-3 border-t border-[#e2e8f0]">
                <Link
                  href={`/category/${cluster.id}/`}
                  className="text-xs font-bold text-[#0a1824] hover:text-[#0284c7]"
                >
                  View all {items.length} guides in {cluster.shortName} →
                </Link>
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
