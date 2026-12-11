import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_DOMAIN}, operated by ${LEGAL_OWNER.name} (${LEGAL_OWNER.location}).`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <span className="eyebrow">Legal · Data &amp; Cookies</span>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#0a1824] sm:text-4xl">
        Privacy Policy
      </h1>
      <p className="mt-2 text-xs text-[#4b5d6c]">Last updated: December 10, 2026</p>

      <div className="mt-6 space-y-5 text-sm leading-relaxed text-[#253746]">
        <p>
          This Privacy Policy explains how <strong>{SITE_DOMAIN}</strong>, owned and operated by{" "}
          <strong>{LEGAL_OWNER.name}</strong>, domiciled in {LEGAL_OWNER.location} (contact email:{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0284c7] underline">
            {LEGAL_OWNER.email}
          </a>
          ), collects, uses, and protects information when you visit {SITE_URL}.
        </p>

        <h2 className="font-display text-xl font-bold text-[#0a1824]">1. Information We Collect</h2>
        <p>
          You can use our interactive Kayak Paddle Length Selector and read all 2,500 sizing guides
          without creating an account. If you interact with our optional AI Paddle Fit Chat Widget,
          your chat messages, a random browser visitor identifier stored locally in your browser, and
          the current page URL are stored in our secure Supabase backend to deliver sizing answers
          and improve recommendation accuracy.
        </p>

        <h2 className="font-display text-xl font-bold text-[#0a1824]">
          2. Advertising (Google AdSense) &amp; Affiliate Links (Amazon Associates)
        </h2>
        <p>
          {SITE_DOMAIN} displays contextual advertisements served by Google AdSense. Google and its
          partners may use cookies to serve ads based on your visits to this and other websites. You
          may opt out of personalized advertising through Google Ads Settings. Outbound product links
          point to Amazon.com (USA) or Amazon.es (Spain) using client-side timezone/locale detection;
          Amazon applies its own privacy policy once you leave our domain.
        </p>

        <h2 className="font-display text-xl font-bold text-[#0a1824]">3. Your Privacy Rights</h2>
        <p>
          You may request access to, correction of, or deletion of any chat log or personal
          communication associated with your browser identifier or email address by contacting{" "}
          <strong>{LEGAL_OWNER.name}</strong> at{" "}
          <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0284c7] underline">
            {LEGAL_OWNER.email}
          </a>
          .
        </p>
      </div>
    </div>
  );
}
