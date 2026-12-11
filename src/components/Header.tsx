import Link from "next/link";
import { SITE_DOMAIN } from "@/lib/site";

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0a1824]/95 backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2.5 text-white no-underline">
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-[#0ea5e9] to-[#10b981] font-display text-sm font-black text-[#061019] shadow-md">
            KP
          </span>
          <div>
            <span className="block font-display text-base font-extrabold tracking-tight text-white">
              {SITE_DOMAIN}
            </span>
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#7dd3fc]">
              Kayak Paddle Length Selector
            </span>
          </div>
        </Link>

        <nav aria-label="Main Navigation" className="hidden items-center gap-5 text-xs font-semibold text-slate-200 md:flex">
          <Link href="/#selector" className="transition-colors hover:text-[#38bdf8]">
            Paddle Selector
          </Link>
          <Link href="/category/fishing-kayak-elevated-seat-paddles/" className="transition-colors hover:text-[#38bdf8]">
            Fishing &amp; High Seats
          </Link>
          <Link href="/category/inflatable-packraft-drop-stitch-paddles/" className="transition-colors hover:text-[#38bdf8]">
            Inflatable Kayaks
          </Link>
          <Link href="/category/brand-model-kayak-paddle-sizing-guides/" className="transition-colors hover:text-[#38bdf8]">
            Brand Charts
          </Link>
          <Link href="/guides/" className="transition-colors hover:text-[#38bdf8]">
            All 2,500 Guides
          </Link>
          <Link href="/about/" className="transition-colors hover:text-[#38bdf8]">
            Methodology
          </Link>
        </nav>

        <Link
          href="/#selector"
          data-magnetic
          className="rounded-full bg-[#ea580c] px-4 py-2 font-display text-xs font-bold text-white shadow-sm transition-colors hover:bg-[#c2410c]"
        >
          Size My Paddle →
        </Link>
      </div>
    </header>
  );
}
