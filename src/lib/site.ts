export const SITE_NAME = "KayakPaddleFit";
export const SITE_DOMAIN = "KayakPaddleFit.com";
export const SITE_URL = "https://kayakpaddlefit.com";
export const SITE_TAGLINE =
  "Kayak Paddle Length Selector — Exact Sizing by Height, Kayak Width, Seat Elevation & Stroke Angle";
export const ADSENSE_CLIENT = "ca-pub-1070738569472471";
export const MAX_PROJECT_IMAGES = 20;

export const LEGAL_OWNER = {
  name: "CARLOS LINGAN BORJA",
  location: "Lima, Peru",
  email: "info@charlielingan.com",
};

export interface ClusterDef {
  id: string;
  name: string;
  shortName: string;
  eyebrow: string;
  description: string;
  transactionalTarget: number;
  informationalTarget: number;
  imageTarget: number;
}

export const CLUSTERS: ClusterDef[] = [
  {
    id: "recreational-sit-in-kayak-paddles",
    name: "Recreational & Day-Touring Sit-In / Sit-on-Top Kayak Paddles (26\"–30\" Beams)",
    shortName: "Recreational Kayaks",
    eyebrow: "220–240 cm · Calm Lakes & Slow Rivers",
    description:
      "Manufacturer-matched paddle lengths and lightweight fiberglass or aluminum comparisons for 26\"–30\" recreational sit-in and sit-on-top kayaks.",
    transactionalTarget: 110,
    informationalTarget: 165,
    imageTarget: 2,
  },
  {
    id: "fishing-kayak-elevated-seat-paddles",
    name: "Fishing Kayak & Elevated Frame-Seat Paddles (31\"–38\" Wide Angler Hulls)",
    shortName: "Fishing & High Seats",
    eyebrow: "240–260 cm · +5 to +15 cm Seat Offset",
    description:
      "Extended-length 240–260 cm paddles, telescoping ferrules, and hook-retrieval blades calibrated for wide 31\"–38\" fishing kayaks with elevated stadium or 360° seats.",
    transactionalTarget: 115,
    informationalTarget: 175,
    imageTarget: 2,
  },
  {
    id: "inflatable-packraft-drop-stitch-paddles",
    name: "Inflatable, Drop-Stitch & Folding Kayak Paddles (Wide Side Tubes & 4-Piece)",
    shortName: "Inflatable & Folding",
    eyebrow: "Wide 7\"–9\" Tubes · Compact 4-Piece Travel",
    description:
      "Sizing formulas and 4-piece breakdown paddle reviews engineered to clear bulky PVC/drop-stitch side chambers on Intex, Sea Eagle, Advanced Elements, and Oru kayaks.",
    transactionalTarget: 105,
    informationalTarget: 155,
    imageTarget: 2,
  },
  {
    id: "sea-touring-expedition-low-angle-paddles",
    name: "Sea Kayaking, Narrow Touring & Low-Angle Cruising Paddles (20\"–24\" Beams)",
    shortName: "Touring & Low-Angle",
    eyebrow: "205–225 cm · Long-Distance Efficiency",
    description:
      "Low-angle slender blades and ultralight carbon/fiberglass shafts built for 20\"–24\" sea kayaks, multi-day coastal crossings, and fatigue-free cadence.",
    transactionalTarget: 100,
    informationalTarget: 150,
    imageTarget: 2,
  },
  {
    id: "high-angle-fitness-surf-whitewater-paddles",
    name: "High-Angle, Fitness, Surf & Whitewater Control Paddles (Power Blades)",
    shortName: "High-Angle & River",
    eyebrow: "194–215 cm · Steep Catch & Acceleration",
    description:
      "Shorter shafts (-10 to -15 cm) and wider high-angle power blades for fitness sprinting, steep vertical strokes, coastal surf zones, and Class II–IV river maneuvers.",
    transactionalTarget: 95,
    informationalTarget: 140,
    imageTarget: 2,
  },
  {
    id: "adjustable-ferrule-telescoping-multi-piece-paddles",
    name: "Adjustable-Length (+15–20 cm), 2-Piece vs 4-Piece Ferrule & Feathering Paddles",
    shortName: "Adjustable & Ferrules",
    eyebrow: "Versa-Lok, Posi-Lok & LeverLock Systems",
    description:
      "Head-to-head evaluations of telescoping length-adjustable ferrules, zero-play 2-piece vs packable 4-piece breakdown shafts, and fixed-length carbon builds.",
    transactionalTarget: 100,
    informationalTarget: 150,
    imageTarget: 2,
  },
  {
    id: "carbon-fiber-fiberglass-aluminum-material-paddles",
    name: "Carbon Fiber, Fiberglass, Nylon & Aluminum Paddles by Weight & Budget",
    shortName: "Materials & Budget",
    eyebrow: "22 oz Ultralight Carbon to Under-$75 Alloys",
    description:
      "Real swing-weight breakdowns, blade flutter tests, and durability comparisons across full carbon, carbon-hybrid, fiberglass, and budget aluminum paddles.",
    transactionalTarget: 100,
    informationalTarget: 145,
    imageTarget: 2,
  },
  {
    id: "brand-model-kayak-paddle-sizing-guides",
    name: "Manufacturer Sizing Charts & Kayak-Model Fit Guides (Werner, Aqua Bound, Old Town)",
    shortName: "Brands & Kayak Models",
    eyebrow: "OEM Charts · Exact Hull + Seat Presets",
    description:
      "Cross-referenced sizing charts for Werner, Aqua Bound, Bending Branches, Carlisle, and NRS paired with specific Old Town, Hobie, Pelican, Perception, and Intex hulls.",
    transactionalTarget: 105,
    informationalTarget: 165,
    imageTarget: 2,
  },
  {
    id: "paddler-height-youth-petite-tall-tandem-paddles",
    name: "Paddler Stature (Petite, Youth, 6'2\"+ Tall), Small-Shaft & Tandem Kayak Paddles",
    shortName: "Height, Grip & Tandem",
    eyebrow: "Torso Fit · Small-Diameter Shafts · Tandems",
    description:
      "Tailored paddle sizing for petite paddlers under 5'2\", kids and youth hulls, tall paddlers over 6'2\", smaller grip diameters, and clash-free tandem synchronization.",
    transactionalTarget: 90,
    informationalTarget: 130,
    imageTarget: 2,
  },
  {
    id: "kayak-measurement-ergonomics-accessories-care",
    name: "Hull & Seat Measurement Protocols, Ergonomics, Leashes, Drip Rings & Spare Kits",
    shortName: "Measure & Care",
    eyebrow: "Measuring Guides · Shoulder Health · Spares",
    description:
      "Step-by-step guides to measuring kayak beam, seat elevation, and torso height—plus feathering biomechanics, coiled leashes, drip rings, and deck-mounted spare paddles.",
    transactionalTarget: 80,
    informationalTarget: 125,
    imageTarget: 2,
  },
];

export function getClusterById(id: string): ClusterDef | undefined {
  return CLUSTERS.find((c) => c.id === id);
}
