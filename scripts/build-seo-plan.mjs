#!/usr/bin/env node
/**
 * Deterministic Zero-Cannibalization SEO Plan Builder for KayakPaddleFit.com
 * Generates EXACTLY:
 *   - 1,000 transactional articles (20 with requiresImage:true, 980 with requiresImage:false)
 *   - 1,500 informational articles (0 with images, requiresImage:false)
 *   - 2,500 total URLs across 10 clusters, 0 duplicate slugs/keywords/titles/descriptions,
 *     0 SERP token-bag overlaps, and 0 orphan pages.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, "data");
fs.mkdirSync(DATA_DIR, { recursive: true });
const PLAN_PATH = path.join(DATA_DIR, "seo-plan.json");

function slugify(str) {
  return str
    .toLowerCase()
    .replace(/['’"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .replace(/-+/g, "-");
}

function normalizeBag(kw) {
  return kw
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter(
      (w) =>
        w &&
        !["a", "an", "the", "for", "of", "to", "in", "on", "with", "and", "or"].includes(w)
    )
    .sort()
    .join("|");
}

function clampText(str, max) {
  if (str.length <= max) return str;
  const cut = str.slice(0, max - 1);
  const lastSpace = cut.lastIndexOf(" ");
  return (lastSpace > 20 ? cut.slice(0, lastSpace) : cut).replace(/[,:;–—-]+$/, "").trim();
}

// 20 APPROVED FLAGSHIP TRANSACTIONAL ITEMS WITH requiresImage: true (2 per cluster)
const FLAGSHIP_IMAGE_ITEMS = [
  // Cluster 1: recreational-sit-in-kayak-paddles
  {
    cluster: "recreational-sit-in-kayak-paddles",
    slug: "best-recreational-kayak-paddles-220cm-230cm",
    primaryKeyword: "best recreational kayak paddles 220cm 230cm",
    title: "Best Recreational Kayak Paddles (220cm & 230cm Compared)",
    metaDescription:
      "Compare top 220cm and 230cm recreational kayak paddles for 26–30 inch hulls by fiberglass weight, blade flutter, ferrule tightness, and budget.",
    amazonProductFocus: "Aqua Bound Sting Ray Hybrid & Werner Skagit FG 220cm 230cm recreational kayak paddles",
    uniqueVisualBrief:
      "Two lightweight fiberglass-blade recreational kayak paddles resting across the cockpit of a sleek teal sit-in kayak on a calm morning mountain lake pier",
  },
  {
    cluster: "recreational-sit-in-kayak-paddles",
    slug: "best-lightweight-paddles-sit-on-top-recreational-kayaks",
    primaryKeyword: "best lightweight paddles for sit on top recreational kayaks",
    title: "Best Lightweight Paddles for Sit-on-Top Recreational Kayaks",
    metaDescription:
      "Side-by-side comparison of sub-31 oz carbon and fiberglass paddles sized 230–240cm for 28–31 inch sit-on-top recreational kayaks.",
    amazonProductFocus: "lightweight carbon shaft sit on top recreational kayak paddles 230cm 240cm",
    uniqueVisualBrief:
      "Ultralight black carbon-shaft kayak paddle with bright yellow dihedral blades laid neatly beside a sunlit sit-on-top kayak on wet sandy shoreline",
  },

  // Cluster 2: fishing-kayak-elevated-seat-paddles
  {
    cluster: "fishing-kayak-elevated-seat-paddles",
    slug: "best-fishing-kayak-paddles-high-low-elevated-seats",
    primaryKeyword: "best fishing kayak paddles for high low elevated seats",
    title: "Best Fishing Kayak Paddles for High/Low Elevated Seats",
    metaDescription:
      "Compare telescoping 240–255cm and 250–260cm fishing kayak paddles built for elevated stadium frame seats, wide 33–36 inch hulls, and hook retrieval.",
    amazonProductFocus: "Bending Branches Angler Ace Plus telescoping fishing kayak paddle high seat",
    uniqueVisualBrief:
      "Telescoping carbon-shaft angler kayak paddle with hook-retrieval notch resting across an elevated mesh fishing kayak frame seat near coastal marsh grass",
  },
  {
    cluster: "fishing-kayak-elevated-seat-paddles",
    slug: "best-250cm-260cm-paddles-wide-angler-kayaks",
    primaryKeyword: "best 250cm 260cm paddles for wide angler kayaks",
    title: "Best 250cm & 260cm Paddles for Wide Angler Kayaks",
    metaDescription:
      "Hands-on spec comparisons of extra-long 250cm and 260cm fishing kayak paddles engineered for 34–38 inch wide hulls and tall anglers.",
    amazonProductFocus: "250cm 260cm wide fishing kayak paddles Bending Branches Aqua Bound",
    uniqueVisualBrief:
      "Extra-long camo-accent carbon fishing kayak paddle mounted on deck clips of a wide olive-green angler kayak floating beside a cypress lake dock",
  },

  // Cluster 3: inflatable-packraft-drop-stitch-paddles
  {
    cluster: "inflatable-packraft-drop-stitch-paddles",
    slug: "best-4-piece-paddles-inflatable-kayaks-wide-tubes",
    primaryKeyword: "best 4 piece paddles for inflatable kayaks with wide tubes",
    title: "Best 4-Piece Paddles for Inflatable Kayaks & Wide Tubes",
    metaDescription:
      "Compare packable 4-piece 230–250cm paddles that clear thick 8-inch inflatable side tubes and stow cleanly inside Sea Eagle or Intex duffels.",
    amazonProductFocus: "Aqua Bound Manta Ray Hybrid 4 piece inflatable kayak paddle 230cm 240cm",
    uniqueVisualBrief:
      "Four-piece breakdown fiberglass kayak paddle neatly unclipped beside an inflated blue tandem inflatable kayak and dry duffel on gravel riverbank",
  },
  {
    cluster: "inflatable-packraft-drop-stitch-paddles",
    slug: "best-packable-kayak-paddles-drop-stitch-folding-kayaks",
    primaryKeyword: "best packable kayak paddles for drop stitch and folding kayaks",
    title: "Best Packable Paddles for Drop-Stitch & Folding Kayaks",
    metaDescription:
      "Lightweight 4-piece carbon and fiberglass travel paddles tested for zero ferrule play on drop-stitch inflatables and Oru folding kayaks.",
    amazonProductFocus: "4 piece carbon folding kayak paddle drop stitch travel bag",
    uniqueVisualBrief:
      "Compact disassembled carbon-fiber 4-piece kayak paddle positioned next to a sleek white folded origami kayak and waterproof roll-top pack on a wooden launch ramp",
  },

  // Cluster 4: sea-touring-expedition-low-angle-paddles
  {
    cluster: "sea-touring-expedition-low-angle-paddles",
    slug: "best-low-angle-touring-kayak-paddles-long-distance",
    primaryKeyword: "best low angle touring kayak paddles for long distance",
    title: "Best Low-Angle Touring Kayak Paddles for Long Distance",
    metaDescription:
      "Compare flutter-free low-angle dihedral touring paddles (210–230cm) from Werner and Aqua Bound by swing weight, shaft stiffness, and cadence.",
    amazonProductFocus: "Werner Camano fiberglass low angle sea touring kayak paddle",
    uniqueVisualBrief:
      "Slender amber-translucent fiberglass low-angle sea kayak paddle perched diagonally on the foredeck bungees of a narrow composite coastal touring kayak overlooking rocky cove",
  },
  {
    cluster: "sea-touring-expedition-low-angle-paddles",
    slug: "best-sea-kayak-paddles-210cm-220cm-narrow-beams",
    primaryKeyword: "best sea kayak paddles 210cm 220cm for narrow beams",
    title: "Best 210cm & 220cm Sea Kayak Paddles for Narrow Beams",
    metaDescription:
      "Detailed carbon and fiberglass comparisons sized 210–220cm for 20–24 inch expedition sea kayaks, prioritizing crisp feathering and wind slicing.",
    amazonProductFocus: "210cm 220cm carbon sea kayak touring paddle narrow beam",
    uniqueVisualBrief:
      "Sleek woven matte-carbon sea kayak paddle resting across deck rigging of a crimson expedition sea kayak on wet coastal granite slabs at golden hour",
  },

  // Cluster 5: high-angle-fitness-surf-whitewater-paddles
  {
    cluster: "high-angle-fitness-surf-whitewater-paddles",
    slug: "best-high-angle-kayak-paddles-power-rough-water",
    primaryKeyword: "best high angle kayak paddles for power and rough water",
    title: "Best High-Angle Kayak Paddles for Power & Rough Water",
    metaDescription:
      "Compare 205–215cm high-angle paddles with wider power blades for steep vertical catch, crisp bracing, coastal surf launches, and fitness sprinting.",
    amazonProductFocus: "Werner Shuna fiberglass high angle kayak paddle 205cm 210cm",
    uniqueVisualBrief:
      "Short high-angle kayak paddle with wide emerald-tinted curved fiberglass blades resting beside coastal surf spray on dark basalt pebbles",
  },
  {
    cluster: "high-angle-fitness-surf-whitewater-paddles",
    slug: "best-whitewater-river-kayak-paddles-194cm-200cm",
    primaryKeyword: "best whitewater river kayak paddles 194cm 200cm",
    title: "Best 194cm–200cm Whitewater & River Kayak Paddles",
    metaDescription:
      "Impact-resistant 194–200cm whitewater paddles compared by straight vs bent shaft ergonomics, 30-degree feathering, and rock-strike durability.",
    amazonProductFocus: "197cm 200cm whitewater river kayak paddle fiberglass bent shaft",
    uniqueVisualBrief:
      "Rugged short bent-shaft whitewater kayak paddle with bright orange reinforced blades propped against a hardshell river creek boat on smooth river boulders",
  },

  // Cluster 6: adjustable-ferrule-telescoping-multi-piece-paddles
  {
    cluster: "adjustable-ferrule-telescoping-multi-piece-paddles",
    slug: "best-adjustable-length-telescoping-kayak-paddles",
    primaryKeyword: "best adjustable length telescoping kayak paddles",
    title: "Best Adjustable-Length Telescoping Kayak Paddles (+15cm)",
    metaDescription:
      "Compare Versa-Lok, Plus, and LeverLock telescoping kayak paddles offering 15–20cm of tool-free length adjustment for multi-seat and multi-boat use.",
    amazonProductFocus: "Aqua Bound Manta Ray Carbon Versa-Lok adjustable telescoping kayak paddle",
    uniqueVisualBrief:
      "Close editorial view of a precision telescoping carbon kayak paddle ferrule clamp with clean centimeter graduation marks resting on a cedar boathouse workbench",
  },
  {
    cluster: "adjustable-ferrule-telescoping-multi-piece-paddles",
    slug: "two-piece-vs-four-piece-ferrule-kayak-paddles-compared",
    primaryKeyword: "two piece vs four piece ferrule kayak paddles compared",
    title: "2-Piece vs 4-Piece Ferrule Kayak Paddles: Which Fits Better?",
    metaDescription:
      "Real weight, shaft rigidity, sand resistance, and trunk-packing tradeoffs between 2-piece and 4-piece ferrule kayak paddles across top brands.",
    amazonProductFocus: "2 piece vs 4 piece Posi-Lok kayak paddle travel comparison",
    uniqueVisualBrief:
      "Side-by-side comparison of a two-piece touring paddle and a four-piece travel paddle laid neatly in parallel on weathered dock planks beside calm turquoise harbor water",
  },

  // Cluster 7: carbon-fiber-fiberglass-aluminum-material-paddles
  {
    cluster: "carbon-fiber-fiberglass-aluminum-material-paddles",
    slug: "best-carbon-fiber-kayak-paddles-ultralight-swing-weight",
    primaryKeyword: "best carbon fiber kayak paddles for ultralight swing weight",
    title: "Best Carbon Fiber Kayak Paddles (Sub-27 oz Swing Weight)",
    metaDescription:
      "Top full-carbon and carbon-hybrid kayak paddles compared by real gram weight, blade stiffness, drip control, and shoulder fatigue savings.",
    amazonProductFocus: "ultralight full carbon fiber kayak paddle 220cm 230cm",
    uniqueVisualBrief:
      "Macro-inspired natural-light photo of a matte twill-weave full-carbon kayak paddle gleaming with fresh water droplets resting across a teak dock rail",
  },
  {
    cluster: "carbon-fiber-fiberglass-aluminum-material-paddles",
    slug: "best-fiberglass-kayak-paddles-under-150",
    primaryKeyword: "best fiberglass kayak paddles under 150 dollars",
    title: "Best Fiberglass Kayak Paddles Under $150 (Weight & Value)",
    metaDescription:
      "Affordable fiberglass-shaft and hybrid kayak paddles under $150 that dramatically outperform heavy 40 oz aluminum stock paddles on day trips.",
    amazonProductFocus: "Carlisle Magic Plus Werner Skagit FG fiberglass kayak paddle under 150",
    uniqueVisualBrief:
      "Two vibrant translucent-blade fiberglass kayak paddles leaning neatly against a rustic timber lakeside kayak rack under crisp morning shade",
  },

  // Cluster 8: brand-model-kayak-paddle-sizing-guides
  {
    cluster: "brand-model-kayak-paddle-sizing-guides",
    slug: "werner-camano-vs-aqua-bound-manta-ray-sizing-review",
    primaryKeyword: "werner camano vs aqua bound manta ray sizing review",
    title: "Werner Camano vs Aqua Bound Manta Ray: Sizing & Feel Review",
    metaDescription:
      "Head-to-head comparison of Werner Camano vs Aqua Bound Manta Ray across length charts, blade area (650 vs 661 cm²), ferrule play, and price.",
    amazonProductFocus: "Werner Camano fiberglass vs Aqua Bound Manta Ray Carbon kayak paddle",
    uniqueVisualBrief:
      "Two distinct touring kayak paddles—one slender amber fiberglass blade and one slightly wider charcoal carbon-reinforced blade—crossed cleanly on a sunlit stone lakeshore",
  },
  {
    cluster: "brand-model-kayak-paddle-sizing-guides",
    slug: "best-paddles-old-town-sportsman-fishing-kayaks",
    primaryKeyword: "best paddles for old town sportsman fishing kayaks",
    title: "Best Paddles for Old Town Sportsman Fishing Kayaks",
    metaDescription:
      "Exact 240–260cm paddle recommendations for Old Town Sportsman 106, 120, Salty PDL, and AutoPilot hulls factoring in 33.5–37 inch beam widths.",
    amazonProductFocus: "250cm 260cm fishing kayak paddle Old Town Sportsman 120 106",
    uniqueVisualBrief:
      "Heavy-duty 250cm telescoping angler kayak paddle clipped neatly beside tackle crates on a wide sand-colored fishing kayak at an early-morning lake ramp",
  },

  // Cluster 9: paddler-height-youth-petite-tall-tandem-paddles
  {
    cluster: "paddler-height-youth-petite-tall-tandem-paddles",
    slug: "best-small-shaft-kayak-paddles-petite-paddlers-small-hands",
    primaryKeyword: "best small shaft kayak paddles for petite paddlers and small hands",
    title: "Best Small-Shaft Kayak Paddles for Petite Paddlers",
    metaDescription:
      "Compare 205–220cm small-diameter (28mm) kayak paddles tailored for paddlers under 5'4\" and smaller hand spans to prevent grip cramping.",
    amazonProductFocus: "small shaft diameter kayak paddle 210cm 220cm petite paddlers",
    uniqueVisualBrief:
      "Compact 210cm slim-shaft pastel-teal fiberglass kayak paddle resting neatly across a sleek compact sit-in day-touring kayak on calm estuary water",
  },
  {
    cluster: "paddler-height-youth-petite-tall-tandem-paddles",
    slug: "best-tandem-kayak-paddles-matched-pair-sets",
    primaryKeyword: "best tandem kayak paddles and matched pair sets",
    title: "Best Tandem Kayak Paddles & Matched Two-Paddler Sets",
    metaDescription:
      "How to size bow and stern paddles for wide 32–36 inch tandem kayaks without blade clashing, plus top lightweight matched paddle pairs.",
    amazonProductFocus: "matched pair tandem kayak paddles 230cm 240cm adjustable",
    uniqueVisualBrief:
      "Matched pair of lightweight two-piece kayak paddles positioned symmetrically across bow and stern cockpits of a long bright-coral tandem kayak on a pebble beach",
  },

  // Cluster 10: kayak-measurement-ergonomics-accessories-care
  {
    cluster: "kayak-measurement-ergonomics-accessories-care",
    slug: "best-coiled-kayak-paddle-leashes-drip-ring-kits",
    primaryKeyword: "best coiled kayak paddle leashes and drip ring kits",
    title: "Best Coiled Kayak Paddle Leashes & Drip Ring Kits",
    metaDescription:
      "Compare tangle-free coiled paddle tethers, soft Velcro shaft cuffs, and tight silicone drip rings that protect carbon shafts in wind and surf.",
    amazonProductFocus: "coiled kayak paddle leash velcro cuff silicone drip rings kit",
    uniqueVisualBrief:
      "Detail editorial shot of a matte-black coiled kayak paddle leash clipped to a deck D-ring with snug rubber drip rings fitted onto a carbon paddle shaft",
  },
  {
    cluster: "kayak-measurement-ergonomics-accessories-care",
    slug: "best-4-piece-spare-emergency-deck-kayak-paddles",
    primaryKeyword: "best 4 piece spare emergency deck kayak paddles",
    title: "Best 4-Piece Spare & Emergency Deck Kayak Paddles",
    metaDescription:
      "Compact 4-piece breakdown backup paddles that secure flat under foredeck bungees for sea kayaking, open crossings, and pedal-drive emergencies.",
    amazonProductFocus: "4 piece emergency spare deck kayak paddle compact storage",
    uniqueVisualBrief:
      "Compact four-piece backup kayak paddle stowed securely inside sleek neoprene deck paddle-float pockets along the bow of a touring sea kayak on calm blue water",
  },
];

// Explicit non-image Stage 1 pilot slugs to guarantee they exist cleanly
const EXTRA_PILOT_SPECS = {
  infoPilot: {
    cluster: "kayak-measurement-ergonomics-accessories-care",
    slug: "how-to-measure-kayak-width-and-elevated-seat-height-for-paddle-length",
    primaryKeyword: "how to measure kayak width and elevated seat height for paddle length",
    title: "How to Measure Kayak Width & Seat Height for Paddle Length",
    metaDescription:
      "Step-by-step protocol to measure hull beam, inflatable tube width, and elevated seat height above the waterline so your paddle chart math is exact.",
    amazonProductFocus: "Aqua Bound Versa-Lok adjustable kayak paddle measuring fit",
  },
  transNoImgPilot: {
    cluster: "fishing-kayak-elevated-seat-paddles",
    slug: "adjustable-vs-fixed-length-fishing-kayak-paddles-compared",
    primaryKeyword: "adjustable vs fixed length fishing kayak paddles compared",
    title: "Adjustable vs Fixed-Length Fishing Kayak Paddles Compared",
    metaDescription:
      "Compare +15cm telescoping fishing paddles against fixed 250cm and 260cm carbon shafts by rigidity, weight, elevated-seat flexibility, and price.",
    amazonProductFocus: "Bending Branches Angler Ace Plus vs fixed length fishing kayak paddle",
  },
};

// Cluster targets (EXACT sum: 1,000 transactional + 1,500 informational = 2,500)
const CLUSTER_CONFIGS = [
  {
    id: "recreational-sit-in-kayak-paddles",
    transTarget: 110,
    infoTarget: 165,
    transSpecs: {
      hullTypes: [
        "10-foot sit-in recreational kayaks",
        "12-foot day-touring recreational kayaks",
        "28-inch wide recreational kayaks",
        "29-inch wide sit-in kayaks",
        "30-inch wide sit-on-top kayaks",
        "short 9-foot pond kayaks",
        "open-cockpit calm-lake kayaks",
        "wide-cockpit beginner kayaks",
        "roto-molded poly recreational kayaks",
        "thermoformed light recreational kayaks",
        "slow-moving creek recreational kayaks",
        "coastal bay calm-water recreational kayaks",
      ],
      modifiers: [
        "for 220cm paddlers",
        "for 230cm low-angle cruising",
        "for 240cm relaxed paddling",
        "with fiberglass shafts",
        "with carbon-nylon blades",
        "under 32 ounces",
        "under 100 dollars",
        "under 150 dollars",
        "with 2-piece snap ferrules",
        "for weekend lake trips",
        "for 5-foot-6 to 5-foot-10 paddlers",
        "for 6-foot-plus recreational paddlers",
      ],
    },
    infoSpecs: {
      topics: [
        "220cm vs 230cm paddle length",
        "230cm vs 240cm paddle reach",
        "recreational hull width measurement",
        "sit-in cockpit coaming clearance",
        "sit-on-top deck height offset",
        "low-angle cruising blade shape",
        "recreational paddle weight fatigue",
        "fiberglass vs aluminum shaft flex",
        "asymmetric dihedral blade flutter",
        "drip ring placement on rec shafts",
        "recreational kayak tracking yaw",
        "paddle length for 27-inch hulls",
        "paddle length for 29-inch hulls",
        "paddle length for 31-inch hulls",
        "feathering angle 0 vs 60 degrees",
        "beginner grip width spacing",
        "calm lake cadence vs wind drag",
      ],
      angles: [
        "for 5 foot 4 paddlers",
        "for 5 foot 8 paddlers",
        "for 6 foot 0 paddlers",
        "on calm inland lakes",
        "on slow meandering rivers",
        "during 3-hour day trips",
        "with low molded foam seats",
        "with raised gel seat pads",
        "in light afternoon crosswinds",
        "when upgrading from stock paddles",
      ],
    },
  },
  {
    id: "fishing-kayak-elevated-seat-paddles",
    transTarget: 115,
    infoTarget: 175,
    transSpecs: {
      hullTypes: [
        "32-inch wide fishing kayaks",
        "33-inch angler sit-on-top kayaks",
        "34-inch stadium-seat fishing kayaks",
        "35-inch pontoon-hull fishing kayaks",
        "36-inch standing fishing kayaks",
        "38-inch ultra-wide fishing skiffs",
        "pedal-drive backup fishing kayaks",
        "360-degree swivel-seat angler kayaks",
        "high-low frame-seat bass kayaks",
        "inshore saltwater marsh fishing kayaks",
        "river-current smallmouth fishing kayaks",
        "heavily rigged tournament fishing kayaks",
      ],
      modifiers: [
        "with 240-255cm telescoping ferrules",
        "with 250-260cm extended reach",
        "with built-in hook retrieval notches",
        "with printed shaft fish rulers",
        "with full carbon angler shafts",
        "with reinforced nylon push-off blades",
        "under 200 dollars for anglers",
        "for tall 6-foot-plus kayak anglers",
        "for high-position frame seats",
        "for quiet shallow-water stalking",
        "for windy reservoir fishing",
        "for heavy stand-up angler hulls",
      ],
    },
    infoSpecs: {
      topics: [
        "high-seat vs low-seat paddle length",
        "6-inch frame seat elevation math",
        "8-inch stadium seat reach penalty",
        "360-degree swivel seat offset",
        "240cm vs 250cm angler reach",
        "250cm vs 260cm wide-hull leverage",
        "telescoping ferrule sizing for fishing",
        "oversized blade torque on heavy hulls",
        "pushing off oyster bars safely",
        "hook-retrieval blade notch utility",
        "preventing gunwale knuckle strikes",
        "managing paddle drip on tackle boxes",
        "windcocking in 35-inch fishing hulls",
        "standing-to-sitting paddle transition",
        "pedal-kayak backup paddle sizing",
        "shaft stiffness for 100-lb loaded hulls",
        "one-handed drift control strokes",
        "saltwater ferrule corrosion rinsing",
      ],
      angles: [
        "on 33-inch wide fishing kayaks",
        "on 35-inch wide angler hulls",
        "on 37-inch catamaran fishing boats",
        "in high stadium-seat mode",
        "in low windy-weather seat mode",
        "for 5 foot 7 kayak anglers",
        "for 5 foot 11 kayak anglers",
        "for 6 foot 3 tall anglers",
        "during shallow marsh sight-fishing",
        "in gusty reservoir crosswinds",
      ],
    },
  },
  {
    id: "inflatable-packraft-drop-stitch-paddles",
    transTarget: 105,
    infoTarget: 155,
    transSpecs: {
      hullTypes: [
        "wide-tube PVC inflatable kayaks",
        "full drop-stitch inflatable kayaks",
        "hybrid drop-stitch floor inflatables",
        "solo touring inflatable kayaks",
        "tandem 36-inch inflatable kayaks",
        "backcountry ultralight packrafts",
        "origami folding corrugated kayaks",
        "skin-on-frame folding travel kayaks",
        "inflatable fishing kayaks with high seats",
        "airline checked-bag travel inflatables",
        "coastal bay inflatable kayaks",
      ],
      modifiers: [
        "in compact 4-piece travel breakdowns",
        "sized 230-240cm for wide side chambers",
        "sized 245-255cm for inflated high seats",
        "with corrosion-proof composite ferrules",
        "under 33 ounces for backpack carry",
        "under 120 dollars for inflatable kits",
        "with telescopic +15cm travel shafts",
        "with stiff carbon-reinforced blades",
        "with padded 4-piece carry bags",
        "replacing stock aluminum kit paddles",
        "for 2-piece vs 4-piece kayak travel",
        "for river and coastal inflatable runs",
      ],
    },
    infoSpecs: {
      topics: [
        "measuring outer inflatable tube width",
        "8-inch PVC side chamber reach offset",
        "drop-stitch thin gunwale paddle sizing",
        "inflatable high-cushion seat math",
        "230cm vs 240cm on inflatable hulls",
        "240cm vs 250cm on tandem inflatables",
        "4-piece ferrule slop inspection",
        "packraft 210cm vs 220cm length",
        "folding origami cockpit width sizing",
        "upgrading stock 86-inch aluminum paddles",
        "blade entry splash over thick tubes",
        "drip ring setup for wet inflatable decks",
        "packing 4-piece paddles in carry-on bags",
        "high-PSI floor rigidity vs blade catch",
        "tracking sway on flat-bottom inflatables",
        "inflatable tandem paddle spacing",
      ],
      angles: [
        "for 34-inch outer tube inflatables",
        "for 36-inch tandem PVC hulls",
        "for 29-inch drop-stitch touring boats",
        "with inflated bolster seats",
        "with elevated inflatable frame seats",
        "for 5 foot 5 travel paddlers",
        "for 5 foot 10 travel paddlers",
        "for 6 foot 2 inflatable paddlers",
        "on windy mountain reservoirs",
        "during airline destination trips",
      ],
    },
  },
  {
    id: "sea-touring-expedition-low-angle-paddles",
    transTarget: 100,
    infoTarget: 150,
    transSpecs: {
      hullTypes: [
        "20-inch Greenland-style sea kayaks",
        "21-inch narrow composite sea kayaks",
        "22-inch British expedition sea kayaks",
        "23-inch coastal touring kayaks",
        "24-inch transitional light-touring kayaks",
        "25-inch stable multi-day touring hulls",
        "rudder-equipped expedition sea kayaks",
        "skeg-equipped ocean touring kayaks",
        "thermoformed 14-foot day-touring kayaks",
        "17-foot open-water crossing sea kayaks",
      ],
      modifiers: [
        "with 210cm narrow-beam sizing",
        "with 215cm balanced touring length",
        "with 220cm classic low-angle reach",
        "with dihedral fiberglass blades",
        "with foam-core buoyant carbon blades",
        "with bent-shaft ergonomic touring grips",
        "with traditional Greenland carbon sticks",
        "with zero-flutter slender blades",
        "with Smart-View feathering ferrules",
        "for multi-day 15-mile crossings",
        "for 225cm tall sea kayakers",
        "with compact 2-piece carbon ferrules",
      ],
    },
    infoSpecs: {
      topics: [
        "210cm vs 215cm sea kayak sizing",
        "215cm vs 220cm low-angle efficiency",
        "narrow 21-inch beam cadence physics",
        "low-angle horizontal shaft mechanics",
        "dihedral spine flutter elimination",
        "foam-core blade buoyancy in braces",
        "Greenland paddle sizing by wingspan",
        "Euro blade vs Greenland shoulder load",
        "headwind feathering 30 vs 45 degrees",
        "high-visibility blade colors at sea",
        "cold-water carbon shaft warmth",
        "2-piece spare paddle deck stowage",
        "sculling brace blade surface area",
        "low-volume cockpit deck clearance",
        "ergonomic bent shaft wrist neutrality",
      ],
      angles: [
        "in 21-inch composite sea kayaks",
        "in 23-inch day-touring kayaks",
        "for 5 foot 4 coastal paddlers",
        "for 5 foot 9 touring paddlers",
        "for 6 foot 1 expedition paddlers",
        "across 12-knot coastal headwinds",
        "during 15-mile island crossings",
        "with 600 to 650 sq cm slender blades",
        "in tidal swell and boat wake",
        "for all-day shoulder conservation",
      ],
    },
  },
  {
    id: "high-angle-fitness-surf-whitewater-paddles",
    transTarget: 95,
    infoTarget: 140,
    transSpecs: {
      hullTypes: [
        "high-angle touring sea kayaks",
        "fast 18-inch fitness surfskis",
        "ocean surf-zone play kayaks",
        "Class III river-running whitewater kayaks",
        "creek-boating steep whitewater kayaks",
        "playboating freestyle river kayaks",
        "crossover river-day-touring kayaks",
        "fast sprint-training flatwater kayaks",
        "rock-gardening agile coastal kayaks",
        "eddy-hopping moving-water kayaks",
      ],
      modifiers: [
        "sized 194-197cm for steep control",
        "sized 200-205cm for high-angle punch",
        "sized 210cm for brisk touring cadence",
        "with wide 650-720 sq cm power blades",
        "with carbon wing-blade profiles",
        "with ergonomic neutral bent shafts",
        "with dynel-edged rock-proof blades",
        "with 30-degree whitewater feathering",
        "with 1-piece fixed carbon shafts",
        "for rapid acceleration and rolling",
        "for steep coastal wave launches",
        "for high-cadence interval training",
      ],
    },
    infoSpecs: {
      topics: [
        "why high-angle takes 10cm shorter shafts",
        "197cm vs 200cm whitewater length",
        "205cm vs 210cm high-angle touring",
        "top-hand eye-level stroke geometry",
        "wing paddle sizing for fitness speed",
        "wide power blade vs narrow blade cadence",
        "straight vs cranked bent-shaft feel",
        "30-degree vs 45-degree river feathering",
        "high-brace support in breaking surf",
        "torso rotation power generation",
        "blade catch angle close to gunwale",
        "1-piece vs 2-piece whitewater strength",
        "avoiding shoulder impingement high-angle",
        "rock-strike wear on fiberglass vs nylon",
      ],
      angles: [
        "for 5 foot 5 active paddlers",
        "for 5 foot 10 fitness paddlers",
        "for 6 foot 2 aggressive paddlers",
        "in Class II to III river rapids",
        "during coastal surf-zone launches",
        "for 5K flatwater fitness workouts",
        "on 22-inch nimble touring hulls",
        "on 25-inch crossover river boats",
        "with 620 to 700 sq cm blades",
        "for fast Eskimo roll recovery",
      ],
    },
  },
  {
    id: "adjustable-ferrule-telescoping-multi-piece-paddles",
    transTarget: 100,
    infoTarget: 150,
    transSpecs: {
      hullTypes: [
        "multi-kayak family fleets",
        "high-low adjustable-seat fishing kayaks",
        "convertible solo-tandem kayaks",
        "car-trunk compact-commuter kayaks",
        "RV and camper-van travel kayaks",
        "sharing kayaks between 5'3 and 6'1 paddlers",
        "inflatable and hardshell dual-boat owners",
        "windy coastal touring setups",
        "budget rental-fleet kayaks",
        "saltwater estuary adventure kayaks",
      ],
      modifiers: [
        "with +15cm Versa-Lok telescoping clamps",
        "with +15cm Bending Branches Plus ferrules",
        "with LeverLock infinite-feather shafts",
        "with Posi-Lok dual-button composite locks",
        "with Smart-View flush 15-degree ferrules",
        "with 210-225cm telescoping ranges",
        "with 225-240cm adjustable spans",
        "with 240-255cm extended adjustment",
        "in 4-piece airline-packable shafts",
        "versus fixed-length 1-piece paddles",
        "with zero-play saltwater sleeves",
        "for multi-seat family touring",
      ],
    },
    infoSpecs: {
      topics: [
        "Versa-Lok vs Posi-Lok ferrule mechanics",
        "LeverLock vs snap-button rigidity",
        "2-piece vs 4-piece weight penalty",
        "fixed-length vs telescoping stiffness",
        "how +15cm adjustment replaces two paddles",
        "stopping sand-jammed telescoping ferrules",
        "infinite feathering vs 3-position pins",
        "right-hand vs left-hand control feathering",
        "diagnosing center-joint ferrule wiggle",
        "saltwater maintenance for stainless clamps",
        "1-piece vs 2-piece swing weight truth",
        "choosing between 220-240 and 240-260 ranges",
        "ferrule grip comfort without blisters",
        "pack-length measurements for 4-piece shafts",
        "spare O-rings and button-spring repair",
      ],
      angles: [
        "for dual high-low fishing seats",
        "for couples sharing one kayak",
        "for trunk-packed compact cars",
        "in sandy coastal surf launches",
        "across 15-degree wind shifts",
        "for 210-225cm touring ranges",
        "for 225-240cm recreational ranges",
        "for 240-255cm wide-hull ranges",
        "on carbon vs fiberglass shafts",
        "over five seasons of heavy use",
      ],
    },
  },
  {
    id: "carbon-fiber-fiberglass-aluminum-material-paddles",
    transTarget: 100,
    infoTarget: 145,
    transSpecs: {
      hullTypes: [
        "full-carbon ultralight touring kayaks",
        "carbon-shaft nylon-blade hybrid setups",
        "fiberglass-shaft fiberglass-blade touring",
        "budget aluminum recreational packages",
        "cold-water spring and autumn paddling",
        "rocky shallow-river bottom-scraping trips",
        "long 4-hour shoulder-friendly lake paddles",
        "entry-level first-time kayak setups",
        "mid-range $150 to $250 upgrades",
        "premium $300 to $450 pro touring",
      ],
      modifiers: [
        "under 75 dollars budget tier",
        "under 125 dollars value tier",
        "under 200 dollars hybrid sweet spot",
        "under 300 dollars full fiberglass tier",
        "over 350 dollars foam-core carbon tier",
        "weighing 22 to 26 ounces ultralight",
        "weighing 27 to 31 ounces balanced",
        "with injection-molded abX II blades",
        "with hand-laid compression-molded blades",
        "for arthritis and sore-shoulder relief",
        "for 230cm all-day flatwater touring",
        "for 250cm wide fishing-hull leverage",
      ],
    },
    infoSpecs: {
      topics: [
        "carbon vs fiberglass swing weight math",
        "fiberglass vs aluminum cold-hand chill",
        "nylon vs fiberglass blade flex loss",
        "abX carbon-reinforced vs pure carbon blades",
        "how 8 ounces of paddle weight multiplies",
        "blade flutter in cheap poly paddles",
        "UV fading and composite resin care",
        "rock-chip durability carbon vs fiberglass",
        "wooden laminate vs carbon touring weight",
        "foam-core buoyancy vs flat composite blades",
        "calculating strokes per mile weight lifted",
        "shaft stiffness impact on elbow tendonitis",
        "when aluminum paddles still make sense",
        "sweet-spot price point for weekend paddlers",
        "identifying real carbon vs carbon-look wrap",
      ],
      angles: [
        "over a 6-mile lake paddle",
        "in 50-degree spring water",
        "on rocky limestone river beds",
        "for paddlers with rotator cuff pain",
        "in the under-100-dollar price bracket",
        "in the 150-to-220-dollar mid-tier",
        "in the 300-plus premium composite class",
        "on 220cm recreational shafts",
        "on 250cm long fishing shafts",
        "comparing 24 oz vs 38 oz fatigue",
      ],
    },
  },
  {
    id: "brand-model-kayak-paddle-sizing-guides",
    transTarget: 105,
    infoTarget: 165,
    transSpecs: {
      hullTypes: [
        "Old Town Sportsman 106 and 120 hulls",
        "Old Town Vapor 10 and Loon 126 kayaks",
        "Hobie Mirage Passport and Outback hulls",
        "Pelican Mustang 100X and Argo kayaks",
        "Perception Pescador Pro and JoyRide hulls",
        "Wilderness Systems Pungo 120 and Tarpon",
        "Lifetime Tamarack and Teton angler kayaks",
        "Intex Explorer K2 and Challenger K1",
        "Sea Eagle 370 and 380X inflatables",
        "Advanced Elements AdvancedFrame kayaks",
        "Oru Inlet and Bay ST folding kayaks",
        "Bonafide SS127 and Crescent LiteTackle",
      ],
      modifiers: [
        "matched with Werner sizing charts",
        "matched with Aqua Bound sizing charts",
        "matched with Bending Branches charts",
        "matched with Carlisle Magic Plus options",
        "for 5 foot 6 to 5 foot 10 owners",
        "for 6 foot plus tall owners",
        "in elevated fishing-seat position",
        "for 220-230cm recreational fit",
        "for 240-260cm wide-hull fit",
        "for lightweight carbon upgrades",
        "for 4-piece compact transport",
      ],
    },
    infoSpecs: {
      topics: [
        "Werner Paddles official sizing chart explained",
        "Aqua Bound sizing chart low vs high angle",
        "Bending Branches angler seat-height chart",
        "Carlisle and Old Town length guide",
        "NRS inflatable and river sizing chart",
        "Old Town Sportsman 120 exact paddle length",
        "Hobie Outback 34-inch backup paddle length",
        "Pelican Mustang 100X 28-inch paddle length",
        "Perception Pescador Pro high-seat sizing",
        "Wilderness Systems Pungo 120 paddle length",
        "Lifetime Tamarack 31-inch paddle fit",
        "Intex Explorer K2 36-inch paddle length",
        "Sea Eagle 370 34-inch paddle sizing",
        "Advanced Elements 32-inch cockpit sizing",
        "Oru Inlet 31-inch open-cockpit sizing",
        "Bonafide SS127 high-seat 250-260cm math",
        "Crescent LiteTackle 34-inch paddle fit",
      ],
      angles: [
        "for 5 foot 4 paddlers",
        "for 5 foot 9 paddlers",
        "for 6 foot 1 paddlers",
        "using low-angle cruising strokes",
        "using high-angle active strokes",
        "with stock floor seats",
        "with elevated stadium seat risers",
        "comparing 230cm vs 240cm options",
        "comparing 240cm vs 250cm options",
        "for 2-piece vs 4-piece storage",
      ],
    },
  },
  {
    id: "paddler-height-youth-petite-tall-tandem-paddles",
    transTarget: 90,
    infoTarget: 130,
    transSpecs: {
      hullTypes: [
        "petite women under 5 foot 2",
        "shorter paddlers 5 foot 2 to 5 foot 5",
        "kids ages 6 to 10 in youth kayaks",
        "teens ages 11 to 15 in 26-inch kayaks",
        "tall paddlers 6 foot 2 to 6 foot 6",
        "long-torso paddlers with wide shoulders",
        "seniors seeking ultralight low-effort strokes",
        "wide 34-inch recreational tandem kayaks",
        "narrow 27-inch touring tandem kayaks",
        "adult-plus-child tandem family kayaks",
      ],
      modifiers: [
        "with 28mm small-diameter shafts",
        "sized 180-200cm for youth hulls",
        "sized 205-215cm for petite touring",
        "sized 230-240cm for tall rec paddlers",
        "sized 250-260cm for tall angler hulls",
        "with reduced 80-88 sq in blade area",
        "under 28 ounces for low joint strain",
        "with ovalized ergonomic hand indexing",
        "for clash-free tandem cadence",
        "for 225cm mid-height comfort",
        "for beginner family lake trips",
      ],
    },
    infoSpecs: {
      topics: [
        "torso height vs standing height sizing",
        "why sitting height beats inseam height",
        "paddle sizing for petite paddlers under 5'3",
        "small-shaft 28mm vs standard 30mm grip",
        "youth kayak paddle lengths 180cm to 210cm",
        "paddle sizing for 6 foot 3 tall paddlers",
        "blade surface area for smaller shoulders",
        "tandem bow vs stern length differences",
        "stopping tandem blade-clashing rhythm",
        "senior-friendly low-weight paddle specs",
        "measuring palm span for shaft diameter",
        "shorter paddler in a wide 34-inch kayak",
        "tall paddler in a narrow 22-inch sea kayak",
      ],
      angles: [
        "in 24-inch touring kayaks",
        "in 29-inch recreational hulls",
        "in 34-inch fishing or tandem boats",
        "with low-angle relaxed strokes",
        "with high-angle brisk strokes",
        "to eliminate forearm grip cramping",
        "for 2-hour family lake outings",
        "using Werner vs Aqua Bound sizing",
        "comparing 210cm vs 220cm feel",
        "comparing 240cm vs 250cm leverage",
      ],
    },
  },
  {
    id: "kayak-measurement-ergonomics-accessories-care",
    transTarget: 80,
    infoTarget: 125,
    transSpecs: {
      hullTypes: [
        "coiled deck-clip paddle leashes",
        "heavy-duty silicone replacement drip rings",
        "padded 2-piece and 4-piece paddle bags",
        "deck-mounted quick-grab paddle parks",
        "neoprene paddle-shaft comfort grip wraps",
        "inflatable paddle-float self-rescue kits",
        "high-visibility reflective blade tape kits",
        "wall-mounted garage kayak paddle racks",
        "floating foam paddle buoys for kids",
      ],
      modifiers: [
        "for 28-30mm carbon fiber shafts",
        "for wide angler fishing kayaks",
        "for saltwater sea-touring durability",
        "for airline travel paddle protection",
        "under 30 dollars essential gear",
        "for dry-hand cold-weather paddling",
        "for hands-free fishing rod casting",
        "for wet-exit self-rescue drills",
        "for zero-scratch carbon finish care",
        "for wide-deck sit-on-top kayaks",
        "for four-season paddle maintenance",
      ],
    },
    infoSpecs: {
      topics: [
        "how to measure kayak beam accurately",
        "measuring elevated seat rise off waterline",
        "how to measure torso sitting height",
        "elbow-90-degree hand spacing check",
        "signs your kayak paddle is too long",
        "signs your kayak paddle is too short",
        "how feathering angles work in crosswinds",
        "fixing wrist bending and forearm ache",
        "fixing rotator cuff strain while paddling",
        "where to position silicone drip rings",
        "how to rinse and store ferrule joints",
        "securing a coiled paddle leash safely",
        "checking blade throat immersion depth",
      ],
      angles: [
        "with a rigid tape measure at home",
        "before ordering your first paddle online",
        "on wide recreational and fishing hulls",
        "on inflated multi-chamber kayaks",
        "for low-angle distance touring",
        "for high-angle fitness strokes",
        "in gusty coastal headwinds",
        "to protect carbon shafts from cracks",
        "during solo cold-water launches",
        "for clean snag-free fishing ergonomics",
      ],
    },
  },
];

const TRANS_TITLE_PREFIXES = [
  "Best",
  "Top-Rated",
  "Buyer's Guide:",
  "Reviewed:",
  "Compare",
];

const INFO_TITLE_TEMPLATES = [
  (topic, angle) => `${cap(topic)} ${angle}: Complete Sizing Guide`,
  (topic, angle) => `How ${cap(topic)} Works ${angle}`,
  (topic, angle) => `${cap(topic)} Explained ${angle}`,
  (topic, angle) => `Understanding ${cap(topic)} ${angle}`,
  (topic, angle) => `${cap(topic)} Breakdown ${angle}`,
  (topic, angle) => `Sizing Guide: ${cap(topic)} ${angle}`,
];

function cap(str) {
  return str
    .split(/\s+/)
    .map((w, i) => {
      if (["vs", "for", "on", "in", "of", "to", "and", "or", "with", "at", "the", "a"].includes(w.toLowerCase()) && i > 0) {
        return w.toLowerCase();
      }
      if (/^\d+(cm|mm|oz|in|lb|k)$/i.test(w)) return w;
      return w.charAt(0).toUpperCase() + w.slice(1);
    })
    .join(" ");
}

const usedSlugs = new Set();
const usedKeywords = new Set();
const usedTokenBags = new Set();
const usedTitles = new Set();
const usedDescs = new Set();

const plan = [];
let nextId = 1;

function registerItem(item) {
  const slug = slugify(item.slug);
  const kw = item.primaryKeyword.toLowerCase().trim();
  const bag = `${item.type}::${normalizeBag(kw)}`;
  if (
    usedSlugs.has(slug) ||
    usedKeywords.has(kw) ||
    usedTokenBags.has(bag) ||
    usedTitles.has(item.title) ||
    usedDescs.has(item.metaDescription)
  ) {
    return false;
  }
  usedSlugs.add(slug);
  usedKeywords.add(kw);
  usedTokenBags.add(bag);
  usedTitles.add(item.title);
  usedDescs.add(item.metaDescription);

  plan.push({
    id: nextId++,
    type: item.type,
    cluster: item.cluster,
    slug,
    primaryKeyword: kw,
    secondaryKeywords: item.secondaryKeywords,
    searchIntentSummary: item.searchIntentSummary,
    title: item.title,
    metaDescription: item.metaDescription,
    relatedClusterSlugs: [],
    amazonProductFocus: item.amazonProductFocus,
    targetWords: item.type === "transactional" ? "1200-1800" : "900-1300",
    minWords: item.type === "transactional" ? 1100 : 850,
    requiresImage: Boolean(item.requiresImage),
    uniqueVisualBrief: item.requiresImage ? item.uniqueVisualBrief : null,
    status: "pending",
  });
  return true;
}

// 1. Register the EXACT 20 flagship requiresImage:true transactional items first
for (const f of FLAGSHIP_IMAGE_ITEMS) {
  const ok = registerItem({
    type: "transactional",
    cluster: f.cluster,
    slug: f.slug,
    primaryKeyword: f.primaryKeyword,
    secondaryKeywords: [
      `${f.primaryKeyword} sizing`,
      `${f.cluster.replace(/-/g, " ")} comparison`,
      "werner aqua bound bending branches chart",
      "kayak paddle weight and ferrule specs",
    ],
    searchIntentSummary: `Commercial paddle comparison helping buyers choose ${f.primaryKeyword} by exact centimeter fit, shaft material, ferrule rigidity, and budget.`,
    title: f.title,
    metaDescription: f.metaDescription,
    amazonProductFocus: f.amazonProductFocus,
    requiresImage: true,
    uniqueVisualBrief: f.uniqueVisualBrief,
  });
  if (!ok) throw new Error(`Failed to register flagship image item: ${f.slug}`);
}

// 2. Register the 2 explicit non-image Stage 1 pilot items
registerItem({
  type: "informational",
  cluster: EXTRA_PILOT_SPECS.infoPilot.cluster,
  slug: EXTRA_PILOT_SPECS.infoPilot.slug,
  primaryKeyword: EXTRA_PILOT_SPECS.infoPilot.primaryKeyword,
  secondaryKeywords: [
    "measure kayak beam width inches",
    "elevated fishing seat paddle length offset",
    "kayak seat height above waterline",
    "low angle vs high angle sizing math",
  ],
  searchIntentSummary:
    "Step-by-step educational measurement protocol explaining how to measure kayak hull beam and elevated frame-seat height to compute exact centimeter paddle length.",
  title: EXTRA_PILOT_SPECS.infoPilot.title,
  metaDescription: EXTRA_PILOT_SPECS.infoPilot.metaDescription,
  amazonProductFocus: EXTRA_PILOT_SPECS.infoPilot.amazonProductFocus,
  requiresImage: false,
  uniqueVisualBrief: null,
});

registerItem({
  type: "transactional",
  cluster: EXTRA_PILOT_SPECS.transNoImgPilot.cluster,
  slug: EXTRA_PILOT_SPECS.transNoImgPilot.slug,
  primaryKeyword: EXTRA_PILOT_SPECS.transNoImgPilot.primaryKeyword,
  secondaryKeywords: [
    "telescoping fishing kayak paddle rigidity",
    "fixed 250cm vs 240-255cm adjustable paddle",
    "high low fishing seat paddle comparison",
    "carbon shaft angler paddle weight",
  ],
  searchIntentSummary:
    "Commercial head-to-head buying guide comparing +15cm adjustable telescoping fishing paddles against fixed-length shafts for wide angler kayaks.",
  title: EXTRA_PILOT_SPECS.transNoImgPilot.title,
  metaDescription: EXTRA_PILOT_SPECS.transNoImgPilot.metaDescription,
  amazonProductFocus: EXTRA_PILOT_SPECS.transNoImgPilot.amazonProductFocus,
  requiresImage: false,
  uniqueVisualBrief: null,
});

// 3. Fill every cluster to its exact transactional & informational target counts
for (const cfg of CLUSTER_CONFIGS) {
  const existingTrans = plan.filter((p) => p.cluster === cfg.id && p.type === "transactional").length;
  const existingInfo = plan.filter((p) => p.cluster === cfg.id && p.type === "informational").length;

  let tAdded = existingTrans;
  let tIdx = 0;
  for (let h = 0; h < cfg.transSpecs.hullTypes.length && tAdded < cfg.transTarget; h++) {
    for (let m = 0; m < cfg.transSpecs.modifiers.length && tAdded < cfg.transTarget; m++) {
      const hull = cfg.transSpecs.hullTypes[h];
      const mod = cfg.transSpecs.modifiers[m];
      const prefix = TRANS_TITLE_PREFIXES[(h + m) % TRANS_TITLE_PREFIXES.length];
      const rawKw = `best kayak paddles for ${hull} ${mod}`;
      const slug = slugify(`${hull}-${mod}-kayak-paddles`);
      const shortHull = cap(hull.replace(/\bkayaks?\b/gi, "").replace(/\s+/g, " ").trim());
      const shortMod = cap(mod);
      const title = clampText(`${prefix} ${shortHull} Paddles ${shortMod}`, 78);
      const desc = clampText(
        `Compare manufacturer-sized paddles for ${hull} ${mod}. Exact centimeter charts, swing weights, ferrule tests, and Amazon US/ES picks.`,
        155
      );
      const ok = registerItem({
        type: "transactional",
        cluster: cfg.id,
        slug,
        primaryKeyword: rawKw,
        secondaryKeywords: [
          `${hull} paddle length chart`,
          `kayak paddles ${mod}`,
          `${hull} carbon vs fiberglass paddle`,
          "adjustable vs fixed kayak paddle fit",
        ],
        searchIntentSummary: `Commercial buying comparison of kayak paddles tailored for ${hull} ${mod} evaluated by length, weight, shaft stiffness, and budget.`,
        title,
        metaDescription: desc,
        amazonProductFocus: `kayak paddle for ${hull} ${mod}`,
        requiresImage: false,
        uniqueVisualBrief: null,
      });
      if (ok) tAdded++;
      tIdx++;
    }
  }
  if (tAdded !== cfg.transTarget) {
    throw new Error(`Cluster ${cfg.id} trans count mismatch: ${tAdded}/${cfg.transTarget}`);
  }

  let iAdded = existingInfo;
  for (let t = 0; t < cfg.infoSpecs.topics.length && iAdded < cfg.infoTarget; t++) {
    for (let a = 0; a < cfg.infoSpecs.angles.length && iAdded < cfg.infoTarget; a++) {
      const topic = cfg.infoSpecs.topics[t];
      const angle = cfg.infoSpecs.angles[a];
      const rawKw = `${topic} ${angle} kayak paddle`;
      const slug = slugify(`${topic}-${angle}`);
      const tpl = INFO_TITLE_TEMPLATES[(t + a) % INFO_TITLE_TEMPLATES.length];
      let title = clampText(tpl(topic, angle), 78);
      if (/\bbest\b/i.test(title)) {
        title = title.replace(/\bbest\b/gi, "Ideal");
      }
      const desc = clampText(
        `Technical breakdown of ${topic} ${angle}. Exact cm formulas, seat-height offsets, brand chart checks, and ergonomic setup steps.`,
        155
      );
      const ok = registerItem({
        type: "informational",
        cluster: cfg.id,
        slug,
        primaryKeyword: rawKw,
        secondaryKeywords: [
          `${topic} chart`,
          `kayak paddle sizing ${angle}`,
          "seat height and hull beam math",
          "low angle vs high angle paddle length",
        ],
        searchIntentSummary: `Educational sizing and measurement guide explaining ${topic} ${angle} with manufacturer chart data and practical on-water setup steps.`,
        title,
        metaDescription: desc,
        amazonProductFocus: `${topic} ${angle} kayak paddle gear`,
        requiresImage: false,
        uniqueVisualBrief: null,
      });
      if (ok) iAdded++;
    }
  }
  if (iAdded !== cfg.infoTarget) {
    throw new Error(`Cluster ${cfg.id} info count mismatch: ${iAdded}/${cfg.infoTarget}`);
  }
}

// 4. Wire Zero-Orphan Bidirectional Ring + Info->Trans Funnel Interlinking inside each cluster
for (const cfg of CLUSTER_CONFIGS) {
  const clusterTrans = plan.filter((p) => p.cluster === cfg.id && p.type === "transactional");
  const clusterInfo = plan.filter((p) => p.cluster === cfg.id && p.type === "informational");

  // Ring inside transactional + link to sibling informational
  for (let i = 0; i < clusterTrans.length; i++) {
    const item = clusterTrans[i];
    const next1 = clusterTrans[(i + 1) % clusterTrans.length].slug;
    const next2 = clusterTrans[(i + 2) % clusterTrans.length].slug;
    const prev1 = clusterTrans[(i - 1 + clusterTrans.length) % clusterTrans.length].slug;
    const infoMatch = clusterInfo[i % clusterInfo.length].slug;
    item.relatedClusterSlugs = Array.from(new Set([next1, next2, prev1, infoMatch])).filter(
      (s) => s !== item.slug
    );
  }

  // Ring inside informational + funnel links to 2 cluster transactional pages
  for (let i = 0; i < clusterInfo.length; i++) {
    const item = clusterInfo[i];
    const nextInfo = clusterInfo[(i + 1) % clusterInfo.length].slug;
    const prevInfo = clusterInfo[(i - 1 + clusterInfo.length) % clusterInfo.length].slug;
    const trans1 = clusterTrans[i % clusterTrans.length].slug;
    const trans2 = clusterTrans[(i + 7) % clusterTrans.length].slug;
    item.relatedClusterSlugs = Array.from(new Set([trans1, trans2, nextInfo, prevInfo])).filter(
      (s) => s !== item.slug
    );
  }
}

// Save compact 1-line-per-object JSON to data/seo-plan.json
const lines = [
  "[",
  ...plan.map((item, idx) => `  ${JSON.stringify(item)}${idx < plan.length - 1 ? "," : ""}`),
  "]",
];
fs.writeFileSync(PLAN_PATH, lines.join("\n") + "\n", "utf8");

const transCount = plan.filter((i) => i.type === "transactional").length;
const infoCount = plan.filter((i) => i.type === "informational").length;
const imgCount = plan.filter((i) => i.requiresImage === true).length;
console.log(
  `Built data/seo-plan.json: ${plan.length} total (${transCount} transactional, ${infoCount} informational, ${imgCount} requiresImage:true).`
);
