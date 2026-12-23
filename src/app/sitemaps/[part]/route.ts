import { NextResponse } from "next/server";
import { getAllArticles } from "@/lib/articles";
import { CLUSTERS, LAST_DATA_VERIFIED, SITE_URL } from "@/lib/site";

const PER_PART = 400;

export async function GET(
  _req: Request,
  { params }: { params: Promise<{ part: string }> }
) {
  const { part } = await params;
  const clean = part.replace(/\.xml$/i, "");

  const urls: Array<{ loc: string; lastmod: string; priority: string }> = [];

  if (clean === "core") {
    urls.push({ loc: `${SITE_URL}/`, lastmod: LAST_DATA_VERIFIED, priority: "1.0" });
    for (const c of CLUSTERS) {
      urls.push({
        loc: `${SITE_URL}/${c.slug}/`,
        lastmod: LAST_DATA_VERIFIED,
        priority: "0.9",
      });
    }
    for (const legal of [
      "about",
      "amazon-affiliate-disclosure",
      "privacy-policy",
      "terms-of-service",
      "legal-notice",
      "carlos-eden-lingan-borja",
      "contact",
    ]) {
      urls.push({
        loc: `${SITE_URL}/${legal}/`,
        lastmod: LAST_DATA_VERIFIED,
        priority: "0.4",
      });
    }
  } else if (clean.startsWith("articles-")) {
    const idx = Number(clean.replace("articles-", "")) - 1;
    if (!Number.isInteger(idx) || idx < 0) {
      return new NextResponse("Not found", { status: 404 });
    }
    const all = getAllArticles();
    const slice = all.slice(idx * PER_PART, (idx + 1) * PER_PART);
    for (const a of slice) {
      urls.push({
        loc: `${SITE_URL}/${a.cluster}/${a.slug}/`,
        lastmod: a.updatedAt || LAST_DATA_VERIFIED,
        priority: a.type === "transactional" ? "0.85" : "0.7",
      });
    }
  } else {
    return new NextResponse("Not found", { status: 404 });
  }

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${u.lastmod}</lastmod>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join("\n")}
</urlset>
`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
