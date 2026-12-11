export const AMAZON_TAG_US = "charlielingan-20";
export const AMAZON_TAG_ES = "charlielingan-21";

export type AmazonStoreRegion = "US" | "ES";

export interface AmazonPaddleRecommendation {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  fitCategory: string;
  specSummary: string;
  features: string[];
  queryUS: string;
  queryES: string;
  asinUS?: string;
  asinES?: string;
  ctaLabel: string;
  priceRange: string;
}

/**
 * Generates an official Amazon Affiliate link with automatic geolocation store routing:
 * - Spain / Europe (ES): amazon.es with tag=charlielingan-21
 * - USA / Americas / Rest of World (US): amazon.com with tag=charlielingan-20
 */
export function buildAmazonUrl(
  input: { asinUS?: string; asinES?: string; queryUS: string; queryES: string },
  region: AmazonStoreRegion
): string {
  if (region === "ES") {
    if (input.asinES) {
      return `https://www.amazon.es/dp/${input.asinES}?tag=${AMAZON_TAG_ES}`;
    }
    return `https://www.amazon.es/s?k=${encodeURIComponent(input.queryES)}&tag=${AMAZON_TAG_ES}`;
  }

  if (input.asinUS) {
    return `https://www.amazon.com/dp/${input.asinUS}?tag=${AMAZON_TAG_US}`;
  }
  return `https://www.amazon.com/s?k=${encodeURIComponent(input.queryUS)}&tag=${AMAZON_TAG_US}`;
}

export function detectUserAmazonRegion(): AmazonStoreRegion {
  if (typeof window === "undefined") return "US";
  try {
    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "";
    const lang = (navigator.language || "").toLowerCase();
    if (
      tz === "Europe/Madrid" ||
      tz === "Atlantic/Canary" ||
      tz === "Europe/Ceuta" ||
      lang === "es-es" ||
      tz.startsWith("Europe/")
    ) {
      return "ES";
    }
    return "US";
  } catch {
    return "US";
  }
}

export const KAYAK_PADDLE_CATALOG: Record<string, AmazonPaddleRecommendation> = {
  AQUA_BOUND_STING_RAY_HYBRID: {
    id: "aqua-bound-sting-ray-hybrid",
    badge: "Best Recreational Low-Angle",
    title: "Aqua Bound Sting Ray Hybrid Posi-Lok Kayak Paddle",
    subtitle: "100% carbon shaft paired with fiberglass-reinforced nylon blades for smooth 220–240 cm flatwater touring.",
    fitCategory: "Recreational 26\"–30\" Beams",
    specSummary: "210–250 cm · 30.5 oz (865 g) · 91 sq in Low-Angle Blade",
    features: [
      "Posi-Lok dual-button ferrule locks tight with infinite 15° feathering increments and zero wiggle",
      "Slender 91 sq in blade cuts cleanly for relaxed all-day cruising without shoulder strain",
      "Warm-to-the-touch ovalized carbon shaft dramatically reduces swing fatigue over aluminum",
    ],
    queryUS: "Aqua Bound Sting Ray Hybrid Posi-Lok kayak paddle",
    queryES: "Aqua Bound Sting Ray Hybrid remo kayak carbono",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$155 – $179",
  },
  BENDING_BRANCHES_ANGLER_ACE: {
    id: "bending-branches-angler-ace",
    badge: "Best Fishing & Elevated Seat",
    title: "Bending Branches Angler Ace Plus Telescoping Fishing Paddle",
    subtitle: "Built-in +15 cm telescoping ferrule (240–255 cm) engineered specifically for high/low stadium seats on wide angler hulls.",
    fitCategory: "Fishing 32\"–38\" + High Seat",
    specSummary: "240–255 cm Adjustable · 30 oz (850 g) · 104 sq in Blade",
    features: [
      "Telescoping Plus ferrule shifts instantly from 240 cm (low seat) to 255 cm (elevated frame seat)",
      "Integrated hook-retrieval notch in the oversized carbon-reinforced nylon blade + 40\" shaft tape measure",
      "Stiff carbon shaft moves heavy 80–110 lb rigged fishing kayaks cleanly in crosswinds",
    ],
    queryUS: "Bending Branches Angler Ace Plus telescoping fishing kayak paddle",
    queryES: "Bending Branches Angler Ace remo kayak pesca telescópico",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$185 – $219",
  },
  AQUA_BOUND_MANTA_RAY_4PC: {
    id: "aqua-bound-manta-ray-4pc",
    badge: "Best 4-Piece Inflatable & Travel",
    title: "Aqua Bound Manta Ray Hybrid 4-Piece Kayak Paddle",
    subtitle: "Breaks down to pack neatly inside inflatable kayak duffel bags while offering 230–250 cm clearance over wide side tubes.",
    fitCategory: "Inflatable & Folding Kayaks",
    specSummary: "220–250 cm · 31.5 oz (893 g) · 4-Piece Posi-Lok",
    features: [
      "Wide 102.5 sq in blades generate strong leverage to counter wide 34\"–36\" inflatable tube drag",
      "Compact 4-piece breakdown stows easily in Sea Eagle, Advanced Elements, and Oru packs",
      "Corrosion-free composite Posi-Lok ferrule resists sand and saltwater jamming",
    ],
    queryUS: "Aqua Bound Manta Ray Hybrid 4 piece kayak paddle",
    queryES: "Aqua Bound Manta Ray Hybrid remo kayak 4 piezas hinchable",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$165 – $195",
  },
  WERNER_CAMANO_FIBERGLASS: {
    id: "werner-camano-fiberglass",
    badge: "Best Sea Touring Low-Angle",
    title: "Werner Camano Fiberglass 2-Piece Touring Kayak Paddle",
    subtitle: "Benchmark low-angle coastal touring paddle with dihedral fiberglass blades and flush Smart-View adjustable ferrule.",
    fitCategory: "Sea & Touring 20\"–25\" Beams",
    specSummary: "210–240 cm · 27.5 oz (780 g) · 650 cm² Dihedral Blade",
    features: [
      "Precision dihedral blade spine eliminates flutter across long 10+ mile open-water crossings",
      "Smart-View ferrule displays exact feather angle (0° to 60° R/L) with a seamless snag-free feel",
      "Available in Standard and Small Shaft diameters for comfortable all-day ergonomics",
    ],
    queryUS: "Werner Camano fiberglass kayak paddle",
    queryES: "Werner Camano remo kayak travesia fibra de vidrio",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$295 – $335",
  },
  WERNER_SHUNA_HIGH_ANGLE: {
    id: "werner-shuna-high-angle",
    badge: "Best High-Angle Performance",
    title: "Werner Shuna Fiberglass High-Angle Kayak Paddle",
    subtitle: "Short, responsive mid-sized power blade engineered for steep high-angle cadence, surf launches, and aggressive tracking.",
    fitCategory: "High-Angle & Surf 205–215 cm",
    specSummary: "205–220 cm · 27.25 oz (772 g) · 615 cm² High-Angle Blade",
    features: [
      "Mid-size blade surface pairs brisk turnover speed with crisp bracing and rudder control",
      "Optimized for 10 cm shorter shaft lengths that keep your top hand cleanly at eye level",
      "Hand-built fiberglass layup balances stiff catch response with impact durability",
    ],
    queryUS: "Werner Shuna fiberglass high angle kayak paddle",
    queryES: "Werner Shuna remo kayak angulo alto fibra",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$295 – $340",
  },
  AQUA_BOUND_MANTA_RAY_VERSALOK: {
    id: "aqua-bound-manta-ray-versalok",
    badge: "Best Adjustable Telescoping Ferrule",
    title: "Aqua Bound Manta Ray Carbon Versa-Lok Adjustable Paddle",
    subtitle: "Tool-free 15 cm length extension and infinite feather angles in one ultralight 100% carbon shaft.",
    fitCategory: "Multi-Kayak & Adjustable Fit",
    specSummary: "210–225 / 225–240 / 240–255 cm · 29.75 oz · Versa-Lok",
    features: [
      "15 cm telescoping range lets one paddle fit sit-in touring boats, wide SOTs, and high-seat kayaks",
      "Corrosion-proof stainless steel & nylon Versa-Lok clamp locks rock-solid without twisting",
      "Full carbon shaft and abX II carbon-reinforced blades minimize wrist and elbow shock",
    ],
    queryUS: "Aqua Bound Manta Ray Carbon Versa-Lok adjustable kayak paddle",
    queryES: "Aqua Bound Manta Ray Carbon Versa-Lok remo kayak ajustable",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$225 – $255",
  },
  WERNER_SKAGIT_FG_BUDGET: {
    id: "werner-skagit-fg-budget",
    badge: "Best Value Fiberglass-Reinforced",
    title: "Werner Skagit FG 2-Piece Kayak Paddle",
    subtitle: "Entry-level Werner blade geometry combining an affordable carbon-blend shaft with durable fiberglass-reinforced nylon blades.",
    fitCategory: "Best Value Under $160",
    specSummary: "210–240 cm · 31.25 oz (886 g) · 605 cm² Low-Angle Blade",
    features: [
      "Inherits Werner's smooth dihedral blade profile at nearly half the price of full composite models",
      "Noticeably lighter and warmer in cold water than 38–42 oz big-box aluminum paddles",
      "Clean Smart-View ferrule offers 15° feathering adjustments for windy lake paddles",
    ],
    queryUS: "Werner Skagit FG kayak paddle",
    queryES: "Werner Skagit FG remo kayak fibra",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$140 – $165",
  },
  CARLISLE_MAGIC_PLUS: {
    id: "carlisle-magic-plus",
    badge: "Best All-Around OEM Match",
    title: "Carlisle Magic Plus Fiberglass-Shaft Kayak Paddle",
    subtitle: "Reliable lightweight fiberglass shaft and spooned polypropylene blades widely paired with Old Town, Pelican, and Perception boats.",
    fitCategory: "Brand & Model OEM Match",
    specSummary: "220 / 230 / 240 cm · 30.8 oz (873 g) · Fiberglass Shaft",
    features: [
      "Asymmetrical curved blades deliver smooth, low-flutter strokes across recreational and angler hulls",
      "Push-button 0° and 60° R/L feathering ferrule built for years of rental-grade abuse",
      "Warm fiberglass shaft with molded drip rings keeps hands dry in cool morning launches",
    ],
    queryUS: "Carlisle Magic Plus fiberglass kayak paddle",
    queryES: "Carlisle Magic Plus remo kayak fibra de vidrio",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$89 – $115",
  },
  BENDING_BRANCHES_WHISPER_SMALL: {
    id: "bending-branches-whisper-small",
    badge: "Best Petite, Youth & Tandem Value",
    title: "Bending Branches Whisper Lightweight Kayak Paddle",
    subtitle: "Dependable 210–240 cm sizing options and gentle ovalized grip suited to shorter paddlers, families, and matched tandem sets.",
    fitCategory: "Petite, Youth & Tandem Sets",
    specSummary: "210–240 cm · 37 oz (1,049 g) · 89 sq in Smooth Blade",
    features: [
      "210 cm and 220 cm lengths fit petite paddlers (under 5'4\") and youth hulls without high-arm fatigue",
      "Forgiving 89 sq in blade area reduces wrist torque on first-time and tandem paddlers",
      "Snap-button 0° / 60° ferrule with rubberized shaft grips for secure wet-hand hold",
    ],
    queryUS: "Bending Branches Whisper kayak paddle",
    queryES: "Bending Branches Whisper remo kayak ligero",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$79 – $95",
  },
  YAKGEAR_LEASH_DRIP_KIT: {
    id: "yakgear-leash-drip-kit",
    badge: "Best Leash & Ergonomic Kit",
    title: "Heavy-Duty Coiled Kayak Paddle Leash & Universal Drip Ring Kit",
    subtitle: "Tangle-free elastic coil tether and snug silicone drip rings that protect paddles when landing fish or switching hands.",
    fitCategory: "Accessories & Spare Gear",
    specSummary: "36\"–72\" Coiled Tether · Fits 28–32 mm Shafts · Corrosion-Proof Clips",
    features: [
      "Prevents costly paddle loss when drifting in wind, surf launches, or reeling in kayak fish",
      "Soft-wrap Velcro shaft cuff grips carbon and fiberglass tubes without scratching finish",
      "Snug-fit replacement drip rings cut cold-water runoff down your sleeves on high-angle strokes",
    ],
    queryUS: "coiled kayak paddle leash drip rings kit",
    queryES: "correa seguridad remo kayak espiral anillos antigoteo",
    ctaLabel: "Check Price on Amazon",
    priceRange: "$16 – $26",
  },
};

export function getClusterAmazonProduct(clusterId: string): AmazonPaddleRecommendation {
  switch (clusterId) {
    case "recreational-sit-in-kayak-paddles":
      return KAYAK_PADDLE_CATALOG.AQUA_BOUND_STING_RAY_HYBRID;
    case "fishing-kayak-elevated-seat-paddles":
      return KAYAK_PADDLE_CATALOG.BENDING_BRANCHES_ANGLER_ACE;
    case "inflatable-packraft-drop-stitch-paddles":
      return KAYAK_PADDLE_CATALOG.AQUA_BOUND_MANTA_RAY_4PC;
    case "sea-touring-expedition-low-angle-paddles":
      return KAYAK_PADDLE_CATALOG.WERNER_CAMANO_FIBERGLASS;
    case "high-angle-fitness-surf-whitewater-paddles":
      return KAYAK_PADDLE_CATALOG.WERNER_SHUNA_HIGH_ANGLE;
    case "adjustable-ferrule-telescoping-multi-piece-paddles":
      return KAYAK_PADDLE_CATALOG.AQUA_BOUND_MANTA_RAY_VERSALOK;
    case "carbon-fiber-fiberglass-aluminum-material-paddles":
      return KAYAK_PADDLE_CATALOG.WERNER_SKAGIT_FG_BUDGET;
    case "brand-model-kayak-paddle-sizing-guides":
      return KAYAK_PADDLE_CATALOG.CARLISLE_MAGIC_PLUS;
    case "paddler-height-youth-petite-tall-tandem-paddles":
      return KAYAK_PADDLE_CATALOG.BENDING_BRANCHES_WHISPER_SMALL;
    case "kayak-measurement-ergonomics-accessories-care":
    default:
      return KAYAK_PADDLE_CATALOG.YAKGEAR_LEASH_DRIP_KIT;
  }
}
