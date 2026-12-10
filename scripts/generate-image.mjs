#!/usr/bin/env node
/**
 * Automated Realistic Image Pipeline (< 100 KB WebP) for RecordShelfPlanner.com
 * STRICT RULE: ONLY runs for items with type === "transactional" and requiresImage === true.
 * Calls Supabase Edge Function `recordshelfplanner-images` (gpt-image-2.5-flare, quality="low", output_format="webp"),
 * compresses via `sharp` to strictly < 100 KB (< 102,400 bytes), and enforces anti-similarity in data/used-image-prompts.json.
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const ENDPOINT =
  "https://ehwjvuhbimqakvzqbvvg.supabase.co/functions/v1/recordshelfplanner-images";
const TOKEN = "rsp-img-2026";
const MAX_BYTES = 100 * 1024; // Strict < 100 KB ceiling

const OUT_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");

fs.mkdirSync(OUT_DIR, { recursive: true });
fs.mkdirSync(path.dirname(USED_PROMPTS_PATH), { recursive: true });

const CAMERA_ANGLES = [
  "35mm documentary eye-level shot inside a bright home listening room",
  "50mm shallow depth-of-field close-up focusing on vinyl jacket spines and archival sleeves",
  "three-quarter wide editorial interior perspective showing upright LP shelves and warm wood grain",
  "low-angle architectural shot highlighting sturdy cabinet legs, steel framing, and floor clearance",
  "high-angle diagonal perspective looking down into neatly organized record crates and divider tabs",
  "straight-on symmetrical framing of an audiophile media console and organized 12-inch vinyl bays",
  "tight 85mm material detail shot highlighting crystal-clear outer poly sleeves and beveled wood dividers",
  "40mm candid room view showing a collector's living-room shelving wall in natural daylight",
];

const LIGHTINGS = [
  "soft diffused morning daylight streaming through sheer curtains",
  "warm golden late-afternoon window sun casting gentle architectural shadows",
  "crisp overcast skylight illumination across natural wood and matte black steel",
  "warm 3000K architectural accent lamp glow highlighting walnut grain and brass hardware",
  "balanced neutral daylight studio lighting revealing realistic sleeve sheen and paper texture",
  "soft indirect north-facing window light in a quiet mid-century living room",
];

const SETTINGS = [
  "mid-century American living room with white oak hardwood floors and plaster walls",
  "bright urban loft apartment listening corner with warm brick accent and clean baseboards",
  "sunlit home audio study with natural linen rug and acoustic wood slat wall",
  "minimalist Scandinavian-inspired media room with pale birch flooring and soft cream drywall",
  "cozy residential den beside a matte-painted shelving alcove and potted ficus plant",
  "clean collector's archival storage closet with painted wood trim and neutral tile flooring",
];

const PALETTES = [
  "rich American walnut, matte black steel, warm alabaster wall, muted vintage sleeve edges",
  "natural white oak, brushed brass hardware, soft ivory wall, crystal-clear poly reflections",
  "charcoal powder-coated aluminum, warm birch plywood, light gray stone floor, neutral cream",
  "honey bamboo slats, matte obsidian turntable plinth, warm linen rug, soft sage tones",
  "espresso stained ash, satin nickel latches, warm taupe drywall, translucent rice-paper sheen",
  "pale maple cabinetry, matte white archival dividers, natural cork accents, oak flooring",
];

const ACTIONS = [
  "neatly filled upright with a realistic mix of single LPs and thicker double gatefold jackets",
  "arranged with comfortable finger-flip browsing slack and crisp protruding divider tabs",
  "positioned flush against the front edge of the bay with uniform archival outer sleeves",
  "opened cleanly to showcase foam-lined corners and upright protected 12-inch records",
  "paired beside a belt-drive turntable and minimalist stereo amplifier in an active listening setup",
  "stacked cleanly with heavy-duty vertical bookend support keeping every spine at 90 degrees",
];

let usedCache = null;
let usedSigSet = null;

export function loadUsedPrompts() {
  if (usedCache) return usedCache;
  if (!fs.existsSync(USED_PROMPTS_PATH)) {
    usedCache = [];
    usedSigSet = new Set();
    return usedCache;
  }
  try {
    const raw = JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"));
    usedCache = Array.isArray(raw) ? raw : [];
    usedSigSet = new Set(usedCache.map((u) => u.signature));
    return usedCache;
  } catch {
    usedCache = [];
    usedSigSet = new Set();
    return usedCache;
  }
}

export function saveUsedPrompts() {
  if (!usedCache) return;
  fs.writeFileSync(USED_PROMPTS_PATH, JSON.stringify(usedCache, null, 2) + "\n", "utf8");
}

function pickUniqueCombo(item) {
  loadUsedPrompts();
  for (let offset = 0; offset < 400; offset++) {
    const idx = item.id * 7 + offset * 13;
    const camera = CAMERA_ANGLES[idx % CAMERA_ANGLES.length];
    const lighting = LIGHTINGS[(idx + 2) % LIGHTINGS.length];
    const setting = SETTINGS[(idx + 3) % SETTINGS.length];
    const palette = PALETTES[(idx + 5) % PALETTES.length];
    const action = ACTIONS[(idx + 1) % ACTIONS.length];
    const signature = `${camera}|${lighting}|${setting}|${palette}|${action}`;
    if (!usedSigSet.has(signature)) {
      usedSigSet.add(signature);
      return { camera, lighting, setting, palette, action, signature };
    }
  }
  const fallbackSig = `unique-${item.id}-${Date.now()}`;
  usedSigSet.add(fallbackSig);
  return {
    camera: CAMERA_ANGLES[item.id % CAMERA_ANGLES.length],
    lighting: LIGHTINGS[item.id % LIGHTINGS.length],
    setting: SETTINGS[item.id % SETTINGS.length],
    palette: PALETTES[item.id % PALETTES.length],
    action: ACTIONS[item.id % ACTIONS.length],
    signature: fallbackSig,
  };
}

async function compressUnder100KB(buffer, outPath) {
  let width = 960;
  let quality = 74;

  for (let attempt = 0; attempt < 16; attempt++) {
    const out = await sharp(buffer)
      .resize({ width, withoutEnlargement: true })
      .webp({ quality, effort: 5 })
      .toBuffer({ resolveWithObject: true });

    if (out.data.length < MAX_BYTES) {
      fs.writeFileSync(outPath, out.data);
      return {
        bytes: out.data.length,
        width: out.info.width,
        height: out.info.height,
      };
    }

    if (quality > 44) {
      quality -= 6;
    } else {
      width = Math.max(600, width - 80);
      quality = 62;
    }
  }

  const finalOut = await sharp(buffer)
    .resize({ width: 640, withoutEnlargement: true })
    .webp({ quality: 40, effort: 6 })
    .toBuffer({ resolveWithObject: true });

  if (finalOut.data.length >= MAX_BYTES) {
    throw new Error(`Image remained >= 100 KB (${finalOut.data.length} bytes)`);
  }
  fs.writeFileSync(outPath, finalOut.data);
  return {
    bytes: finalOut.data.length,
    width: finalOut.info.width,
    height: finalOut.info.height,
  };
}

export async function generateImageForItem(item) {
  // HARD GUARD: NEVER call image API for informational articles!
  if (item.type !== "transactional" || item.requiresImage !== true) {
    throw new Error(`BLOCKED: Attempted to generate image for non-transactional item ${item.slug}`);
  }

  const outPath = path.join(OUT_DIR, `${item.slug}.webp`);
  const publicPath = `/images/articles/${item.slug}.webp`;

  // Resume support: if already exists and < 100 KB, reuse without re-calling API
  if (fs.existsSync(outPath)) {
    const stat = fs.statSync(outPath);
    if (stat.size > 0 && stat.size < MAX_BYTES) {
      const meta = await sharp(outPath).metadata();
      return {
        imagePath: publicPath,
        bytes: stat.size,
        width: meta.width || 960,
        height: meta.height || 640,
        reused: true,
      };
    }
  }

  const combo = pickUniqueCombo(item);
  const prompt = [
    item.uniqueVisualBrief || `Realistic photograph of ${item.amazonProductFocus} for vinyl LP storage`,
    `Action/composition: ${combo.action}`,
    `Setting: ${combo.setting}`,
    `Lighting: ${combo.lighting}`,
    `Color palette: ${combo.palette}`,
    `Camera: ${combo.camera}`,
  ].join(". ");

  const res = await fetch(ENDPOINT, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-rsp-token": TOKEN,
    },
    body: JSON.stringify({
      slug: item.slug,
      prompt,
      size: "landscape",
    }),
  });

  const json = await res.json().catch(() => ({}));
  if (!res.ok || !json?.ok || !json?.b64_json) {
    throw new Error(
      `Image API failed (HTTP ${res.status}) for ${item.slug}: ${json?.error || "unknown error"}`
    );
  }

  const rawBuf = Buffer.from(json.b64_json, "base64");
  const compressed = await compressUnder100KB(rawBuf, outPath);

  loadUsedPrompts();
  usedCache.push({
    id: item.id,
    slug: item.slug,
    subject: item.uniqueVisualBrief,
    action: combo.action,
    setting: combo.setting,
    lighting: combo.lighting,
    palette: combo.palette,
    cameraAngle: combo.camera,
    signature: combo.signature,
    bytes: compressed.bytes,
    width: compressed.width,
    height: compressed.height,
    createdAt: new Date().toISOString(),
  });

  return {
    imagePath: publicPath,
    bytes: compressed.bytes,
    width: compressed.width,
    height: compressed.height,
    reused: false,
  };
}
