export default function KayakMeasureDiagram() {
  return (
    <div className="rounded-3xl border border-[#cbdce8] bg-[#0a1824] p-5 text-white shadow-xl sm:p-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="text-[11px] font-bold uppercase tracking-wider text-[#38bdf8]">
          Technical Cross-Section · Why Seat Height Changes Paddle Length
        </span>
        <span className="font-mono text-[11px] text-[#34d399]">
          +5 cm to +15 cm Offset on Elevated Frame Seats
        </span>
      </div>

      <svg
        viewBox="0 0 680 280"
        role="img"
        aria-label="Kayak cross-section diagram showing hull beam width, elevated seat height delta, and low-angle versus high-angle paddle immersion"
        className="mt-4 h-auto w-full"
      >
        <rect x="0" y="0" width="680" height="280" rx="16" fill="#0d2030" />
        {/* Waterline */}
        <line x1="20" y1="212" x2="660" y2="212" stroke="#38bdf8" strokeWidth="2" strokeDasharray="6 6" />
        <text x="32" y="203" fill="#7dd3fc" fontSize="11" fontFamily="monospace">
          WATERLINE (BLADE THROAT IMMERSION TARGET)
        </text>

        {/* Left: Standard Low-Seat Recreational Hull */}
        <g transform="translate(55, 0)">
          <path d="M 35 190 Q 120 232 205 190 L 195 178 Q 120 192 45 178 Z" fill="#1e3a52" stroke="#38bdf8" strokeWidth="2" />
          <rect x="92" y="176" width="56" height="12" rx="4" fill="#34d399" />
          {/* Paddler Torso */}
          <line x1="120" y1="176" x2="120" y2="112" stroke="#e2e8f0" strokeWidth="5" strokeLinecap="round" />
          <circle cx="120" cy="96" r="11" fill="#e2e8f0" />
          {/* Low-angle paddle */}
          <line x1="18" y1="226" x2="222" y2="128" stroke="#f59e0b" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="14" cy="228" rx="16" ry="6" transform="rotate(-26 14 228)" fill="#fbbf24" />
          <ellipse cx="226" cy="126" rx="16" ry="6" transform="rotate(-26 226 126)" fill="#fbbf24" />
          {/* Beam dimension */}
          <line x1="35" y1="248" x2="205" y2="248" stroke="#94a3b8" strokeWidth="1.5" />
          <text x="120" y="266" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontFamily="monospace">
            28&quot;–30&quot; Rec Beam · Low Seat → 220–230 cm
          </text>
        </g>

        {/* Right: Wide Fishing Hull with Elevated Frame Seat */}
        <g transform="translate(365, 0)">
          <path d="M 15 190 Q 130 232 245 190 L 235 174 Q 130 186 25 174 Z" fill="#1e3a52" stroke="#ea580c" strokeWidth="2" />
          {/* Elevated Stadium Frame Legs */}
          <line x1="100" y1="182" x2="100" y2="144" stroke="#94a3b8" strokeWidth="3" />
          <line x1="160" y1="182" x2="160" y2="144" stroke="#94a3b8" strokeWidth="3" />
          <rect x="94" y="138" width="72" height="10" rx="4" fill="#ea580c" />
          {/* Height Delta Arrow */}
          <line x1="182" y1="182" x2="182" y2="142" stroke="#fbbf24" strokeWidth="2" />
          <text x="190" y="165" fill="#fbbf24" fontSize="10" fontFamily="monospace">
            +6&quot;–8&quot; Seat
          </text>
          {/* Paddler Torso (Higher above water) */}
          <line x1="130" y1="138" x2="130" y2="74" stroke="#e2e8f0" strokeWidth="5" strokeLinecap="round" />
          <circle cx="130" cy="58" r="11" fill="#e2e8f0" />
          {/* Longer Extended Paddle */}
          <line x1="4" y1="228" x2="256" y2="86" stroke="#34d399" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="2" cy="230" rx="17" ry="6.5" transform="rotate(-29 2 230)" fill="#10b981" />
          <ellipse cx="258" cy="84" rx="17" ry="6.5" transform="rotate(-29 258 84)" fill="#10b981" />
          {/* Beam dimension */}
          <line x1="15" y1="248" x2="245" y2="248" stroke="#94a3b8" strokeWidth="1.5" />
          <text x="130" y="266" textAnchor="middle" fill="#cbd5e1" fontSize="11" fontFamily="monospace">
            34&quot;–36&quot; Angler + High Seat → 250–260 cm
          </text>
        </g>
      </svg>

      <div className="mt-4 grid gap-3 text-xs text-slate-300 sm:grid-cols-3">
        <div className="rounded-xl border border-white/10 bg-white/5 p-3">
          <strong className="text-[#38bdf8]">1. Hull Width (Beam)</strong>
          <p className="mt-1 text-[11px] leading-relaxed">
            Measure outside-to-outside at the widest cockpit point—including thick 7&quot;–9&quot;
            inflatable PVC side chambers.
          </p>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/5 p-3">
          <strong className="text-[#fbbf24]">2. Seat Elevation (+Δh)</strong>
          <p className="mt-1 text-[11px] leading-relaxed">
            Raising a stadium frame seat from low to high mode adds 4&quot;–7&quot; of shoulder
            elevation, requiring +10 to +15 cm of shaft length.
          </p>
        </div>
        <div className="rounded-xl border border-white/10 bg-white/5 p-3">
          <strong className="text-[#34d399]">3. Stroke Angle (θ)</strong>
          <p className="mt-1 text-[11px] leading-relaxed">
            A steep high-angle stroke plants the blade closer to the hull edge, allowing a 10 cm
            shorter shaft than low-angle cruising.
          </p>
        </div>
      </div>
    </div>
  );
}
