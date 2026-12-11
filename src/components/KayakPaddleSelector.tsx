"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import {
  calculatePaddleFit,
  formatHeightFeetInches,
  KAYAK_PRESETS,
  type KayakCategory,
  type PaddlingStyle,
  type SeatElevationTier,
} from "@/lib/paddle-sizing";
import { getClusterAmazonProduct } from "@/lib/amazon";
import AmazonButton from "@/components/AmazonButton";
import { openChat } from "@/lib/chat-constants";

export default function KayakPaddleSelector() {
  const [heightCm, setHeightCm] = useState<number>(175); // 5'9"
  const [kayakWidthIn, setKayakWidthIn] = useState<number>(30);
  const [seatElevation, setSeatElevation] = useState<SeatElevationTier>("standard");
  const [paddlingStyle, setPaddlingStyle] = useState<PaddlingStyle>("low-angle");
  const [kayakType, setKayakType] = useState<KayakCategory>("recreational");
  const [activePreset, setActivePreset] = useState<string>("rec-sit-in");

  const result = useMemo(
    () =>
      calculatePaddleFit({
        heightCm,
        kayakWidthIn,
        seatElevation,
        paddlingStyle,
        kayakType,
      }),
    [heightCm, kayakWidthIn, seatElevation, paddlingStyle, kayakType]
  );

  const recommendedProduct = getClusterAmazonProduct(result.recommendedClusterSlug);
  const kayakWidthCm = Math.round(kayakWidthIn * 2.54);

  function applyPreset(presetId: string) {
    const p = KAYAK_PRESETS.find((x) => x.id === presetId);
    if (!p) return;
    setActivePreset(p.id);
    setKayakType(p.category);
    setKayakWidthIn(p.widthIn);
    setSeatElevation(p.seatElevation);
    setPaddlingStyle(p.defaultStyle);
  }

  return (
    <div
      id="selector"
      className="mx-auto max-w-5xl rounded-3xl border border-white/15 bg-white/98 p-5 text-left text-[#0a1824] shadow-2xl sm:p-7"
    >
      {/* Quick Kayak Type Presets */}
      <div className="mb-5">
        <p className="text-[11px] font-bold uppercase tracking-wider text-[#0284c7]">
          Quick Presets — Recreational, Elevated-Seat Fishing, Inflatable &amp; Touring
        </p>
        <div className="mt-2 flex flex-wrap gap-2">
          {KAYAK_PRESETS.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => applyPreset(p.id)}
              className={`rounded-full border px-3 py-1.5 text-xs font-semibold transition-all ${
                activePreset === p.id
                  ? "border-[#0284c7] bg-[#0a1824] text-white shadow-sm"
                  : "border-[#cbdce8] bg-[#f6f8fa] text-[#1e3448] hover:border-[#0284c7]"
              }`}
            >
              {p.id === "rec-sit-in"
                ? "Recreational (29\")"
                : p.id === "fishing-elevated"
                ? "Fishing + High Seat (34\")"
                : p.id === "inflatable-wide"
                ? "Inflatable Wide Tubes (35\")"
                : "Sea Touring (23\")"}
            </button>
          ))}
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.05fr_1.15fr]">
        {/* Left: 4 Physical Inputs */}
        <div className="space-y-4 rounded-2xl border border-[#d6e2ec] bg-[#f6f8fa] p-4 sm:p-5">
          {/* 1. Paddler Height */}
          <div>
            <div className="flex items-center justify-between text-xs font-bold text-[#0a1824]">
              <label htmlFor="kpf-height">1. Your Height</label>
              <span className="font-mono text-[#0284c7]">
                {formatHeightFeetInches(heightCm)} ({heightCm} cm)
              </span>
            </div>
            <input
              id="kpf-height"
              type="range"
              min={145}
              max={203}
              step={1}
              value={heightCm}
              onChange={(e) => setHeightCm(Number(e.target.value))}
              className="mt-2 h-2 w-full cursor-pointer accent-[#0284c7]"
            />
            <div className="mt-1 flex justify-between text-[10px] text-[#526575]">
              <span>4&apos;9&quot; (145 cm)</span>
              <span>5&apos;9&quot; (175 cm)</span>
              <span>6&apos;8&quot; (203 cm)</span>
            </div>
          </div>

          {/* 2. Kayak Width / Beam */}
          <div>
            <div className="flex items-center justify-between text-xs font-bold text-[#0a1824]">
              <label htmlFor="kpf-width">2. Kayak Beam Width (Widest Point)</label>
              <span className="font-mono text-[#0284c7]">
                {kayakWidthIn}&quot; ({kayakWidthCm} cm)
              </span>
            </div>
            <input
              id="kpf-width"
              type="range"
              min={20}
              max={39}
              step={1}
              value={kayakWidthIn}
              onChange={(e) => {
                setActivePreset("");
                setKayakWidthIn(Number(e.target.value));
              }}
              className="mt-2 h-2 w-full cursor-pointer accent-[#0284c7]"
            />
            <div className="mt-1 flex justify-between text-[10px] text-[#526575]">
              <span>20&quot; Narrow Sea</span>
              <span>29&quot; Rec</span>
              <span>35&quot;–39&quot; Fishing / Inflatable</span>
            </div>
          </div>

          {/* 3. Seat Height / Elevation */}
          <div>
            <span className="block text-xs font-bold text-[#0a1824]">
              3. Seat Height Above Waterline / Floor
            </span>
            <div className="mt-2 grid grid-cols-2 gap-2">
              {[
                { id: "low", label: "Low Floor (0–2\")", sub: "+0 cm" },
                { id: "standard", label: "Standard Seat (2–4\")", sub: "+0–5 cm" },
                { id: "elevated", label: "Elevated Frame (5–7\")", sub: "+10 cm" },
                { id: "high-360", label: "High 360° / Lawn (8\"+)", sub: "+15 cm" },
              ].map((s) => (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => {
                    setActivePreset("");
                    setSeatElevation(s.id as SeatElevationTier);
                  }}
                  className={`rounded-xl border px-2.5 py-2 text-left transition-all ${
                    seatElevation === s.id
                      ? "border-[#0284c7] bg-[#e0f2fe] text-[#0a1824] ring-1 ring-[#0284c7]"
                      : "border-[#cbdce8] bg-white text-[#334155] hover:border-[#0284c7]"
                  }`}
                >
                  <div className="text-[11px] font-bold">{s.label}</div>
                  <div className="font-mono text-[10px] text-[#0369a1]">{s.sub}</div>
                </button>
              ))}
            </div>
          </div>

          {/* 4. Paddling Style + Hull Category */}
          <div className="grid gap-3 sm:grid-cols-2">
            <div>
              <span className="block text-xs font-bold text-[#0a1824]">4. Paddling Style</span>
              <div className="mt-1.5 grid grid-cols-2 gap-1.5">
                <button
                  type="button"
                  onClick={() => setPaddlingStyle("low-angle")}
                  className={`rounded-xl border px-2 py-2 text-center text-[11px] font-bold ${
                    paddlingStyle === "low-angle"
                      ? "border-[#0284c7] bg-[#0a1824] text-white"
                      : "border-[#cbdce8] bg-white text-[#334155]"
                  }`}
                >
                  Low-Angle
                  <span className="block text-[9px] font-normal opacity-80">Relaxed Touring</span>
                </button>
                <button
                  type="button"
                  onClick={() => setPaddlingStyle("high-angle")}
                  className={`rounded-xl border px-2 py-2 text-center text-[11px] font-bold ${
                    paddlingStyle === "high-angle"
                      ? "border-[#0284c7] bg-[#0a1824] text-white"
                      : "border-[#cbdce8] bg-white text-[#334155]"
                  }`}
                >
                  High-Angle
                  <span className="block text-[9px] font-normal opacity-80">Steep (-10 cm)</span>
                </button>
              </div>
            </div>

            <div>
              <span className="block text-xs font-bold text-[#0a1824]">Kayak Hull Type</span>
              <select
                aria-label="Kayak Hull Type"
                value={kayakType}
                onChange={(e) => {
                  setActivePreset("");
                  setKayakType(e.target.value as KayakCategory);
                }}
                className="mt-1.5 w-full rounded-xl border border-[#cbdce8] bg-white px-3 py-2.5 text-xs font-semibold text-[#0a1824] outline-none focus:border-[#0284c7]"
              >
                <option value="recreational">Recreational Sit-In / SOT</option>
                <option value="fishing">Fishing / Angler Hull</option>
                <option value="inflatable">Inflatable / Wide Side Tubes</option>
                <option value="touring">Sea / Touring Narrow Hull</option>
              </select>
            </div>
          </div>
        </div>

        {/* Right: Exact Sizing Output + Manufacturer Tables */}
        <div className="flex flex-col justify-between rounded-2xl border border-[#cbdce8] bg-white p-4 sm:p-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="rounded-full bg-[#d1fae5] px-2.5 py-0.5 text-[11px] font-bold text-[#065f46]">
                ✓ Manufacturer Chart Cross-Check
              </span>
              <span className="font-mono text-[11px] text-[#4b5d6c]">
                Seat offset: +{result.seatOffsetCm} cm · Style: {result.styleOffsetCm} cm
              </span>
            </div>

            <div className="mt-3 flex flex-wrap items-baseline gap-3">
              <div className="font-display text-4xl font-black tracking-tight text-[#0a1824] sm:text-5xl">
                {result.recommendedCm} cm
              </div>
              <div className="text-xs text-[#4b5d6c]">
                <div className="font-semibold text-[#0a1824]">
                  Fixed Sweet Spot: <span className="font-mono">{result.fixedRangeLabel}</span>
                </div>
                <div>
                  Adjustable Ferrule:{" "}
                  <span className="font-mono font-semibold text-[#0284c7]">
                    {result.adjustableLabel}
                  </span>
                </div>
              </div>
            </div>

            {result.inflatableTubeNote && (
              <div className="mt-3 rounded-xl border border-[#fde68a] bg-[#fffbeb] px-3 py-2 text-[11px] font-medium text-[#92400e]">
                <strong>Inflatable Clearance Note:</strong> {result.inflatableTubeNote}
              </div>
            )}

            <div className="mt-3 space-y-1 text-xs text-[#334155]">
              <p>
                <strong className="text-[#0a1824]">Blade Match:</strong> {result.bladeProfile}
              </p>
              <p>
                <strong className="text-[#0a1824]">Shaft Match:</strong> {result.shaftRecommendation}
              </p>
            </div>

            {/* Manufacturer Table Preview */}
            <div className="mt-4 overflow-x-auto rounded-xl border border-[#e2e8f0]">
              <table className="w-full border-collapse text-left text-[11px]">
                <thead className="bg-[#0a1824] text-white">
                  <tr>
                    <th className="px-2.5 py-2 font-bold">Brand Chart</th>
                    <th className="px-2.5 py-2 font-bold">Fixed</th>
                    <th className="px-2.5 py-2 font-bold">Adjustable / Model</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#e2e8f0]">
                  {result.brandMatches.map((b) => (
                    <tr key={b.brand} className="bg-white">
                      <td className="px-2.5 py-2 font-bold text-[#0a1824]">{b.brand}</td>
                      <td className="px-2.5 py-2 font-mono font-bold text-[#0284c7]">
                        {b.fixedCm}
                      </td>
                      <td className="px-2.5 py-2 text-[#475569]">
                        <span className="font-semibold text-[#0a1824]">{b.modelExample}</span> (
                        {b.adjustableRange})
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[#e2e8f0] pt-4">
            <AmazonButton
              queryUS={`${recommendedProduct.queryUS} ${result.recommendedCm}cm`}
              queryES={`${recommendedProduct.queryES} ${result.recommendedCm}cm`}
              label={`Shop ${result.recommendedCm} cm Paddles`}
              className="btn btn-buy shine text-xs"
            />
            <div className="flex items-center gap-3 text-xs font-bold">
              <Link
                href={`/category/${result.recommendedClusterSlug}/`}
                className="text-[#0284c7] hover:underline"
              >
                Explore Silo →
              </Link>
              <button
                type="button"
                onClick={() =>
                  openChat(
                    `I am ${formatHeightFeetInches(heightCm)} (${heightCm} cm) paddling a ${kayakWidthIn}-inch ${kayakType} kayak with a ${seatElevation} seat and ${paddlingStyle} stroke. Should I pick a fixed ${result.recommendedCm} cm or adjustable ${result.adjustableLabel} paddle?`
                  )
                }
                className="text-[#0a1824] underline decoration-[#0ea5e9] underline-offset-4 hover:text-[#0284c7]"
              >
                Ask AI Advisor
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
