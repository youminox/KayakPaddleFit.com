import Link from "next/link";
import { CLUSTERS, LEGAL_OWNER, SITE_DOMAIN } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="mt-20 border-t border-[#1c3347] bg-[#0a1824] text-slate-300">
      <div className="wrap py-14">
        <div className="grid gap-10 md:grid-cols-[1.2fr_1fr_1fr]">
          <div>
            <p className="font-display text-lg font-extrabold text-white">{SITE_DOMAIN}</p>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Precision kayak paddle sizing guides backed by Werner, Aqua Bound, Bending Branches,
              Carlisle, and NRS manufacturer charts—built for recreational, elevated-seat fishing,
              inflatable, and sea-touring kayaks.
            </p>
            <p className="mt-4 text-[11px] leading-relaxed text-slate-400">
              As an Amazon Associate ({SITE_DOMAIN} participates in the Amazon Services LLC
              Associates Program and Amazon EU Associates Programme), we earn from qualifying
              purchases at no extra cost to you.
            </p>
            <p className="mt-3 text-[11px] text-slate-400">
              Operated by <strong className="text-slate-200">{LEGAL_OWNER.name}</strong> ·{" "}
              {LEGAL_OWNER.location} ·{" "}
              <a href={`mailto:${LEGAL_OWNER.email}`} className="text-[#38bdf8] hover:underline">
                {LEGAL_OWNER.email}
              </a>
            </p>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-white">
              Sizing &amp; Paddle Silos
            </h3>
            <ul className="mt-3 space-y-1.5 text-xs">
              {CLUSTERS.slice(0, 6).map((c) => (
                <li key={c.id}>
                  <Link href={`/category/${c.id}/`} className="hover:text-[#38bdf8]">
                    {c.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-xs font-bold uppercase tracking-wider text-white">
              More Guides &amp; Trust Policies
            </h3>
            <ul className="mt-3 space-y-1.5 text-xs">
              {CLUSTERS.slice(6).map((c) => (
                <li key={c.id}>
                  <Link href={`/category/${c.id}/`} className="hover:text-[#38bdf8]">
                    {c.shortName}
                  </Link>
                </li>
              ))}
              <li className="pt-2">
                <Link href="/guides/" className="font-semibold text-[#38bdf8] hover:underline">
                  Complete Directory (2,500 Guides)
                </Link>
              </li>
              <li>
                <Link href="/about/" className="hover:text-white">
                  About Us &amp; Testing Methodology
                </Link>
              </li>
              <li>
                <Link href="/affiliate-disclosure/" className="hover:text-white">
                  Amazon Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link href="/privacy-policy/" className="hover:text-white">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms-of-service/" className="hover:text-white">
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link href="/contact/" className="hover:text-white">
                  Legal Notice &amp; Contact
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-6 text-[11px] text-slate-400">
          <span>
            © {new Date().getFullYear()} {SITE_DOMAIN} · Owned by {LEGAL_OWNER.name} ({LEGAL_OWNER.location})
          </span>
          <span>100% Independent Sizing Charts · Amazon US &amp; Spain Verified Links</span>
        </div>
      </div>
    </footer>
  );
}
