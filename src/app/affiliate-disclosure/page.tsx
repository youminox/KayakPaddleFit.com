import type { Metadata } from "next";
import { AMAZON_TAG_ES, AMAZON_TAG_US } from "@/lib/amazon";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Amazon Affiliate Disclosure",
  description: `FTC and Amazon Associates Affiliate Disclosure for ${SITE_DOMAIN} (${AMAZON_TAG_US} / ${AMAZON_TAG_ES}).`,
  alternates: { canonical: `${SITE_URL}/affiliate-disclosure/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <span className="eyebrow">FTC &amp; Amazon Associates Compliance</span>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#0a1824] sm:text-4xl">
        Amazon Affiliate Disclosure
      </h1>

      <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#253746]">
        <div className="rounded-2xl border-l-4 border-[#ea580c] bg-white p-5 shadow-xs">
          <p className="font-semibold text-[#0a1824]">
            As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.
          </p>
        </div>

        <p>
          <strong>{SITE_DOMAIN}</strong>, owned and operated by{" "}
          <strong>{LEGAL_OWNER.name}</strong> (domiciled in {LEGAL_OWNER.location}, email:{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0284c7] underline">
            {LEGAL_OWNER.email}
          </a>
          ), participates in the Amazon Services LLC Associates Program (USA store:{" "}
          <code>amazon.com</code>, tracking ID <code>{AMAZON_TAG_US}</code>) and the Amazon EU
          Associates Programme (Spain store: <code>amazon.es</code>, tracking ID{" "}
          <code>{AMAZON_TAG_ES}</code>).
        </p>

        <p>
          When you click a product button or contextual Amazon card on {SITE_DOMAIN} (marked with{" "}
          <code>rel=&quot;nofollow sponsored&quot;</code>) and complete a qualifying purchase on
          Amazon, we may receive a small referral commission at <strong>zero extra cost</strong> to
          you. This revenue supports our free interactive Kayak Paddle Length Selector, sizing table
          maintenance, and hosting infrastructure.
        </p>

        <p>
          Amazon and the Amazon logo are trademarks of Amazon.com, Inc. or its affiliates.
          Commissions never influence which paddle lengths, ferrule systems, or shaft materials we
          recommend for your kayak width and seat height.
        </p>
      </div>
    </div>
  );
}
