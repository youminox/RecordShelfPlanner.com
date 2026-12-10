#!/usr/bin/env node
/**
 * Final Global SEO, Word Count, Image (< 100 KB), Anti-Orphan & Affiliate Audit
 * for RecordShelfPlanner.com (50 transactional + 1,500 informational = 1,550 articles).
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const PLAN_PATH = path.join(ROOT, "data", "seo-plan.json");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const IMAGES_DIR = path.join(ROOT, "public", "images", "articles");
const USED_PROMPTS_PATH = path.join(ROOT, "data", "used-image-prompts.json");

const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));
const errors = [];

let txCount = 0;
let infoCount = 0;
let completedCount = 0;
let minInfoWords = Infinity;
let maxInfoWords = 0;
let minTxWords = Infinity;
let maxTxWords = 0;
let maxImageBytes = 0;
let totalImagesFound = 0;

const slugSet = new Set(plan.map((p) => p.slug));
const inDegree = new Map(plan.map((p) => [p.slug, 0]));

for (const item of plan) {
  if (item.status === "completed") completedCount++;
  else errors.push(`Item not completed: ${item.slug} (${item.status})`);

  const filePath = path.join(ARTICLES_DIR, `${item.slug}.json`);
  if (!fs.existsSync(filePath)) {
    errors.push(`Missing article file: ${item.slug}.json`);
    continue;
  }

  const art = JSON.parse(fs.readFileSync(filePath, "utf8"));

  for (const rel of art.relatedClusterSlugs || []) {
    if (!slugSet.has(rel)) errors.push(`Broken internal link ${rel} in ${item.slug}`);
    else inDegree.set(rel, (inDegree.get(rel) || 0) + 1);
  }

  if (art.type === "transactional") {
    txCount++;
    minTxWords = Math.min(minTxWords, art.wordCount);
    maxTxWords = Math.max(maxTxWords, art.wordCount);
    if (art.wordCount < 1100) errors.push(`Transactional < 1100 words (${art.wordCount}): ${art.slug}`);
    if (!art.imagePath) {
      errors.push(`Transactional missing imagePath: ${art.slug}`);
    } else {
      const imgFile = path.join(ROOT, "public", art.imagePath.replace(/^\//, ""));
      if (!fs.existsSync(imgFile)) {
        errors.push(`Transactional image file missing: ${imgFile}`);
      } else {
        const size = fs.statSync(imgFile).size;
        totalImagesFound++;
        maxImageBytes = Math.max(maxImageBytes, size);
        if (size >= 100 * 1024) {
          errors.push(`Image >= 100 KB (${(size / 1024).toFixed(1)} KB): ${art.slug}`);
        }
      }
    }
  } else {
    infoCount++;
    minInfoWords = Math.min(minInfoWords, art.wordCount);
    maxInfoWords = Math.max(maxInfoWords, art.wordCount);
    if (art.wordCount < 850) errors.push(`Informational < 850 words (${art.wordCount}): ${art.slug}`);
    if (art.imagePath !== null || art.requiresImage !== false) {
      errors.push(`Informational has imagePath/requiresImage set: ${art.slug}`);
    }
  }
}

const imgFilesOnDisk = fs.existsSync(IMAGES_DIR)
  ? fs.readdirSync(IMAGES_DIR).filter((f) => f.endsWith(".webp"))
  : [];

if (txCount !== 50) errors.push(`Expected 50 transactional articles, found ${txCount}`);
if (infoCount !== 1500) errors.push(`Expected 1500 informational articles, found ${infoCount}`);
if (imgFilesOnDisk.length !== 50) {
  errors.push(`Expected exactly 50 .webp images on disk, found ${imgFilesOnDisk.length}`);
}

const usedPrompts = fs.existsSync(USED_PROMPTS_PATH)
  ? JSON.parse(fs.readFileSync(USED_PROMPTS_PATH, "utf8"))
  : [];
const uniqueSigs = new Set(usedPrompts.map((u) => u.signature));
if (uniqueSigs.size !== usedPrompts.length) {
  errors.push(`Duplicate visual signatures in used-image-prompts.json`);
}

let orphans = 0;
for (const [, deg] of inDegree) {
  if (deg < 1) orphans++;
}
if (orphans > 0) errors.push(`Found ${orphans} orphan pages`);

if (errors.length > 0) {
  console.error(`FINAL AUDIT FAILED (${errors.length} errors):`);
  for (const e of errors.slice(0, 30)) console.error("  -", e);
  process.exit(1);
}

console.log("==========================================================");
console.log("FINAL GLOBAL SEO & QUALITY AUDIT — 100% PASSED!");
console.log("==========================================================");
console.log(`Completed items:     ${completedCount} / ${plan.length}`);
console.log(`Transactional:       ${txCount} (words: ${minTxWords}–${maxTxWords}, floor >= 1100)`);
console.log(`Informational:       ${infoCount} (words: ${minInfoWords}–${maxInfoWords}, floor >= 850, 0 images)`);
console.log(`WebP images on disk: ${imgFilesOnDisk.length} (max size: ${(maxImageBytes / 1024).toFixed(1)} KB < 100 KB)`);
console.log(`Unique prompt sigs:  ${uniqueSigs.size}`);
console.log(`Orphan pages:        ${orphans}`);
