import Link from "next/link";
import type { ArticleData } from "@/lib/articles";
import { getArticleBySlug } from "@/lib/articles";
import {
  getClusterBySlug,
  LAST_DATA_VERIFIED_LABEL,
  OWNER_NAME,
  SITE_DOMAIN,
  SITE_URL,
} from "@/lib/site";
import AmazonButton from "./AmazonButton";
import AmazonProductCard from "./AmazonProductCard";

interface ArticleLayoutProps {
  article: ArticleData;
}

export default function ArticleLayout({ article }: ArticleLayoutProps) {
  const cluster = getClusterBySlug(article.cluster);
  const canonicalUrl = `${SITE_URL}/${article.cluster}/${article.slug}/`;
  const isTransactional = article.type === "transactional";

  const relatedArticles = article.relatedClusterSlugs
    .map((slug) => getArticleBySlug(slug))
    .filter((a): a is ArticleData => Boolean(a));

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: `${SITE_URL}/`,
      },
      {
        "@type": "ListItem",
        position: 2,
        name: cluster?.shortName || article.cluster,
        item: `${SITE_URL}/${article.cluster}/`,
      },
      {
        "@type": "ListItem",
        position: 3,
        name: article.title,
        item: canonicalUrl,
      },
    ],
  };

  const articleLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: article.title,
    description: article.metaDescription,
    datePublished: article.publishedAt,
    dateModified: article.updatedAt,
    wordCount: article.wordCount,
    inLanguage: "en-US",
    mainEntityOfPage: canonicalUrl,
    author: {
      "@type": "Organization",
      name: `${SITE_DOMAIN} Editorial & Archival Measurement Team`,
      url: `${SITE_URL}/about/`,
    },
    publisher: {
      "@type": "Organization",
      name: SITE_DOMAIN,
      url: `${SITE_URL}/`,
    },
  };

  if (isTransactional && article.imagePath) {
    articleLd.image = `${SITE_URL}${article.imagePath}`;
  }

  const faqLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: article.faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: f.answer,
      },
    })),
  };

  const itemListLd =
    isTransactional && article.products && article.products.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: article.title,
          itemListOrder: "https://schema.org/ItemListOrderAscending",
          numberOfItems: article.products.length,
          itemListElement: article.products.map((p, idx) => ({
            "@type": "ListItem",
            position: idx + 1,
            name: p.name,
            description: p.summary,
          })),
        }
      : null;

  return (
    <article className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
      />
      {itemListLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(itemListLd) }}
        />
      )}

      {/* Breadcrumbs */}
      <nav aria-label="Breadcrumb" className="mb-5 text-xs text-stone-500">
        <ol className="flex flex-wrap items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-amber-800">
              Home
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li>
            <Link href={`/${article.cluster}/`} className="hover:text-amber-800">
              {cluster?.shortName || article.cluster}
            </Link>
          </li>
          <li aria-hidden="true">/</li>
          <li className="text-stone-800 font-medium truncate max-w-[260px] sm:max-w-md">
            {article.title}
          </li>
        </ol>
      </nav>

      {/* Header */}
      <header className="border-b border-stone-200 pb-6">
        <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
          <span
            className={`rounded-full px-3 py-1 ${
              isTransactional
                ? "bg-amber-100 text-amber-900"
                : "bg-stone-200 text-stone-800"
            }`}
          >
            {isTransactional ? "Tested Buyer's Guide & Comparison" : "Empirical Vinyl Storage Guide"}
          </span>
          <span className="text-stone-500">
            Updated {LAST_DATA_VERIFIED_LABEL} · {article.readTimeMinutes} min read ·{" "}
            {article.wordCount.toLocaleString()} words
          </span>
        </div>

        <h1 className="mt-3 font-serif text-3xl font-bold tracking-tight text-stone-950 sm:text-4xl leading-tight">
          {article.title}
        </h1>

        <p className="mt-3 text-sm text-stone-600">
          By{" "}
          <Link href="/about/" className="font-semibold text-stone-900 underline decoration-amber-400">
            {SITE_DOMAIN} Archival Measurement Desk
          </Link>{" "}
          · Verified specs for single &amp; double gatefold LPs
        </p>

        {/* Affiliate Transparency Notice */}
        <p className="mt-4 rounded-xl border border-stone-200 bg-stone-100/80 px-4 py-2.5 text-xs text-stone-600 leading-relaxed">
          <strong>Affiliate Disclosure:</strong> When you purchase vinyl storage
          furniture, carrying cases, dividers, or sleeves through links on{" "}
          {SITE_DOMAIN}, we may earn an Amazon Associate commission at no extra
          cost to you.{" "}
          <Link href="/amazon-affiliate-disclosure/" className="underline text-amber-900">
            Read our full disclosure
          </Link>
          .
        </p>
      </header>

      {/* Featured Snippet Direct Answer */}
      <section className="mt-6 rounded-2xl border-l-4 border-amber-600 bg-amber-50/70 p-5">
        <p className="text-xs font-bold uppercase tracking-wider text-amber-900">
          Quick Empirical Answer
        </p>
        <p className="mt-1.5 text-base leading-relaxed text-stone-900 font-medium">
          {article.directAnswer}
        </p>
      </section>

      {/* Transactional Image ONLY for type === "transactional" */}
      {isTransactional && article.imagePath && (
        <figure className="mt-7 overflow-hidden rounded-2xl border border-stone-200 bg-stone-100 shadow-sm">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={article.imagePath}
            alt={article.imageAlt || article.title}
            width={article.imageWidth || 960}
            height={article.imageHeight || 640}
            className="h-auto w-full object-cover"
          />
          <figcaption className="px-4 py-2.5 text-xs text-stone-600 bg-white border-t border-stone-200">
            {article.imageAlt || article.title}
          </figcaption>
        </figure>
      )}

      {/* Above-the-Fold Quick Comparison Table for Transactional */}
      {isTransactional && article.comparisonTable && (
        <section id="quick-comparison" className="mt-8">
          <h2 className="font-serif text-2xl font-bold text-stone-900">
            {article.comparisonTable.caption}
          </h2>
          <div className="mt-3 overflow-x-auto rounded-xl border border-stone-200 bg-white shadow-sm">
            <table className="w-full text-left text-sm">
              <thead className="bg-stone-900 text-stone-100 text-xs uppercase tracking-wider">
                <tr>
                  {article.comparisonTable.headers.map((h) => (
                    <th key={h} className="px-4 py-3 font-semibold">
                      {h}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200">
                {article.comparisonTable.rows.map((row, rIdx) => (
                  <tr key={rIdx} className="hover:bg-amber-50/40">
                    {row.map((cell, cIdx) => (
                      <td
                        key={cIdx}
                        className={`px-4 py-3 ${
                          cIdx === 0 ? "font-semibold text-stone-900" : "text-stone-700"
                        }`}
                      >
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}

      {/* Table of Contents (Jump Links) */}
      <nav
        aria-label="Table of Contents"
        className="mt-8 rounded-2xl border border-stone-200 bg-white p-5 shadow-sm"
      >
        <h2 className="text-xs font-bold uppercase tracking-wider text-stone-500">
          On This Page
        </h2>
        <ol className="mt-3 grid gap-1.5 text-sm sm:grid-cols-2">
          {isTransactional && (
            <li>
              <a href="#top-picks" className="text-amber-900 hover:underline">
                1. Hands-On Product Reviews
              </a>
            </li>
          )}
          {article.sections.map((sec, idx) => (
            <li key={sec.id}>
              <a href={`#${sec.id}`} className="text-stone-700 hover:text-amber-900 hover:underline">
                {(isTransactional ? idx + 2 : idx + 1)}. {sec.heading}
              </a>
            </li>
          ))}
          {isTransactional && article.buyersGuide && (
            <li>
              <a href="#buyers-guide" className="text-stone-700 hover:text-amber-900 hover:underline">
                Buyer&apos;s Guide &amp; Sizing Checklist
              </a>
            </li>
          )}
          <li>
            <a href="#faq" className="text-stone-700 hover:text-amber-900 hover:underline">
              Frequently Asked Questions
            </a>
          </li>
        </ol>
      </nav>

      {/* Transactional Product Reviews */}
      {isTransactional && article.products && article.products.length > 0 && (
        <section id="top-picks" className="mt-10 space-y-6">
          <h2 className="font-serif text-2xl font-bold text-stone-950">
            Detailed Product Analysis &amp; Measured Vinyl Fit
          </h2>
          {article.products.map((prod, idx) => (
            <div
              key={prod.name}
              className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">
                  #{idx + 1} · {prod.badge}
                </span>
                <span className="text-xs font-semibold text-stone-500">
                  Typical Tier: {prod.priceTier}
                </span>
              </div>
              <h3 className="mt-3 font-serif text-xl font-bold text-stone-950">
                {prod.name}
              </h3>
              <p className="mt-1 text-xs font-semibold text-amber-800">
                Best For: {prod.bestFor}
              </p>

              <dl className="mt-4 grid gap-3 rounded-xl bg-stone-50 p-4 text-xs sm:grid-cols-2">
                <div>
                  <dt className="font-semibold text-stone-500">Internal Dimensions</dt>
                  <dd className="mt-0.5 font-medium text-stone-900">{prod.internalDimensions}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-stone-500">Real Sleeved Capacity</dt>
                  <dd className="mt-0.5 font-medium text-stone-900">{prod.sleevedCapacity}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-stone-500">Build Material</dt>
                  <dd className="mt-0.5 font-medium text-stone-900">{prod.material}</dd>
                </div>
                <div>
                  <dt className="font-semibold text-stone-500">Double Gatefold &amp; Sleeve Fit</dt>
                  <dd className="mt-0.5 font-medium text-stone-900">{prod.gatefoldFit}</dd>
                </div>
              </dl>

              <p className="mt-4 text-sm leading-relaxed text-stone-700">
                {prod.summary}
              </p>

              <div className="mt-4 grid gap-4 sm:grid-cols-2 text-sm">
                <div className="rounded-xl bg-emerald-50/70 p-3.5 border border-emerald-200/70">
                  <p className="text-xs font-bold uppercase tracking-wider text-emerald-900">
                    Strengths
                  </p>
                  <ul className="mt-2 space-y-1 text-stone-800">
                    {prod.pros.map((pro) => (
                      <li key={pro}>+ {pro}</li>
                    ))}
                  </ul>
                </div>
                <div className="rounded-xl bg-rose-50/60 p-3.5 border border-rose-200/70">
                  <p className="text-xs font-bold uppercase tracking-wider text-rose-900">
                    Trade-Offs
                  </p>
                  <ul className="mt-2 space-y-1 text-stone-800">
                    {prod.cons.map((con) => (
                      <li key={con}>− {con}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-5">
                <AmazonButton
                  queryUS={prod.queryUS}
                  queryES={prod.queryES}
                  label="Check Current Price on Amazon"
                />
              </div>
            </div>
          ))}
        </section>
      )}

      {/* Main Content Sections */}
      <div className="mt-10 space-y-10">
        {article.sections.map((sec, idx) => (
          <section key={sec.id} id={sec.id} className="scroll-mt-24">
            <h2 className="font-serif text-2xl font-bold text-stone-950">
              {sec.heading}
            </h2>
            <div className="mt-3 space-y-4 text-base leading-relaxed text-stone-700">
              {sec.paragraphs.map((p, pIdx) => (
                <p key={pIdx}>{p}</p>
              ))}
            </div>
            {sec.bullets && sec.bullets.length > 0 && (
              <ul className="mt-4 space-y-2 rounded-xl border border-stone-200 bg-white p-5 text-sm text-stone-800">
                {sec.bullets.map((b) => (
                  <li key={b} className="flex items-start gap-2.5">
                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-600" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            )}

            {/* Place data table cleanly mid-article for informational articles */}
            {!isTransactional && idx === 1 && article.comparisonTable && (
              <div className="mt-7 overflow-x-auto rounded-xl border border-stone-200 bg-white shadow-sm">
                <p className="bg-stone-100 px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-stone-700 border-b border-stone-200">
                  {article.comparisonTable.caption}
                </p>
                <table className="w-full text-left text-sm">
                  <thead className="bg-stone-900 text-stone-100 text-xs uppercase">
                    <tr>
                      {article.comparisonTable.headers.map((h) => (
                        <th key={h} className="px-4 py-3 font-semibold">
                          {h}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-stone-200">
                    {article.comparisonTable.rows.map((row, rIdx) => (
                      <tr key={rIdx} className="hover:bg-amber-50/40">
                        {row.map((cell, cIdx) => (
                          <td
                            key={cIdx}
                            className={`px-4 py-3 ${
                              cIdx === 0 ? "font-semibold text-stone-900" : "text-stone-700"
                            }`}
                          >
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {/* Contextual Amazon Card mid-article */}
            {idx === 2 && (
              <AmazonProductCard
                cluster={article.cluster}
                productFocus={article.amazonProductFocus}
              />
            )}
          </section>
        ))}
      </div>

      {/* Buyer's Guide for Transactional */}
      {isTransactional && article.buyersGuide && (
        <section
          id="buyers-guide"
          className="mt-10 rounded-2xl border border-stone-200 bg-stone-50 p-6 scroll-mt-24"
        >
          <h2 className="font-serif text-2xl font-bold text-stone-950">
            {article.buyersGuide.heading}
          </h2>
          <div className="mt-3 space-y-4 text-base leading-relaxed text-stone-700">
            {article.buyersGuide.paragraphs.map((p, idx) => (
              <p key={idx}>{p}</p>
            ))}
          </div>
          <div className="mt-5">
            <Link
              href="/#calculator"
              className="inline-flex items-center gap-2 text-sm font-semibold text-amber-900 underline"
            >
              Run your own measured record sample in our Shelf Space Calculator →
            </Link>
          </div>
        </section>
      )}

      {/* FAQs */}
      <section id="faq" className="mt-12 scroll-mt-24">
        <h2 className="font-serif text-2xl font-bold text-stone-950">
          Frequently Asked Questions
        </h2>
        <div className="mt-4 space-y-4">
          {article.faqs.map((faq) => (
            <div
              key={faq.question}
              className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm"
            >
              <h3 className="font-serif text-lg font-bold text-stone-900">
                {faq.question}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-700">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Author / E-E-A-T Box */}
      <section className="mt-12 rounded-2xl border border-stone-200 bg-white p-6">
        <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
          Editorial Verification &amp; Measurement Standard
        </p>
        <p className="mt-2 text-sm leading-relaxed text-stone-700">
          Every shelf calculation and hardware comparison on {SITE_DOMAIN} is
          authored by our archival measurement team under {OWNER_NAME}. Rather
          than relying on marketing claims like &ldquo;holds 70 LPs per
          cube,&rdquo; we model real caliper-measured stacks of single LPs,
          180g double gatefolds, 3–5 mil outer sleeves, and anti-static inner
          liners.{" "}
          <Link href="/about/" className="font-semibold text-amber-900 underline">
            See how we research &amp; evaluate products
          </Link>
          .
        </p>
      </section>

      {/* Related Cluster Guides (Zero-Orphan Interlinking) */}
      {relatedArticles.length > 0 && (
        <section className="mt-12 border-t border-stone-200 pt-8">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-serif text-2xl font-bold text-stone-950">
              Related Guides in {cluster?.shortName || "This Cluster"}
            </h2>
            <Link
              href={`/${article.cluster}/`}
              className="text-xs font-semibold text-amber-900 hover:underline"
            >
              View full hub →
            </Link>
          </div>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            {relatedArticles.map((rel) => (
              <Link
                key={rel.slug}
                href={`/${rel.cluster}/${rel.slug}/`}
                className="group rounded-xl border border-stone-200 bg-white p-4 transition hover:border-amber-400 hover:shadow-sm"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider text-amber-800">
                  {rel.type === "transactional" ? "Buyer's Guide" : "Storage Guide"}
                </span>
                <h3 className="mt-1 font-serif text-base font-bold text-stone-900 group-hover:text-amber-900">
                  {rel.title}
                </h3>
                <p className="mt-1 text-xs text-stone-600 line-clamp-2">
                  {rel.metaDescription}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
