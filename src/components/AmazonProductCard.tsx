import type { AmazonPaddleRecommendation } from "@/lib/amazon";
import AmazonButton from "@/components/AmazonButton";

interface AmazonProductCardProps {
  product: AmazonPaddleRecommendation;
  compact?: boolean;
}

export default function AmazonProductCard({
  product,
  compact = false,
}: AmazonProductCardProps) {
  return (
    <aside className="card spot my-6 border-[#cbdce8] bg-white p-5 sm:p-6">
      <div className="relative z-10 flex flex-wrap items-start justify-between gap-4">
        <div className="max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-bold">
            <span className="rounded-full bg-[#e0f2fe] px-2.5 py-0.5 text-[#0369a1]">
              {product.badge}
            </span>
            <span className="rounded-full bg-[#d1fae5] px-2.5 py-0.5 text-[#065f46]">
              {product.fitCategory}
            </span>
            <span className="font-mono text-[#4b5d6c]">{product.priceRange}</span>
          </div>
          <h3 className="mt-2 font-display text-lg font-extrabold text-[#0a1824] sm:text-xl">
            {product.title}
          </h3>
          <p className="mt-1 text-xs leading-relaxed text-[#4b5d6c] sm:text-sm">
            {product.subtitle}
          </p>
          <p className="mt-2 inline-block rounded-lg bg-[#f1f5f9] px-2.5 py-1 font-mono text-[11px] font-semibold text-[#0f2537]">
            {product.specSummary}
          </p>
          {!compact && (
            <ul className="mt-3 space-y-1.5 text-xs text-[#253746] sm:text-sm">
              {product.features.map((f) => (
                <li key={f} className="flex items-start gap-2">
                  <span className="mt-0.5 font-bold text-[#10b981]">✓</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          )}
        </div>

        <div className="flex flex-col items-start gap-2 sm:items-end">
          <AmazonButton
            queryUS={product.queryUS}
            queryES={product.queryES}
            asinUS={product.asinUS}
            asinES={product.asinES}
            label={product.ctaLabel}
          />
          <span className="text-[10px] text-[#64748b]">
            Affiliate link · Auto-routes US (.com) &amp; Spain (.es)
          </span>
        </div>
      </div>
    </aside>
  );
}
