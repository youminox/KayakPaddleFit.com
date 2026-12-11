export type SeatElevationTier = "low" | "standard" | "elevated" | "high-360";
export type PaddlingStyle = "low-angle" | "high-angle";
export type KayakCategory = "recreational" | "fishing" | "inflatable" | "touring";

export interface PaddleSizingInput {
  heightCm: number;
  kayakWidthIn: number;
  seatElevation: SeatElevationTier;
  paddlingStyle: PaddlingStyle;
  kayakType: KayakCategory;
}

export interface BrandChartMatch {
  brand: string;
  modelExample: string;
  fixedCm: string;
  adjustableRange: string;
  note: string;
}

export interface PaddleSizingResult {
  recommendedCm: number;
  fixedRangeLabel: string;
  adjustableLabel: string;
  seatOffsetCm: number;
  styleOffsetCm: number;
  inflatableTubeNote: string | null;
  bladeProfile: string;
  shaftRecommendation: string;
  brandMatches: BrandChartMatch[];
  recommendedClusterSlug: string;
}

export interface KayakPreset {
  id: string;
  label: string;
  category: KayakCategory;
  widthIn: number;
  seatElevation: SeatElevationTier;
  defaultStyle: PaddlingStyle;
  exampleSummary: string;
}

export const KAYAK_PRESETS: KayakPreset[] = [
  {
    id: "rec-sit-in",
    label: "Recreational Sit-In (e.g., Perception JoyRide 10 / Pelican 100X)",
    category: "recreational",
    widthIn: 29,
    seatElevation: "standard",
    defaultStyle: "low-angle",
    exampleSummary: "29\" beam, molded floor seat (~2.5\" rise) — classic 220–230 cm cruising fit.",
  },
  {
    id: "fishing-elevated",
    label: "Fishing Kayak w/ Elevated Seat (e.g., Old Town Sportsman 120 / Hobie)",
    category: "fishing",
    widthIn: 34,
    seatElevation: "elevated",
    defaultStyle: "low-angle",
    exampleSummary: "34\" angler beam + 6\" stadium frame seat — adds +10 cm over standard charts (250–260 cm).",
  },
  {
    id: "inflatable-wide",
    label: "Inflatable Kayak (e.g., Sea Eagle 370 / Intex Explorer / Advanced Elements)",
    category: "inflatable",
    widthIn: 35,
    seatElevation: "standard",
    defaultStyle: "low-angle",
    exampleSummary: "35\" outer tube beam (8\" wide PVC chambers) — requires 230–250 cm 4-piece clearance.",
  },
  {
    id: "sea-touring",
    label: "Sea / Narrow Touring Kayak (e.g., Wilderness Systems Tsunami / Eddyline)",
    category: "touring",
    widthIn: 23,
    seatElevation: "low",
    defaultStyle: "low-angle",
    exampleSummary: "23\" touring beam + low composite seat — nimble 210–220 cm low-angle (205–210 cm high-angle).",
  },
];

/**
 * Computes exact kayak paddle length (cm) cross-referenced against
 * Werner, Aqua Bound, Bending Branches, and Carlisle/Old Town sizing matrices.
 */
export function calculatePaddleFit(input: PaddleSizingInput): PaddleSizingResult {
  const { heightCm, kayakWidthIn, seatElevation, paddlingStyle, kayakType } = input;

  // Base low-angle matrix (Werner / Aqua Bound standard hull width × paddler height)
  let baseCm = 220;
  if (kayakWidthIn < 23) {
    baseCm = heightCm < 165 ? 210 : heightCm < 183 ? 215 : 220;
  } else if (kayakWidthIn <= 28) {
    baseCm = heightCm < 165 ? 215 : heightCm < 183 ? 220 : 230;
  } else if (kayakWidthIn <= 32) {
    baseCm = heightCm < 165 ? 225 : heightCm < 183 ? 230 : 240;
  } else if (kayakWidthIn <= 35) {
    baseCm = heightCm < 165 ? 235 : heightCm < 183 ? 240 : 250;
  } else {
    baseCm = heightCm < 165 ? 240 : heightCm < 183 ? 250 : 260;
  }

  // Seat elevation compensation: elevated frame/360° angler seats lift shoulders 4"–9" higher off waterline
  let seatOffsetCm = 0;
  if (seatElevation === "low") seatOffsetCm = 0;
  else if (seatElevation === "standard") seatOffsetCm = kayakWidthIn >= 31 ? 5 : 0;
  else if (seatElevation === "elevated") seatOffsetCm = 10;
  else if (seatElevation === "high-360") seatOffsetCm = 15;

  // Paddling angle adjustment: high-angle vertical stroke takes 10 cm shorter shaft
  const styleOffsetCm = paddlingStyle === "high-angle" ? -10 : 0;

  // Inflatable thick side-tube clearance note (if wide inflatable with low seat, blades still need outer reach)
  let inflatableTubeNote: string | null = null;
  if (kayakType === "inflatable" && kayakWidthIn >= 32) {
    inflatableTubeNote =
      "Thick 7\"–9\" inflatable side tubes push your entry point outward; choose a 4-piece 230–250 cm paddle so knuckles clear the inflated gunwales.";
  }

  const rawCm = baseCm + seatOffsetCm + styleOffsetCm;
  // Round to nearest 5 cm standard paddle increment, bounded 195–265 cm
  const recommendedCm = Math.max(195, Math.min(265, Math.round(rawCm / 5) * 5));
  const fixedLow = Math.max(195, recommendedCm - 5);
  const fixedHigh = Math.min(265, recommendedCm + 5);

  let adjustableLabel = "225–240 cm (+15 cm telescoping)";
  if (recommendedCm <= 215) adjustableLabel = "205–220 cm (+15 cm telescoping)";
  else if (recommendedCm <= 225) adjustableLabel = "210–225 cm (+15 cm telescoping)";
  else if (recommendedCm <= 240) adjustableLabel = "225–240 cm (+15 cm telescoping)";
  else if (recommendedCm <= 255) adjustableLabel = "240–255 cm (+15 cm telescoping)";
  else adjustableLabel = "245–260 cm (+15 cm telescoping)";

  const bladeProfile =
    paddlingStyle === "high-angle"
      ? "Wider, shorter High-Angle Blade (95–105 sq in / 615–680 cm²) for steep catch acceleration"
      : "Slender, longer Low-Angle Touring Blade (88–95 sq in / 570–620 cm²) for low-fatigue cadence";

  const shaftRecommendation =
    heightCm < 163
      ? "Small-Diameter Carbon or Fiberglass Shaft (28–29 mm) reduces grip fatigue on smaller hands"
      : "Standard-Diameter Ovalized Carbon or Fiberglass Shaft (29–30 mm, 26–31 oz swing weight)";

  const wernerCm = Math.min(260, Math.max(205, Math.round(recommendedCm / 5) * 5));
  const abCm = Math.min(255, Math.max(210, Math.round(recommendedCm / 5) * 5));
  const bbLow = Math.max(210, Math.min(245, Math.floor((recommendedCm - 5) / 5) * 5));
  const bbHigh = Math.min(260, bbLow + 15);
  const carlisleCm = recommendedCm <= 225 ? "220 cm" : recommendedCm <= 235 ? "230 cm" : "240 cm";

  const brandMatches: BrandChartMatch[] = [
    {
      brand: "Werner Paddles",
      modelExample: paddlingStyle === "high-angle" ? "Shuna / Cyprus FG" : "Camano / Skagit FG",
      fixedCm: `${wernerCm} cm`,
      adjustableRange: `${Math.max(205, wernerCm - 5)}–${Math.min(260, wernerCm + 5)} cm`,
      note: "Werner sizes in 5 cm increments; drop 5 cm if between rows for crisp cadence.",
    },
    {
      brand: "Aqua Bound",
      modelExample: kayakType === "fishing" || kayakWidthIn >= 32 ? "Manta Ray Carbon Versa-Lok" : "Sting Ray Hybrid Posi-Lok",
      fixedCm: `${abCm} cm`,
      adjustableRange: adjustableLabel.replace(" (+15 cm telescoping)", ""),
      note: "Versa-Lok adds 15 cm of length adjustability when shifting between low and high seat positions.",
    },
    {
      brand: "Bending Branches",
      modelExample: kayakType === "fishing" ? "Angler Ace Plus / Angler Pro" : "Impression / Whisper",
      fixedCm: `${recommendedCm} cm`,
      adjustableRange: `${bbLow}–${bbHigh} cm (Plus Ferrule)`,
      note: "Bending Branches specifically recommends +10 to +15 cm on elevated fishing lawn-chair seats.",
    },
    {
      brand: "Carlisle / Old Town",
      modelExample: kayakType === "fishing" ? "Magic Angler" : "Magic Plus Fiberglass",
      fixedCm: carlisleCm,
      adjustableRange: "Fixed 2-piece (220 / 230 / 240 cm)",
      note: "Budget-friendly fiberglass standard; size up to 240–250 cm on 33\"+ Old Town Sportsman hulls.",
    },
  ];

  let recommendedClusterSlug = "recreational-sit-in-kayak-paddles";
  if (kayakType === "fishing" || seatElevation === "elevated" || seatElevation === "high-360") {
    recommendedClusterSlug = "fishing-kayak-elevated-seat-paddles";
  } else if (kayakType === "inflatable") {
    recommendedClusterSlug = "inflatable-packraft-drop-stitch-paddles";
  } else if (paddlingStyle === "high-angle") {
    recommendedClusterSlug = "high-angle-fitness-surf-whitewater-paddles";
  } else if (kayakType === "touring" || kayakWidthIn <= 24) {
    recommendedClusterSlug = "sea-touring-expedition-low-angle-paddles";
  }

  return {
    recommendedCm,
    fixedRangeLabel: `${fixedLow}–${fixedHigh} cm`,
    adjustableLabel,
    seatOffsetCm,
    styleOffsetCm,
    inflatableTubeNote,
    bladeProfile,
    shaftRecommendation,
    brandMatches,
    recommendedClusterSlug,
  };
}

export function formatHeightFeetInches(cm: number): string {
  const totalInches = Math.round(cm / 2.54);
  const feet = Math.floor(totalInches / 12);
  const inches = totalInches % 12;
  return `${feet}'${inches}"`;
}
