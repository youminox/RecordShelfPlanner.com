import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AmazonProductCard from "@/components/AmazonProductCard";
import { getArticlesByCluster } from "@/lib/articles";
import { CLUSTERS, getClusterBySlug, SITE_DOMAIN, SITE_URL } from "@/lib/site";

export function generateStaticParams() {
  return CLUSTERS.map((c) => ({ cluster: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ cluster: string }>;
}): Promise<Metadata> {
  const { cluster } = await params;
  const meta = getClusterBySlug(cluster);
  if (!meta) return { title: "Hub Not Found" };

  const canonical = `${SITE_URL}/${meta.slug}/`;
  return {
    title: `${meta.name} — Guides & Reviews`,
    description: meta.description,
    alternates: { canonical },
    openGraph: {
      type: "website",
      url: canonical,
      title: `${meta.name} | ${SITE_DOMAIN}`,
      description: meta.description,
    },
  };
}

export default async function ClusterHubPage({
  params,
}: {
  params: Promise<{ cluster: string }>;
}) {
  const { cluster } = await params;
  const meta = getClusterBySlug(cluster);
  if (!meta) notFound();

  const articles = getArticlesByCluster(meta.slug);
  const transactional = articles.filter((a) => a.type === "transactional");
  const informational = articles.filter((a) => a.type === "informational");

  const breadcrumbLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: `${SITE_URL}/` },
      {
        "@type": "ListItem",
        position: 2,
        name: meta.shortName,
        item: `${SITE_URL}/${meta.slug}/`,
      },
    ],
  };

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />

      <nav aria-label="Breadcrumb" className="mb-5 text-xs text-stone-500">
        <ol className="flex items-center gap-1.5">
          <li>
            <Link href="/" className="hover:text-amber-800">
              Home
            </Link>
          </li>
          <li>/</li>
          <li className="text-stone-900 font-semibold">{meta.shortName}</li>
        </ol>
      </nav>

      <header className="rounded-3xl bg-stone-950 p-8 text-white">
        <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
          {meta.icon} Vinyl Storage Cluster Hub · {articles.length.toLocaleString()} Guides
        </span>
        <h1 className="mt-2 font-serif text-3xl font-bold sm:text-4xl">
          {meta.name}
        </h1>
        <p className="mt-3 max-w-3xl text-sm leading-relaxed text-stone-300 sm:text-base">
          {meta.description}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link
            href="/#calculator"
            className="rounded-lg bg-amber-600 px-4 py-2 text-xs font-semibold text-white hover:bg-amber-500 transition"
          >
            Open Sample Shelf Calculator →
          </Link>
        </div>
      </header>

      {/* Featured Transactional Buyer's Guides WITH WebP Images */}
      {transactional.length > 0 && (
        <section className="mt-10">
          <h2 className="font-serif text-2xl font-bold text-stone-950">
            Tested Buyer&apos;s Guides &amp; Gear Comparisons ({transactional.length})
          </h2>
          <div className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {transactional.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.cluster}/${art.slug}/`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:border-amber-400 hover:shadow-md"
              >
                {art.imagePath && (
                  <div className="aspect-[3/2] w-full overflow-hidden bg-stone-100">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={art.imagePath}
                      alt={art.imageAlt || art.title}
                      width={art.imageWidth || 960}
                      height={art.imageHeight || 640}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.03]"
                    />
                  </div>
                )}
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800">
                    Buyer&apos;s Guide · {art.wordCount.toLocaleString()} words
                  </span>
                  <h3 className="mt-1 font-serif text-base font-bold text-stone-950 group-hover:text-amber-900">
                    {art.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-stone-600 line-clamp-2 flex-1">
                    {art.metaDescription}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      <div className="my-10">
        <AmazonProductCard cluster={meta.slug} />
      </div>

      {/* Complete Static HTML Index of All Informational Guides (2 clicks from Home, 0 orphans) */}
      {informational.length > 0 && (
        <section className="mt-10">
          <h2 className="font-serif text-2xl font-bold text-stone-950">
            Complete Technical &amp; Planning Library ({informational.length} Guides)
          </h2>
          <p className="mt-1 text-sm text-stone-600">
            Every guide below is directly crawlable and organized for single LPs,
            double gatefold albums, sleeve thickness deltas, and shelf growth planning.
          </p>
          <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {informational.map((art) => (
              <li
                key={art.slug}
                className="rounded-xl border border-stone-200 bg-white p-4 transition hover:border-amber-400"
              >
                <Link
                  href={`/${art.cluster}/${art.slug}/`}
                  className="block font-serif text-sm font-bold text-stone-900 hover:text-amber-900 leading-snug"
                >
                  {art.title}
                </Link>
                <p className="mt-1 text-xs text-stone-500 line-clamp-2">
                  {art.metaDescription}
                </p>
              </li>
            ))}
          </ul>
        </section>
      )}
    </div>
  );
}
