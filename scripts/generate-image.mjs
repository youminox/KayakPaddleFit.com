#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for KayakPaddleFit.com
 * STRICT SAFETY RULES:
 * 1. ONLY runs for items with type === "transactional" AND requiresImage === true.
 * 2. HARD CEILING: MAX_TOTAL_IMAGES = 20 across the entire project. Blocks any API call once 20 images exist.
 * 3. Calls Supabase Edge Function `kayakpaddlefit-images` (gpt-image-2.5-flare, quality="low", output_format="webp").
 * 4. Compresses via `sharp` to strictly < 100 KB (< 102,400 bytes) and logs distinct visual specs in data/used-image-prompts.json.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT = "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/kayakpaddlefit-images";
const TOKEN = process.env.KPF_IMG_TOKEN || "kpf-img-2026";
const MAX_BYTES = 100 * 1024; // 102,400 bytes strict ceiling
export const MAX_TOTAL_IMAGES = 20;

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");
const SEO_PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm documentary eye-level framing along a calm lakeside wooden launch pier",
  "50mm shallow depth-of-field close-up highlighting carbon-weave shaft and blade dihedral ridge",
  "three-quarter wide editorial outdoor view showing kayak cockpit, elevated seat, and paddle geometry",
  "clean 45-degree overhead perspective showing paddle ferrule alignment and blade profile",
  "40mm candid diagonal shot angled down toward kayak foredeck bungees and wet pebbles",
  "85mm crisp detail view emphasizing ferrule clamp graduations and silicone drip rings",
  "low-angle shoreline framing along smooth river boulders beside touring gear",
  "side-profile natural-light framing emphasizing full shaft length across wide hull gunwales",
  "flat-lay dockside gear check composition with 4-piece paddle sections and dry duffel",
  "three-quarter tight framing highlighting asymmetric curved blade tip with fresh water droplets",
];

const LIGHTINGS = [
  "soft diffused sunrise mist over glass-flat mountain lake water",
  "crisp neutral 5000K daytime coastal overcast light with gentle natural reflections",
  "warm late-afternoon golden-hour sun angling across rippling estuary water",
  "bright clear morning sunlight illuminating translucent fiberglass blades",
  "cool alpine blue-hour twilight with crisp highlights along matte carbon fiber",
  "clean Scandinavian northern lakeside daylight with soft natural shadows",
  "dappled creekside shade filtering through cedar and pine branches",
];

const SETTINGS = [
  "quiet Pacific Northwest fjord wooden launch dock with evergreen shoreline",
  "sunlit coastal salt-marsh kayak launch ramp with cordgrass and tidal creek",
  "crystal-clear rocky alpine lake pebble beach with distant pine ridge",
  "weathered cedar boathouse workbench overlooking a calm harbor cove",
  "sandy coastal bay shoreline with gentle low-tide ripples",
  "scenic slow-moving limestone river gravel bar bordered by sycamore trees",
  "cypress-lined freshwater angler cove with glassy morning reflections",
  "clean stone coastal kayak ramp with rugged granite ledges",
  "minimalist Nordic timber kayak rack beside a bright blue lake",
  "open gravel backcountry river put-in with waterproof gear packs",
];

const PALETTES = [
  "deep Pacific slate, glacier teal, warm cedar wood, and sunlit amber",
  "matte carbon charcoal, seafoam emerald, crisp whitewater foam, and cool stone",
  "rescue coral-orange, dark navy hull accents, weathered gray dock timber, and pale sky",
  "olive angler green, matte black carbon, sand-tan marsh grass, and golden sunlight",
  "cobalt blue inflatable vinyl, bright yellow fiberglass blade, pale river gravel, and pine green",
  "crimson composite sea kayak, amber translucent blade, wet dark basalt, and silver mist",
  "warm driftwood taupe, turquoise estuary shallow water, matte graphite, and ivory highlights",
  "slate-blue drop-stitch deck, brushed anodized silver, moss green, and crisp morning light",
];

export function loadUsedPrompts() {
  if (!fs.existsSync(USED_PROMPTS_PATH)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    return Array.isArray(raw) ? raw : [];
  } catch {
    return [];
  }
}

export function saveUsedPrompts(list) {
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(list, null, 2) + "\n", "utf8");
}

export function countExistingImagesOnDisk() {
  if (!fs.existsSync(OUT_DIR)) return 0;
  return fs.readdirSync(OUT_DIR).filter((f) => f.endsWith(".webp")).length;
}

function buildUniquePromptParts(item, index, usedPrompts) {
  const usedSignatures = new Set(usedPrompts.map((u) => u.signature));
  let chosen = null;

  for (let offset = 0; offset < 64; offset++) {
    const aIdx = (index + offset) % CAMERA_ANGLES.length;
    const lIdx = (index * 3 + offset + 1) % LIGHTINGS.length;
    const sIdx = (index * 5 + offset + 2) % SETTINGS.length;
    const pIdx = (index * 7 + offset + 3) % PALETTES.length;
    const signature = `${aIdx}-${lIdx}-${sIdx}-${pIdx}`;
    if (!usedSignatures.has(signature) || offset === 63) {
      chosen = {
        angle: CAMERA_ANGLES[aIdx],
        lighting: LIGHTINGS[lIdx],
        setting: SETTINGS[sIdx],
        palette: PALETTES[pIdx],
        signature,
      };
      break;
    }
  }

  const subject = item.uniqueVisualBrief || item.amazonProductFocus || item.title;
  const action =
    "authentic outdoor editorial kayaking gear photograph with realistic paddle proportions, true composite weave or fiberglass translucency, and strictly zero brand logos or readable text";
  const prompt = `${subject}, ${action}, ${chosen.angle}, set at a ${chosen.setting}, ${chosen.lighting}, color palette of ${chosen.palette}`;

  return {
    slug: item.slug,
    subject,
    action,
    setting: chosen.setting,
    lighting: chosen.lighting,
    palette: chosen.palette,
    angle: chosen.angle,
    signature: chosen.signature,
    prompt,
  };
}

async function optimizeWebpUnder100KB(buffer) {
  let width = 840;
  let quality = 74;
  let out = await sharp(buffer)
    .resize({ width, withoutEnlargement: true })
    .webp({ quality, effort: 6 })
    .toBuffer();

  while (out.length >= MAX_BYTES && quality > 28) {
    quality -= 8;
    if (quality <= 46 && width > 680) width = 680;
    out = await sharp(buffer)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 6 })
      .toBuffer();
  }

  if (out.length >= MAX_BYTES) {
    out = await sharp(buffer)
      .resize({ width: 560, withoutEnlargement: true })
      .webp({ quality: 28, effort: 6 })
      .toBuffer();
  }

  const meta = await sharp(out).metadata();
  return {
    buffer: out,
    bytes: out.length,
    width: meta.width || width,
    height: meta.height || Math.round((width * 2) / 3),
  };
}

export async function generateImageForItem(item, index, usedPrompts) {
  if (!item || item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(
      `FORBIDDEN: Image generation is strictly prohibited unless type==="transactional" && requiresImage===true (${item?.slug})`
    );
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  if (fs.existsSync(outPath)) {
    const stat = fs.statSync(outPath);
    if (stat.size > 0 && stat.size < MAX_BYTES) {
      const meta = await sharp(outPath).metadata();
      return {
        slug: item.slug,
        imagePath: `/images/articles/${item.slug}.webp`,
        bytes: stat.size,
        width: meta.width || 840,
        height: meta.height || 560,
        cached: true,
      };
    }
  }

  // HARD PROJECT-WIDE IMAGE CAP GUARD (MAX_TOTAL_IMAGES = 20)
  const existingDiskCount = countExistingImagesOnDisk();
  const existingLoggedSlugs = new Set(usedPrompts.map((u) => u.slug));
  if (
    existingDiskCount >= MAX_TOTAL_IMAGES ||
    (!existingLoggedSlugs.has(item.slug) && existingLoggedSlugs.size >= MAX_TOTAL_IMAGES)
  ) {
    throw new Error(
      `STRICT IMAGE CAP REACHED (${existingDiskCount}/${MAX_TOTAL_IMAGES} on disk, ${existingLoggedSlugs.size}/${MAX_TOTAL_IMAGES} logged): Blocking API call for ${item.slug}`
    );
  }

  const parts = buildUniquePromptParts(item, index, usedPrompts);

  let data = null;
  let lastErr = null;
  const delays = [3000, 8000, 15000, 25000];
  for (let attempt = 0; attempt <= delays.length; attempt++) {
    try {
      const res = await fetch(ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-kpf-token": TOKEN,
        },
        body: JSON.stringify({
          slug: item.slug,
          prompt: parts.prompt,
          size: "landscape",
        }),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.ok && json.b64_json) {
        data = json;
        break;
      }
      const errText = String(json.error || res.status);
      lastErr = new Error(`Image API failed for ${item.slug}: ${errText}`);
      if (/billing|insufficient_quota|invalid_api_key|model_not_found/i.test(errText)) {
        throw lastErr;
      }
      if (res.status < 500 && res.status !== 429) break;
    } catch (err) {
      lastErr = err;
      if (/billing|insufficient_quota|invalid_api_key|model_not_found/i.test(String(err))) throw err;
    }
    if (attempt < delays.length) {
      await new Promise((r) => setTimeout(r, delays[attempt]));
    }
  }

  if (!data?.b64_json) {
    throw lastErr || new Error(`Image API failed for ${item.slug}`);
  }

  const rawBuf = Buffer.from(data.b64_json, "base64");
  const opt = await optimizeWebpUnder100KB(rawBuf);
  if (opt.bytes >= MAX_BYTES) {
    throw new Error(`Optimized image still >= 100 KB (${opt.bytes} bytes) for ${item.slug}`);
  }

  fs.writeFileSync(outPath, opt.buffer);

  const record = {
    slug: item.slug,
    subject: parts.subject,
    action: parts.action,
    setting: parts.setting,
    lighting: parts.lighting,
    palette: parts.palette,
    angle: parts.angle,
    signature: parts.signature,
    prompt: parts.prompt,
    model: data.model || "gpt-image-2.5-flare",
    quality: "low",
    output_format: "webp",
    bytes: opt.bytes,
    width: opt.width,
    height: opt.height,
    createdAt: new Date().toISOString(),
  };

  const existingIdx = usedPrompts.findIndex((u) => u.slug === item.slug);
  if (existingIdx >= 0) usedPrompts[existingIdx] = record;
  else usedPrompts.push(record);

  return {
    slug: item.slug,
    imagePath: `/images/articles/${item.slug}.webp`,
    bytes: opt.bytes,
    width: opt.width,
    height: opt.height,
    cached: false,
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const slug = process.argv[2];
  if (!slug) {
    console.error("Usage: node scripts/generate-image.mjs <transactional-slug>");
    process.exit(1);
  }
  const plan = JSON.parse(fs.readFileSync(SEO_PLAN_PATH, "utf8"));
  const idx = plan.findIndex((i) => i.slug === slug);
  if (idx < 0) {
    console.error(`Slug not found in data/seo-plan.json: ${slug}`);
    process.exit(1);
  }
  const used = loadUsedPrompts();
  const result = await generateImageForItem(plan[idx], idx, used);
  saveUsedPrompts(used);
  console.log(JSON.stringify(result, null, 2));
}
