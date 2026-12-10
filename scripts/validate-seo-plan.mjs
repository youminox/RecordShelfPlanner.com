#!/usr/bin/env node
/**
 * Deep Anti-Cannibalization & Zero-Orphan SEO Plan Auditor for RecordShelfPlanner.com
 * Must pass with 0 errors BEFORE any article is produced.
 */
import fs from "node:fs";
import path from "node:path";

const PLAN_PATH = path.join(process.cwd(), "data", "seo-plan.json");
const plan = JSON.parse(fs.readFileSync(PLAN_PATH, "utf8"));

const errors = [];

const tx = plan.filter((i) => i.type === "transactional");
const info = plan.filter((i) => i.type === "informational");

if (tx.length !== 50) errors.push(`Expected 50 transactional, found ${tx.length}`);
if (info.length !== 1500) errors.push(`Expected 1500 informational, found ${info.length}`);
if (plan.length !== 1550) errors.push(`Expected 1550 total, found ${plan.length}`);

const slugs = new Set();
const keywords = new Set();
const tokenBags = new Set();
const titles = new Set();
const metas = new Set();
const inDegree = new Map(plan.map((i) => [i.slug, 0]));
const slugSet = new Set(plan.map((i) => i.slug));

const STOP = new Set(["the", "a", "an", "for", "of", "in", "on", "to", "and", "with", "your", "how", "vs", "best"]);
function normalizeBag(kw) {
  return kw
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((w) => w && !STOP.has(w))
    .sort()
    .join("|");
}

for (const item of plan) {
  if (slugs.has(item.slug)) errors.push(`Duplicate slug: ${item.slug}`);
  slugs.add(item.slug);

  const kw = item.primaryKeyword.toLowerCase().trim();
  if (keywords.has(kw)) errors.push(`Duplicate primaryKeyword: ${kw}`);
  keywords.add(kw);

  const bag = `${item.type}:${normalizeBag(kw)}`;
  if (tokenBags.has(bag)) errors.push(`SERP token-bag overlap: ${item.slug} (${kw})`);
  tokenBags.add(bag);

  if (titles.has(item.title)) errors.push(`Duplicate title: ${item.title}`);
  titles.add(item.title);
  if (item.title.length < 35 || item.title.length > 65) {
    errors.push(`Title length out of range (${item.title.length}): ${item.slug}`);
  }

  if (metas.has(item.metaDescription)) errors.push(`Duplicate metaDescription: ${item.slug}`);
  metas.add(item.metaDescription);
  if (item.metaDescription.length < 115 || item.metaDescription.length > 162) {
    errors.push(`Meta length out of range (${item.metaDescription.length}): ${item.slug}`);
  }

  if (item.type === "transactional") {
    if (item.requiresImage !== true) errors.push(`Transactional requiresImage !== true: ${item.slug}`);
    if (!item.uniqueVisualBrief) errors.push(`Transactional missing uniqueVisualBrief: ${item.slug}`);
    if (item.minWords < 1100) errors.push(`Transactional minWords < 1100: ${item.slug}`);
  } else {
    if (item.requiresImage !== false) errors.push(`Informational requiresImage !== false: ${item.slug}`);
    if (item.uniqueVisualBrief !== null) errors.push(`Informational uniqueVisualBrief !== null: ${item.slug}`);
    if (item.minWords < 850) errors.push(`Informational minWords < 850: ${item.slug}`);
    if (/^best\s+/i.test(item.title) || /\breview\b/i.test(item.title)) {
      errors.push(`Informational has commercial title: ${item.title}`);
    }
  }

  for (const rel of item.relatedClusterSlugs || []) {
    if (!slugSet.has(rel)) {
      errors.push(`Broken relatedClusterSlug "${rel}" in ${item.slug}`);
    } else {
      inDegree.set(rel, (inDegree.get(rel) || 0) + 1);
    }
  }
}

let orphans = 0;
for (const [slug, deg] of inDegree) {
  if (deg < 1) {
    orphans++;
    if (orphans <= 10) errors.push(`Orphan page (in-degree 0): ${slug}`);
  }
}

if (errors.length > 0) {
  console.error(`SEO PLAN AUDIT FAILED (${errors.length} issues):`);
  for (const e of errors.slice(0, 30)) console.error("  -", e);
  process.exit(1);
}

const minDeg = Math.min(...inDegree.values());
console.log(
  `SEO PLAN AUDIT PASSED: ${plan.length} total (${tx.length} TX + ${info.length} INFO) | 0 duplicate slugs/keywords/titles/metas | 0 SERP overlaps | 0 orphans (min in-degree=${minDeg})`
);
