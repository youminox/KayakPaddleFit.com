import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service governing access to ${SITE_DOMAIN}, owned by ${LEGAL_OWNER.name}.`,
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
};

export default function TermsOfServicePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <span className="eyebrow">Legal · Terms of Use</span>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#0a1824] sm:text-4xl">
        Terms of Service
      </h1>
      <p className="mt-2 text-xs text-[#4b5d6c]">Last updated: December 10, 2026</p>

      <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#253746]">
        <p>
          By accessing <strong>{SITE_DOMAIN}</strong> ({SITE_URL}), operated by{" "}
          <strong>{LEGAL_OWNER.name}</strong>, domiciled in {LEGAL_OWNER.location} (email:{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0284c7] underline">
            {LEGAL_OWNER.email}
          </a>
          ), you agree to these Terms of Service.
        </p>

        <h2 className="font-display text-xl font-bold text-[#0a1824]">
          1. Informational &amp; Sizing Reference Purpose
        </h2>
        <p>
          All paddle length calculations, manufacturer chart comparisons, and gear reviews on{" "}
          {SITE_DOMAIN} are provided for general educational and buying-guidance purposes. Always
          confirm final hull dimensions, ferrule specifications, and on-water safety equipment
          (including a properly fitted PFD) with the manufacturer before launching.
        </p>

        <h2 className="font-display text-xl font-bold text-[#0a1824]">
          2. Third-Party Retailers &amp; Pricing
        </h2>
        <p>
          Product pricing, shaft length availability, and shipping terms on Amazon.com or Amazon.es
          change frequently. {SITE_DOMAIN} does not sell gear directly and is not responsible for
          third-party retailer fulfillment, warranties, or return policies.
        </p>

        <h2 className="font-display text-xl font-bold text-[#0a1824]">3. Intellectual Property</h2>
        <p>
          All original sizing calculators, written guides, SVG diagrams, and editorial tables on{" "}
          {SITE_DOMAIN} belong to {LEGAL_OWNER.name}. Manufacturer names (such as Werner, Aqua
          Bound, Bending Branches, Carlisle, Old Town, Hobie, Pelican, Perception, Intex, and Sea
          Eagle) are trademarks of their respective owners used strictly for factual fit
          identification.
        </p>
      </div>
    </div>
  );
}
