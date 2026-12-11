import type { Metadata } from "next";
import Link from "next/link";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us & Kayak Paddle Evaluation Methodology",
  description: `Learn how ${SITE_DOMAIN} calculates kayak paddle lengths using Werner, Aqua Bound, Bending Branches, and Carlisle manufacturer sizing charts.`,
  alternates: { canonical: `${SITE_URL}/about/` },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <span className="eyebrow">E-E-A-T · Editorial Transparency</span>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#0a1824] sm:text-4xl">
        About {SITE_DOMAIN}
      </h1>
      <p className="mt-4 text-sm leading-relaxed text-[#253746] sm:text-base">
        {SITE_DOMAIN} is an independent watersports sizing reference operated by{" "}
        <strong>{LEGAL_OWNER.name}</strong> ({LEGAL_OWNER.location}). We created {SITE_NAME} to
        solve one recurring buyer problem: generic paddle-length charts ignore elevated fishing
        frame seats, thick inflatable kayak side tubes, and the 10 cm difference between low-angle
        cruising and high-angle power strokes.
      </p>

      <section id="methodology" className="mt-8 rounded-2xl border border-[#d6e2ec] bg-white p-6">
        <h2 className="font-display text-2xl font-extrabold text-[#0a1824]">
          How We Research &amp; Evaluate Kayak Paddles
        </h2>
        <ol className="mt-4 space-y-3 text-sm leading-relaxed text-[#253746]">
          <li>
            <strong>1. Manufacturer Sizing Table Verification:</strong> Every recommended length in
            centimeters is cross-referenced against published sizing matrices from Werner Paddles,
            Aqua Bound, Bending Branches, Carlisle, and NRS.
          </li>
          <li>
            <strong>2. Four-Factor Fit Geometry:</strong> Rather than relying on height and hull
            width alone, we model paddler height (and torso proportion), maximum hull beam (including
            7&quot;–9&quot; inflatable side chambers), seat height above deck (+5 to +15 cm on
            elevated stadium or 360° angler seats), and stroke angle (-10 cm for high-angle strokes).
          </li>
          <li>
            <strong>3. Swing Weight, Blade Area &amp; Ferrule Rigidity:</strong> Commercial paddle
            comparisons prioritize total weight in ounces/grams, blade surface area (sq in / cm²),
            dihedral stability against flutter, and ferrule play across adjustable telescoping
            (+15 cm), 2-piece, 4-piece travel, and fixed shafts.
          </li>
          <li>
            <strong>4. Honest Pros, Cons &amp; Commercial Independence:</strong> We never invent
            star ratings or fake reviews. Affiliate commissions never dictate whether a budget
            fiberglass shaft outperforms a pricier carbon-nylon option for a given paddler.
          </li>
        </ol>
      </section>

      <section className="mt-8 text-sm text-[#253746]">
        <h2 className="font-display text-xl font-extrabold text-[#0a1824]">Ownership &amp; Contact</h2>
        <p className="mt-2">
          {SITE_DOMAIN} is owned and published by <strong>{LEGAL_OWNER.name}</strong>, domiciled in{" "}
          {LEGAL_OWNER.location}. For sizing table corrections, manufacturer specification updates,
          or editorial inquiries, email{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0284c7] underline">
            {LEGAL_OWNER.email}
          </a>{" "}
          or visit our{" "}
          <Link href="/contact/" className="font-semibold text-[#0284c7] underline">
            Legal Notice &amp; Contact page
          </Link>
          .
        </p>
      </section>
    </div>
  );
}
