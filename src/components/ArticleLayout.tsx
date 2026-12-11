import Link from "next/link";
import {
  type ArticleData,
  type ArticleIndexEntry,
  slugifyHeading,
} from "@/lib/articles";
import { getClusterAmazonProduct } from "@/lib/amazon";
import { getClusterById, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";
import AmazonButton from "@/components/AmazonButton";
import AmazonProductCard from "@/components/AmazonProductCard";
import ReadingProgress from "@/components/ReadingProgress";

interface ArticleLayoutProps {
  article: ArticleData;
  relatedArticles: ArticleIndexEntry[];
}

export default function ArticleLayout({
  article,
  relatedArticles,
}: ArticleLayoutProps) {
  const cluster = getClusterById(article.cluster);
  const clusterName = cluster?.name || "Kayak Paddle Sizing";
  const clusterProduct = getClusterAmazonProduct(article.cluster);
  const isTransactional = article.type === "transactional";
  const hasRealPhoto = Boolean(isTransactional && article.requiresImage && article.image);
  const canonicalUrl = `${SITE_URL}/${article.slug}/`;

  const tocItems: { id: string; label: string }[] = [];
  if (isTransactional && article.comparisonTable) {
    tocItems.push({ id: "quick-comparison", label: "Quick Paddle Sizing & Spec Comparison" });
  }
  if (isTransactional && article.products && article.products.length > 0) {
    tocItems.push({ id: "paddle-evaluations", label: "Hands-On Paddle Evaluations" });
  }
  for (const sec of article.sections) {
    const id = sec.id || slugifyHeading(sec.heading);
    tocItems.push({ id, label: sec.heading });
  }
  if (isTransactional && article.buyersGuide) {
    tocItems.push({ id: "buyers-guide", label: article.buyersGuide.heading });
  }
  if (article.faqs && article.faqs.length > 0) {
    tocItems.push({ id: "faqs", label: "Frequently Asked Questions" });
  }

  // Valid, spam-free JSON-LD (STRICTLY ZERO fabricated AggregateRating)
  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: clusterName,
        item: `${SITE_URL}/category/${article.cluster}/`,
      },
      { "@type": "ListItem", position: 3, name: article.title, item: canonicalUrl },
    ],
  };

  const articleJsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    mainEntityOfPage: canonicalUrl,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    author: {
      "@type": "Organization",
      name: `${SITE_NAME} Paddle Fit Editorial Team`,
      url: `${SITE_URL}/about/`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
    ...(hasRealPhoto && article.image ? { image: [`${SITE_URL}${article.image}`] } : {}),
  };

  const faqJsonLd =
    article.faqs && article.faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: article.faqs.map((f) => ({
            "@type": "Question",
            name: f.question,
            acceptedAnswer: { "@type": "Answer", text: f.answer },
          })),
        }
      : null;

  const itemListJsonLd =
    isTransactional && article.products && article.products.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: article.title,
          itemListElement: article.products.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: p.name,
            description: p.bestFor,
          })),
        }
      : null;

  return (
    <>
      <ReadingProgress />
      <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6 lg:px-8">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
        />
        {faqJsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
          />
        )}
        {itemListJsonLd && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListJsonLd) }}
          />
        )}

        {/* Breadcrumbs */}
        <nav aria-label="Breadcrumb" className="mb-4 flex flex-wrap items-center gap-1.5 text-xs text-[#4b5d6c]">
          <Link href="/" className="hover:text-[#0284c7]">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href={`/category/${article.cluster}/`} className="hover:text-[#0284c7]">
            {cluster?.shortName || clusterName}
          </Link>
          <span aria-hidden="true">/</span>
          <span className="font-semibold text-[#0a1824]">{article.title}</span>
        </nav>

        {/* Affiliate Transparency Notice Near Top */}
        <div className="mb-6 rounded-xl border border-[#d6e2ec] bg-white px-4 py-2.5 text-xs text-[#4b5d6c]">
          <strong className="text-[#0a1824]">Affiliate &amp; Sizing Chart Notice:</strong>{" "}
          {SITE_DOMAIN} cross-references official manufacturer length charts (Werner, Aqua Bound,
          Bending Branches, Carlisle, and NRS). Purchases made through our Amazon links may earn a
          commission at no added cost to you.{" "}
          <Link href="/about/#methodology" className="font-semibold text-[#0284c7] underline">
            How we research &amp; evaluate paddles
          </Link>
          .
        </div>

        {/* TEMPLATE HEADER: Variant A (Real <100 KB WebP Photo) vs Variant B (Clean Marine Typographic Blueprint — ZERO img tags) */}
        <header
          className={`rounded-3xl border p-6 sm:p-8 ${
            hasRealPhoto
              ? "border-[#d6e2ec] bg-white shadow-sm"
              : "border-[#1b3448] bg-gradient-to-br from-[#061019] via-[#0a1f30] to-[#0e2d40] text-white shadow-md"
          }`}
        >
          <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
            <Link
              href={`/category/${article.cluster}/`}
              className={`rounded-full px-3 py-1 transition-colors ${
                hasRealPhoto
                  ? "bg-[#e0f2fe] text-[#0369a1] hover:bg-[#bae6fd]"
                  : "bg-white/10 text-[#7dd3fc] hover:bg-white/20"
              }`}
            >
              {cluster?.shortName || clusterName}
            </Link>
            <span
              className={`rounded-full px-3 py-1 ${
                hasRealPhoto
                  ? "bg-[#d1fae5] text-[#065f46]"
                  : "bg-[#10b981]/20 text-[#6ee7b7]"
              }`}
            >
              {isTransactional ? "Paddle Comparison & Buyer's Guide" : "Sizing & Measurement Guide"}
            </span>
            <span className={hasRealPhoto ? "text-[#4b5d6c]" : "text-slate-300"}>
              Updated {article.updatedAt} · {article.readTime}
            </span>
          </div>

          <h1
            className={`mt-4 font-display text-3xl font-extrabold tracking-tight sm:text-4xl ${
              hasRealPhoto ? "text-[#0a1824]" : "text-white"
            }`}
          >
            {article.title}
          </h1>

          {/* Paddle Spec Strip */}
          {article.paddleSpecBadge && (
            <div
              className={`mt-5 grid gap-2.5 rounded-2xl border p-4 text-xs sm:grid-cols-3 ${
                hasRealPhoto
                  ? "border-[#d6e2ec] bg-[#f6f8fa] text-[#0a1824]"
                  : "border-white/15 bg-white/8 text-slate-100"
              }`}
            >
              <div>
                <div
                  className={`text-[10px] font-bold uppercase tracking-wider ${
                    hasRealPhoto ? "text-[#0284c7]" : "text-[#38bdf8]"
                  }`}
                >
                  Target Kayak Width
                </div>
                <div className="mt-0.5 font-mono font-semibold">
                  {article.paddleSpecBadge.targetKayakWidth}
                </div>
              </div>
              <div>
                <div
                  className={`text-[10px] font-bold uppercase tracking-wider ${
                    hasRealPhoto ? "text-[#c2410c]" : "text-[#fbbf24]"
                  }`}
                >
                  Seat Elevation Factor
                </div>
                <div className="mt-0.5 font-semibold">
                  {article.paddleSpecBadge.seatHeightFactor}
                </div>
              </div>
              <div>
                <div
                  className={`text-[10px] font-bold uppercase tracking-wider ${
                    hasRealPhoto ? "text-[#059669]" : "text-[#34d399]"
                  }`}
                >
                  Recommended Length
                </div>
                <div className="mt-0.5 font-mono font-semibold">
                  {article.paddleSpecBadge.recommendedLength}
                </div>
              </div>
            </div>
          )}

          {/* Real < 100 KB WebP Hero Photo — STRICTLY ONLY on the 20 selected transactional articles */}
          {hasRealPhoto && article.image && (
            <figure className="mt-6 overflow-hidden rounded-2xl border border-[#d6e2ec] bg-[#0a1824]">
              <img
                src={article.image}
                alt={article.imageAlt || article.title}
                width={article.imageWidth || 840}
                height={article.imageHeight || 560}
                loading="eager"
                decoding="async"
                className="h-auto w-full object-cover"
              />
            </figure>
          )}
        </header>

        {/* Direct Answer / Quick Verdict Box (Featured Snippet & AI Overview Optimized) */}
        <section className="mt-6 rounded-2xl border-l-4 border-[#0284c7] bg-white p-5 shadow-xs sm:p-6">
          <div className="text-[11px] font-bold uppercase tracking-wider text-[#0284c7]">
            {isTransactional ? "Quick Verdict" : "Direct Sizing Answer"}
          </div>
          <p className="mt-2 text-sm font-medium leading-relaxed text-[#0a1824] sm:text-base">
            {article.directAnswer}
          </p>
          {article.keyTakeaways && article.keyTakeaways.length > 0 && (
            <div className="mt-4 border-t border-[#e2e8f0] pt-3">
              <div className="text-[11px] font-bold uppercase tracking-wider text-[#4b5d6c]">
                Key Takeaways
              </div>
              <ul className="mt-2 space-y-1.5 text-xs text-[#253746] sm:text-sm">
                {article.keyTakeaways.map((kt) => (
                  <li key={kt} className="flex items-start gap-2">
                    <span className="mt-0.5 font-bold text-[#10b981]">•</span>
                    <span>{kt}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </section>

        {/* Table of Contents (Jump Links for Google SERPs) */}
        {tocItems.length > 0 && (
          <nav
            aria-label="Table of Contents"
            className="mt-6 rounded-2xl border border-[#d6e2ec] bg-white p-4 sm:p-5"
          >
            <p className="font-display text-xs font-bold uppercase tracking-wider text-[#0a1824]">
              In This Guide
            </p>
            <ol className="mt-2.5 grid gap-1.5 text-xs sm:grid-cols-2">
              {tocItems.map((item, idx) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className="text-[#0369a1] hover:text-[#ea580c] hover:underline"
                  >
                    {idx + 1}. {item.label}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        )}

        {/* Transactional Above-the-Fold Quick Comparison Table */}
        {isTransactional && article.comparisonTable && (
          <section id="quick-comparison" className="mt-8">
            <h2 className="font-display text-2xl font-extrabold text-[#0a1824]">
              Quick Paddle Sizing &amp; Spec Comparison
            </h2>
            <div className="mt-3 overflow-x-auto rounded-2xl border border-[#d6e2ec] bg-white shadow-xs">
              <table className="w-full border-collapse text-left text-xs sm:text-sm">
                <thead className="bg-[#0a1824] text-white">
                  <tr>
                    {article.comparisonTable.headers.map((h) => (
                      <th key={h} className="px-3.5 py-3 font-bold">
                        {h}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2e8f0]">
                  {article.comparisonTable.rows.map((row, rIdx) => (
                    <tr key={rIdx} className={rIdx % 2 === 0 ? "bg-white" : "bg-[#f8fafc]"}>
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-3.5 py-2.5 ${
                            cIdx === 0 ? "font-bold text-[#0a1824]" : "text-[#334155]"
                          }`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Transactional Detailed Product Evaluations (4–6 Paddles) */}
        {isTransactional && article.products && article.products.length > 0 && (
          <section id="paddle-evaluations" className="mt-10 space-y-6">
            <h2 className="font-display text-2xl font-extrabold text-[#0a1824]">
              Detailed Paddle Evaluations &amp; Fit Breakdowns
            </h2>
            {article.products.map((prod, idx) => (
              <div
                key={prod.name}
                className="card spot rounded-2xl border border-[#d6e2ec] bg-white p-5 sm:p-6"
              >
                <div className="relative z-10">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                      <span className="rounded-full bg-[#0a1824] px-2.5 py-0.5 font-mono text-white">
                        #{idx + 1}
                      </span>
                      <span className="rounded-full bg-[#e0f2fe] px-2.5 py-0.5 text-[#0369a1]">
                        {prod.badge}
                      </span>
                      <span className="font-mono text-[#4b5d6c]">{prod.priceRange}</span>
                    </div>
                    <span className="font-mono text-xs font-semibold text-[#059669]">
                      {prod.lengthRange} · {prod.weightOz}
                    </span>
                  </div>

                  <h3 className="mt-2.5 font-display text-xl font-extrabold text-[#0a1824]">
                    {prod.name}
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#0284c7]">
                    Ideal For: {prod.bestFor}
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2 font-mono text-[11px] text-[#334155]">
                    <span className="rounded-lg bg-[#f1f5f9] px-2.5 py-1">{prod.shaftBlade}</span>
                    <span className="rounded-lg bg-[#f1f5f9] px-2.5 py-1">{prod.ferruleType}</span>
                  </div>

                  <p className="mt-3 text-sm leading-relaxed text-[#253746]">{prod.analysis}</p>

                  {prod.keySpecs && prod.keySpecs.length > 0 && (
                    <ul className="mt-3 grid gap-1 text-xs text-[#334155] sm:grid-cols-2">
                      {prod.keySpecs.map((spec) => (
                        <li key={spec} className="flex items-start gap-1.5">
                          <span className="font-bold text-[#0284c7]">▪</span>
                          <span>{spec}</span>
                        </li>
                      ))}
                    </ul>
                  )}

                  <div className="mt-4 grid gap-3 sm:grid-cols-2">
                    <div className="rounded-xl border border-[#d1fae5] bg-[#ecfdf5]/60 p-3 text-xs">
                      <div className="font-bold text-[#065f46]">Pros</div>
                      <ul className="mt-1.5 space-y-1 text-[#1e3a2f]">
                        {prod.pros.map((pr) => (
                          <li key={pr}>+ {pr}</li>
                        ))}
                      </ul>
                    </div>
                    <div className="rounded-xl border border-[#fee2e2] bg-[#fef2f2]/60 p-3 text-xs">
                      <div className="font-bold text-[#991b1b]">Cons</div>
                      <ul className="mt-1.5 space-y-1 text-[#5c1e1e]">
                        {prod.cons.map((cn) => (
                          <li key={cn}>− {cn}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#e2e8f0] pt-4">
                    <AmazonButton
                      queryUS={prod.queryUS}
                      queryES={prod.queryES}
                      label={`Check ${prod.name.split(" ").slice(0, 3).join(" ")} on Amazon`}
                    />
                    <span className="text-[11px] text-[#64748b]">
                      Auto-routes US (charlielingan-20) &amp; ES (charlielingan-21)
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </section>
        )}

        {/* Core Editorial Sections (H2/H3, Data Tables, Expert Callouts) */}
        <div className="mt-10 space-y-8">
          {article.sections.map((sec, idx) => {
            const secId = sec.id || slugifyHeading(sec.heading);
            return (
              <section key={secId} id={secId}>
                <h2 className="font-display text-2xl font-extrabold text-[#0a1824]">
                  {sec.heading}
                </h2>
                <div className="mt-3 space-y-3.5 text-sm leading-relaxed text-[#253746] sm:text-base">
                  {sec.paragraphs.map((p, pIdx) => (
                    <p key={pIdx}>{p}</p>
                  ))}
                </div>

                {sec.bullets && sec.bullets.length > 0 && (
                  <ul className="mt-4 space-y-2 rounded-2xl border border-[#d6e2ec] bg-white p-4 text-sm text-[#1e3448]">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <span className="mt-0.5 font-bold text-[#0284c7]">▸</span>
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {sec.table && (
                  <div className="mt-5 overflow-x-auto rounded-2xl border border-[#d6e2ec] bg-white shadow-xs">
                    {sec.table.caption && (
                      <div className="border-b border-[#e2e8f0] bg-[#f8fafc] px-4 py-2 text-xs font-bold text-[#0a1824]">
                        {sec.table.caption}
                      </div>
                    )}
                    <table className="w-full border-collapse text-left text-xs sm:text-sm">
                      <thead className="bg-[#0f2537] text-white">
                        <tr>
                          {sec.table.headers.map((h) => (
                            <th key={h} className="px-3.5 py-2.5 font-bold">
                              {h}
                            </th>
                          ))}
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#e2e8f0]">
                        {sec.table.rows.map((r, rIdx) => (
                          <tr key={rIdx} className={rIdx % 2 === 0 ? "bg-white" : "bg-[#f8fafc]"}>
                            {r.map((cell, cIdx) => (
                              <td
                                key={cIdx}
                                className={`px-3.5 py-2.5 ${
                                  cIdx === 0 ? "font-semibold text-[#0a1824]" : "text-[#334155]"
                                }`}
                              >
                                {cell}
                              </td>
                            ))}
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}

                {sec.callout && (
                  <div className="mt-5 rounded-2xl border border-[#bae6fd] bg-[#f0f9ff] p-4 text-xs leading-relaxed text-[#0c4a6e] sm:text-sm">
                    <div className="font-display font-bold text-[#0369a1]">{sec.callout.title}</div>
                    <p className="mt-1">{sec.callout.body}</p>
                  </div>
                )}

                {/* Contextual Amazon Product Card injected naturally mid-article on ALL pages */}
                {idx === 1 && <AmazonProductCard product={clusterProduct} />}
              </section>
            );
          })}
        </div>

        {/* Fallback Amazon Card if fewer than 2 sections */}
        {article.sections.length < 2 && <AmazonProductCard product={clusterProduct} />}

        {/* Transactional Buyer's Guide Criteria Section (~250 words) */}
        {isTransactional && article.buyersGuide && (
          <section
            id="buyers-guide"
            className="mt-10 rounded-3xl border border-[#cbdce8] bg-white p-6 shadow-xs sm:p-7"
          >
            <h2 className="font-display text-2xl font-extrabold text-[#0a1824]">
              {article.buyersGuide.heading}
            </h2>
            <div className="mt-3 space-y-3 text-sm leading-relaxed text-[#253746] sm:text-base">
              {article.buyersGuide.paragraphs.map((p, idx) => (
                <p key={idx}>{p}</p>
              ))}
            </div>
            {article.buyersGuide.checklist && article.buyersGuide.checklist.length > 0 && (
              <ul className="mt-4 grid gap-2 text-xs font-medium text-[#0a1824] sm:grid-cols-2 sm:text-sm">
                {article.buyersGuide.checklist.map((c) => (
                  <li
                    key={c}
                    className="flex items-start gap-2 rounded-xl bg-[#f6f8fa] px-3 py-2"
                  >
                    <span className="font-bold text-[#10b981]">✓</span>
                    <span>{c}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        )}

        {/* Interactive Calculator CTA Banner */}
        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#0a1824] p-5 text-white">
          <div>
            <p className="font-display text-base font-extrabold">
              Verify Your Exact Centimeter Fit Across 4 Brand Charts
            </p>
            <p className="mt-1 text-xs text-slate-300">
              Plug your height, kayak width, seat height, and stroke angle into our interactive
              Paddle Selector.
            </p>
          </div>
          <Link href="/#selector" data-magnetic className="btn btn-teal text-xs">
            Open Paddle Selector →
          </Link>
        </div>

        {/* FAQs Accordion */}
        {article.faqs && article.faqs.length > 0 && (
          <section id="faqs" className="mt-10">
            <h2 className="font-display text-2xl font-extrabold text-[#0a1824]">
              Frequently Asked Questions
            </h2>
            <div className="mt-4 space-y-3">
              {article.faqs.map((faq) => (
                <details
                  key={faq.question}
                  className="group rounded-2xl border border-[#d6e2ec] bg-white p-4 open:border-[#0284c7]"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between font-display text-sm font-bold text-[#0a1824] sm:text-base">
                    <span>{faq.question}</span>
                    <span className="ml-3 text-[#0284c7] transition-transform group-open:rotate-45">
                      +
                    </span>
                  </summary>
                  <p className="mt-2.5 text-xs leading-relaxed text-[#334155] sm:text-sm">
                    {faq.answer}
                  </p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* E-E-A-T Editorial Author & Verification Box */}
        <section className="mt-10 rounded-2xl border border-[#d6e2ec] bg-white p-5 text-xs text-[#4b5d6c]">
          <div className="font-display text-sm font-extrabold text-[#0a1824]">
            About the {SITE_NAME} Paddle Fit Editorial Team
          </div>
          <p className="mt-1.5 leading-relaxed">
            Every sizing chart and product recommendation on {SITE_DOMAIN} is verified against
            published manufacturer geometry from Werner Paddles, Aqua Bound, Bending Branches,
            Carlisle, and NRS, factoring in real seat-frame elevation and inflatable tube offsets.{" "}
            <Link href="/about/#methodology" className="font-semibold text-[#0284c7] underline">
              Read our full evaluation methodology
            </Link>
            .
          </p>
        </section>

        {/* Related Cluster Guides (Zero Orphan Pages Interlinking) */}
        {relatedArticles.length > 0 && (
          <section className="mt-10 border-t border-[#d6e2ec] pt-8">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-display text-xl font-extrabold text-[#0a1824]">
                Related {cluster?.shortName || "Paddle Sizing"} Guides
              </h2>
              <Link
                href={`/category/${article.cluster}/`}
                className="text-xs font-bold text-[#0284c7] hover:underline"
              >
                View full cluster →
              </Link>
            </div>
            <div className="mt-4 grid gap-4 sm:grid-cols-2">
              {relatedArticles.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/${rel.slug}/`}
                  className="card spot flex flex-col p-4 no-underline"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#0284c7]">
                    {rel.type === "transactional" ? "Buying Comparison" : "Sizing Guide"}
                  </span>
                  <h3 className="mt-1 font-display text-sm font-bold text-[#0a1824]">
                    {rel.title}
                  </h3>
                  <p className="mt-1.5 line-clamp-2 text-xs text-[#4b5d6c]">
                    {rel.metaDescription}
                  </p>
                </Link>
              ))}
            </div>
          </section>
        )}
      </article>
    </>
  );
}
