import type { Metadata } from "next";
import { LEGAL_OWNER, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Legal Notice & Contact",
  description: `Official owner identification and contact details for ${SITE_DOMAIN} — ${LEGAL_OWNER.name}, ${LEGAL_OWNER.location}.`,
  alternates: { canonical: `${SITE_URL}/contact/` },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <span className="eyebrow">Legal Notice &amp; Direct Contact</span>
      <h1 className="mt-2 font-display text-3xl font-extrabold text-[#0a1824] sm:text-4xl">
        Legal Notice &amp; Contact
      </h1>

      <div className="mt-6 rounded-2xl border border-[#d6e2ec] bg-white p-6 text-sm text-[#253746] shadow-xs">
        <h2 className="font-display text-lg font-extrabold text-[#0a1824]">
          Website Ownership &amp; Publisher Details
        </h2>
        <dl className="mt-4 space-y-2.5">
          <div>
            <dt className="text-xs font-bold uppercase tracking-wider text-[#4b5d6c]">Domain</dt>
            <dd className="font-semibold text-[#0a1824]">{SITE_DOMAIN}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-wider text-[#4b5d6c]">Owner / Publisher</dt>
            <dd className="font-semibold text-[#0a1824]">{LEGAL_OWNER.name}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-wider text-[#4b5d6c]">Domicile</dt>
            <dd className="font-semibold text-[#0a1824]">{LEGAL_OWNER.location}</dd>
          </div>
          <div>
            <dt className="text-xs font-bold uppercase tracking-wider text-[#4b5d6c]">Official Email</dt>
            <dd>
              <a
                href={`mailto:${LEGAL_OWNER.email}`}
                className="font-semibold text-[#0284c7] underline"
              >
                {LEGAL_OWNER.email}
              </a>
            </dd>
          </div>
        </dl>
      </div>

      <p className="mt-6 text-sm leading-relaxed text-[#253746]">
        Need a specific kayak model added to our sizing database, spotted a manufacturer spec update,
        or have a legal or privacy inquiry? Send us an email at{" "}
        <a href={`mailto:${LEGAL_OWNER.email}`} className="font-semibold text-[#0284c7] underline">
          {LEGAL_OWNER.email}
        </a>{" "}
        and include your kayak model, widest hull beam in inches, and seat height so we can assist
        promptly.
      </p>
    </div>
  );
}
