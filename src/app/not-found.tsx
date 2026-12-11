import Link from "next/link";

export default function NotFound() {
  return (
    <section className="wrap py-24 text-center">
      <span className="eyebrow">404 · Page Not Found</span>
      <h1 className="mt-3 font-display text-4xl font-extrabold text-[#0a1824]">
        That Paddle Sizing Guide Moved
      </h1>
      <p className="mx-auto mt-3 max-w-lg text-sm text-[#4b5d6c]">
        Use our interactive Kayak Paddle Length Selector or browse all 10 manufacturer-backed sizing
        clusters to find your exact length in centimeters.
      </p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href="/" className="btn btn-teal text-xs">
          Open Paddle Selector
        </Link>
        <Link href="/guides/" className="btn btn-ghost text-xs">
          Browse All 2,500 Guides
        </Link>
      </div>
    </section>
  );
}
