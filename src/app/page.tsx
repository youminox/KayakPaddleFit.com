import Link from "next/link";
import KayakPaddleSelector from "@/components/KayakPaddleSelector";
import KayakMeasureDiagram from "@/components/KayakMeasureDiagram";
import SplitHeading from "@/components/SplitHeading";
import AmazonProductCard from "@/components/AmazonProductCard";
import { KAYAK_PADDLE_CATALOG } from "@/lib/amazon";
import {
  getAllArticleIndex,
  getFeaturedInformationalArticles,
  getFeaturedTransactionalArticlesWithImages,
} from "@/lib/articles";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

const TICKER_ROW_1 = [
  "Werner Camano · 210–240 cm Low-Angle Benchmark",
  "Bending Branches Angler Ace Plus · 240–255 cm Elevated Seat",
  "Aqua Bound Manta Ray Versa-Lok · +15 cm Telescoping Carbon",
  "Aqua Bound Sting Ray Hybrid · 30.5 oz Rec Touring",
  "Carlisle Magic Plus · 220 / 230 / 240 cm Value Fiberglass",
  "4-Piece Inflatable Travel Paddles · 230–250 cm Wide Tube Fit",
  "Werner Shuna · 205–215 cm High-Angle Power Blade",
];

const TICKER_ROW_2 = [
  "Height × Kayak Beam × Seat Elevation × Stroke Angle",
  "Elevated Fishing Frame Seats Add +5 cm to +15 cm",
  "High-Angle Strokes Subtract 10 cm vs Low-Angle Cruising",
  "Inflatable 7\"–9\" Side Chambers Require Extra Reach",
  "Adjustable Telescoping vs 2-Piece vs 4-Piece vs Fixed Carbon",
  "Manufacturer-Verified Sizing Charts in Centimeters & Inches",
];

const HOME_FAQS = [
  {
    q: "How do I choose the right kayak paddle length for my height and kayak width?",
    a: "Cross-reference four variables: your height, your kayak's widest beam width, your seat elevation above the hull floor, and your paddling angle. For a standard 5'9\" (175 cm) paddler using a relaxed low-angle stroke in a 29-inch recreational kayak, 220–230 cm fits cleanly. Moving into a 34-inch fishing kayak with an elevated frame seat shifts the ideal length to 250–260 cm.",
  },
  {
    q: "Why does an elevated fishing kayak seat change paddle length so much?",
    a: "Modern lawn-chair and 360-degree stadium fishing seats raise your torso 5 to 9 inches higher above the waterline than a molded sit-in seat. That added vertical distance forces a standard 230 cm paddle to skim the surface or bang your knuckles on the gunwales unless you add +10 to +15 cm—or switch to a +15 cm telescoping ferrule (such as 240–255 cm).",
  },
  {
    q: "Should I buy an adjustable-length, 4-piece breakdown, or fixed-length kayak paddle?",
    a: "Choose an adjustable telescoping paddle (+15 cm Versa-Lok or Plus ferrule) if you own a high/low fishing seat or share paddles across multiple kayaks. Choose a 4-piece breakdown paddle if you travel with an inflatable or folding kayak that packs into a duffel. Choose a fixed 2-piece carbon or fiberglass paddle when low swing weight and zero ferrule flex matter most for long-distance touring.",
  },
  {
    q: "How does paddling style (low-angle vs high-angle) affect length?",
    a: "Low-angle cruising keeps the shaft horizontal near hip height and reaches farther out from the hull, requiring a longer paddle (typically 220–240 cm) with slender blades. High-angle paddling lifts your top hand toward eye level and plants the blade almost vertically beside the cockpit, allowing a 10 cm shorter shaft (205–220 cm) with wider power blades.",
  },
];

export default function HomePage() {
  const allArticles = getAllArticleIndex();
  // STRICT RULE: ONLY transactional articles with verified local .webp < 100 KB images
  const photoComparisons = getFeaturedTransactionalArticlesWithImages(20);
  const featuredInfo = getFeaturedInformationalArticles(6);

  const clusterCounts = new Map<string, { trans: number; info: number }>();
  for (const a of allArticles) {
    const cur = clusterCounts.get(a.cluster) || { trans: 0, info: 0 };
    if (a.type === "transactional") cur.trans++;
    else cur.info++;
    clusterCounts.set(a.cluster, cur);
  }

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: SITE_DOMAIN,
    url: `${SITE_URL}/`,
    description:
      "Choose your exact kayak paddle length from paddler height, kayak width, seat height, and paddling style backed by manufacturer sizing tables.",
  };

  const orgJsonLd = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: `${SITE_URL}/`,
    email: LEGAL_OWNER.email,
  };

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: HOME_FAQS.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  return (
    <div>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* 1. HERO AURORA + INTERACTIVE KAYAK PADDLE LENGTH SELECTOR (prunex1.com 60fps Engine) */}
      <section className="hero pb-16 pt-12 sm:pt-16">
        <div className="hero-aurora" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />

        <div className="wrap relative z-10">
          <div className="mx-auto max-w-4xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-xs font-semibold text-[#7dd3fc]">
              <span className="h-2 w-2 rounded-full bg-[#10b981]" />
              Werner · Aqua Bound · Bending Branches · Carlisle Manufacturer Charts
            </span>
            <h1 className="mt-5 font-display text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl">
              Find Your Exact Kayak Paddle Length.{" "}
              <span className="text-gradient">Zero Guesswork on the Water.</span>
            </h1>
            <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Dial in your exact length in centimeters from your height, kayak beam width, seat
              elevation, and paddling angle—with presets for recreational, elevated-seat fishing,
              inflatable, and touring kayaks.
            </p>
          </div>

          <div className="mt-9">
            <KayakPaddleSelector />
          </div>

          {/* Precision Metrics Strip */}
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-4">
            {[
              { stat: "1,000 Reviews", label: "Adjustable, 4-Piece & Fixed Paddles" },
              { stat: "1,500 Guides", label: "Measuring & Seat-Height Math" },
              { stat: "4 Brand Charts", label: "Werner, Aqua Bound, BB & Carlisle" },
              { stat: "10 Silos", label: "Rec, Fishing, Inflatable & Touring" },
            ].map((m) => (
              <div
                key={m.label}
                data-reveal
                className="rounded-2xl border border-white/12 bg-white/8 p-4 text-center"
              >
                <div className="font-display text-2xl font-extrabold text-white">{m.stat}</div>
                <div className="mt-1 text-xs font-medium text-slate-300">{m.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. DUAL MARQUEE TICKER (Adapted directly from prunex1.com) */}
      <div className="border-b border-[#d6e2ec] bg-white py-5">
        <div className="marquee">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track font-display text-base font-bold text-[#0a1824]/85"
              aria-hidden={k === 1}
            >
              {TICKER_ROW_1.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-2.5 w-2.5 rotate-45 rounded-[2px] bg-gradient-to-br from-[#10b981] to-[#0284c7]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
        <div className="marquee reverse mt-3" aria-hidden="true">
          {[0, 1].map((k) => (
            <div
              key={k}
              className="marquee-track text-xs font-semibold uppercase tracking-[0.14em] text-[#0369a1]"
            >
              {TICKER_ROW_2.map((t) => (
                <span key={t} className="flex items-center gap-3 whitespace-nowrap">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ea580c]" />
                  {t}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. MANDATORY HOME VISUAL SECTION: ONLY TRANSACTIONAL ARTICLES WITH VERIFIED <100 KB WEBP PHOTOS */}
      {photoComparisons.length > 0 && (
        <section id="featured-reviews" className="wrap py-16">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="eyebrow">Featured Fit-Verified Paddle Comparisons</span>
              <SplitHeading
                text="Top Kayak Paddle Buying Guides"
                accent={{ text: "Matched to Every Hull & Seat", className: "text-[#0284c7]" }}
                className="mt-2 font-display text-3xl font-extrabold text-[#0a1824] sm:text-4xl"
              />
              <p className="mt-2 max-w-2xl text-sm text-[#4b5d6c]">
                Our flagship comparisons across recreational, fishing, inflatable, touring, and
                telescoping paddles—each verified by swing weight, ferrule rigidity, and exact length
                tables.
              </p>
            </div>
            <Link href="/guides/" data-magnetic className="btn btn-ghost text-xs">
              Browse All 1,000 Paddle Reviews →
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {photoComparisons.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.slug}/`}
                data-reveal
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
                <div className="flex flex-1 flex-col p-4">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#059669]">
                    ✓ Manufacturer-Chart Comparison
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-bold leading-snug text-[#0a1824] group-hover:text-[#0284c7]">
                    {art.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#4b5d6c]">
                    {art.metaDescription}
                  </p>
                  <div className="mt-auto pt-3 text-xs font-bold text-[#0a1824] group-hover:text-[#ea580c]">
                    Compare weights &amp; lengths →
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 4. WHY SEAT HEIGHT & HULL BEAM CHANGE YOUR PADDLE LENGTH (SVG DIAGRAM) */}
      <section className="border-y border-[#d6e2ec] bg-white py-16">
        <div className="wrap grid items-center gap-10 lg:grid-cols-[0.95fr_1.15fr]">
          <div>
            <span className="eyebrow">Real Sizing Physics</span>
            <SplitHeading
              text="Why an Elevated Seat Adds"
              accent={{ text: "+10 to +15 cm of Shaft Length", className: "text-[#ea580c]" }}
              className="mt-2 font-display text-3xl font-extrabold text-[#0a1824] sm:text-4xl"
            />
            <p className="mt-4 text-sm leading-relaxed text-[#4b5d6c] sm:text-base">
              Most generic sizing charts only ask for paddler height and kayak width—ignoring that
              modern fishing and sit-on-top kayaks seat you 6 to 9 inches above the hull floor, while
              inflatable kayaks add bulky 8-inch side tubes outside your hips.
            </p>
            <ul className="mt-4 space-y-2 text-xs font-medium text-[#1e3448] sm:text-sm">
              <li>• Recreational sit-in (28&quot;–30&quot;, low floor seat): 220–230 cm sweet spot</li>
              <li>• Elevated fishing frame seat (33&quot;–36&quot;, high mode): 250–260 cm or +15 cm telescoping</li>
              <li>• Wide inflatable side chambers (34&quot;–36&quot; outer beam): 230–250 cm 4-piece travel fit</li>
              <li>• High-angle steep stroke: drop 10 cm vs low-angle cruising for crisp cadence</li>
            </ul>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/category/fishing-kayak-elevated-seat-paddles/"
                data-magnetic
                className="btn btn-teal text-xs"
              >
                Elevated-Seat Guides →
              </Link>
              <Link
                href="/category/kayak-measurement-ergonomics-accessories-care/"
                className="btn btn-ghost text-xs"
              >
                How to Measure Your Kayak
              </Link>
            </div>
          </div>
          <div data-reveal>
            <KayakMeasureDiagram />
          </div>
        </div>
      </section>

      {/* 5. ALL 10 INDEXABLE SILO HUBS (<= 2 CLICKS TO ALL 2,500 ARTICLES) */}
      <section className="wrap py-16">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <span className="eyebrow">10 Complete Sizing &amp; Buying Silos</span>
            <SplitHeading
              text="Explore Every Kayak Type,"
              accent={{ text: "Material & Manufacturer Chart", className: "text-[#0284c7]" }}
              className="mt-2 font-display text-3xl font-extrabold text-[#0a1824] sm:text-4xl"
            />
          </div>
          <Link href="/guides/" className="btn btn-ghost text-xs">
            Full 2,500-Guide Index →
          </Link>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {CLUSTERS.map((cluster) => {
            const counts = clusterCounts.get(cluster.id) || { trans: 0, info: 0 };
            return (
              <Link
                key={cluster.id}
                href={`/category/${cluster.id}/`}
                data-reveal
                className="card spot flex flex-col p-5 no-underline"
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-[#0284c7]">
                  {cluster.eyebrow}
                </span>
                <h3 className="mt-2 font-display text-base font-extrabold text-[#0a1824]">
                  {cluster.shortName}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-[#4b5d6c]">
                  {cluster.description}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-[#e2e8f0] pt-3 font-mono text-[11px] font-semibold text-[#0f2537]">
                  <span>{counts.trans + counts.info} guides</span>
                  <span className="text-[#ea580c]">Open →</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 6. FEATURED INFORMATIONAL MEASUREMENT GUIDES (NO IMAGES — CLEAN TYPOGRAPHIC CARDS) */}
      {featuredInfo.length > 0 && (
        <section className="border-t border-[#d6e2ec] bg-white py-16">
          <div className="wrap">
            <span className="eyebrow">Measurement &amp; Sizing Mechanics</span>
            <SplitHeading
              text="Essential How-To Measuring"
              accent={{ text: "& Sizing Guides", className: "text-[#0284c7]" }}
              className="mt-2 font-display text-3xl font-extrabold text-[#0a1824] sm:text-4xl"
            />
            <div className="mt-7 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {featuredInfo.map((art) => (
                <Link
                  key={art.slug}
                  href={`/${art.slug}/`}
                  data-reveal
                  className="card spot flex flex-col p-5 no-underline"
                >
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#059669]">
                    Technical Sizing Guide · {art.wordCount} words
                  </span>
                  <h3 className="mt-1.5 font-display text-base font-bold text-[#0a1824]">
                    {art.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs text-[#4b5d6c]">{art.metaDescription}</p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 7. QUICK AMAZON TOP-PICK BENCHMARK CARDS */}
      <section className="wrap py-12">
        <span className="eyebrow">Editor Benchmark Paddles</span>
        <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0a1824] sm:text-3xl">
          Top-Verified Paddles Across Recreational, Elevated-Seat Fishing &amp; Inflatable Setups
        </h2>
        <div className="mt-4">
          <AmazonProductCard product={KAYAK_PADDLE_CATALOG.BENDING_BRANCHES_ANGLER_ACE} />
          <AmazonProductCard product={KAYAK_PADDLE_CATALOG.AQUA_BOUND_STING_RAY_HYBRID} />
          <AmazonProductCard product={KAYAK_PADDLE_CATALOG.AQUA_BOUND_MANTA_RAY_4PC} />
        </div>
      </section>

      {/* 8. HOME FAQ ACCORDION */}
      <section className="wrap pb-10 pt-6">
        <span className="eyebrow">Common Paddle Fit Questions</span>
        <h2 className="mt-2 font-display text-2xl font-extrabold text-[#0a1824] sm:text-3xl">
          Kayak Paddle Sizing FAQs
        </h2>
        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {HOME_FAQS.map((f) => (
            <details
              key={f.q}
              className="group rounded-2xl border border-[#d6e2ec] bg-white p-5 open:border-[#0284c7]"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between font-display text-sm font-bold text-[#0a1824]">
                <span>{f.q}</span>
                <span className="ml-3 text-[#0284c7] transition-transform group-open:rotate-45">
                  +
                </span>
              </summary>
              <p className="mt-2.5 text-xs leading-relaxed text-[#4b5d6c]">{f.a}</p>
            </details>
          ))}
        </div>
      </section>
    </div>
  );
}
