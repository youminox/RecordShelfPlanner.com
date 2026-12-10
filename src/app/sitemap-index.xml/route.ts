import { NextResponse } from "next/server";
import { getAllArticles } from "@/lib/articles";
import { LAST_DATA_VERIFIED, SITE_URL } from "@/lib/site";

const PER_PART = 400;

export function GET() {
  const total = getAllArticles().length;
  const articleParts = Math.max(1, Math.ceil(total / PER_PART));
  const parts = ["core", ...Array.from({ length: articleParts }, (_, i) => `articles-${i + 1}`)];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${parts
  .map(
    (p) => `  <sitemap>
    <loc>${SITE_URL}/sitemaps/${p}.xml</loc>
    <lastmod>${LAST_DATA_VERIFIED}</lastmod>
  </sitemap>`
  )
  .join("\n")}
</sitemapindex>
`;

  return new NextResponse(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=3600",
    },
  });
}
