import Link from "next/link";
import RecordShelfCalculator from "@/components/RecordShelfCalculator";
import AmazonProductCard from "@/components/AmazonProductCard";
import {
  getAllArticles,
  getFeaturedInformational,
  getFeaturedTransactional,
} from "@/lib/articles";
import { CLUSTERS, SITE_DOMAIN, SITE_NAME, SITE_URL } from "@/lib/site";

const HOME_FAQS = [
  {
    q: "Why shouldn't I use a universal '50 or 70 records per foot' rule?",
    a: "A stack of 20 vintage single LPs without outer sleeves measures roughly 3.4 inches (0.17 in/LP), while 20 modern 180g double gatefold LPs in 4 mil outer sleeves and anti-static rice-paper inners can measure over 6.5 inches (0.325 in/LP)—nearly double the linear shelf space. Measuring a 15-to-25 record sample from your actual collection eliminates costly furniture miscalculations.",
  },
  {
    q: "How much extra browsing slack should I leave in every record cube?",
    a: "Reserve 10% to 15% ergonomic browsing slack (roughly 1.3 to 2.0 inches inside a 13.25-inch cube). Overpacking shelves tightly accelerates ring wear, splits fragile vintage seams, and makes pulling double gatefolds nearly impossible.",
  },
  {
    q: "Should single LPs and double gatefold LPs be shelved together or separated?",
    a: "Most collectors alphabetize single and double LPs together for fast listening retrieval, while placing oversized multi-LP box sets on a dedicated reinforced bottom bay. When mixing them, always measure a representative sample containing both formats so your shelf length math reflects your true gatefold ratio.",
  },
  {
    q: "How much does a full linear foot of vinyl records weigh?",
    a: "Depending on your share of 180g pressings and double gatefold albums, one linear foot of sleeved vinyl records typically weighs 26 to 38 pounds (12 to 17 kg). A fully loaded 8-cube shelving unit can easily exceed 250–320 pounds.",
  },
];

export default function HomePage() {
  const allArticles = getAllArticles();
  const featuredTx = getFeaturedTransactional(6);
  const featuredInfo = getFeaturedInformational(6);

  const countByCluster = new Map<string, number>();
  for (const a of allArticles) {
    countByCluster.set(a.cluster, (countByCluster.get(a.cluster) || 0) + 1);
  }

  const graphLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: `${SITE_URL}/`,
        name: SITE_DOMAIN,
        description:
          "Empirical sample-based vinyl record shelf space calculator and archival storage comparisons for shelves, carrying cases, dividers, and sleeves.",
        inLanguage: "en-US",
      },
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: SITE_NAME,
        url: `${SITE_URL}/`,
      },
      {
        "@type": "FAQPage",
        mainEntity: HOME_FAQS.map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: f.a },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(graphLd) }}
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-stone-950 via-stone-900 to-stone-900 text-white">
        <div className="mx-auto max-w-6xl px-4 pt-12 pb-16 sm:px-6 lg:pt-16 lg:pb-20">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold text-amber-300">
              Measured Sample Method · Single LPs, Double Gatefolds &amp; Sleeves
            </span>
            <h1 className="mt-4 font-serif text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl leading-[1.08]">
              Plan Your Vinyl Shelf Space With{" "}
              <span className="text-amber-400">Your Own Sleeved Records</span>
            </h1>
            <p className="mt-5 text-base leading-relaxed text-stone-300 sm:text-lg">
              Stop guessing with generic &ldquo;60 LPs per cube&rdquo; charts.
              Measure a small stack of your sleeved single and double albums,
              factor in your upcoming monthly purchases, and get exact linear
              shelf length, cube count, weight load, and tested storage gear.
            </p>
            <div className="mt-6 flex flex-wrap gap-3 text-xs font-medium text-stone-300">
              <span className="rounded-lg bg-stone-800/90 px-3 py-1.5 border border-stone-700">
                ✓ 3 mil, 4 mil &amp; 5 mil Outer Sleeve Deltas
              </span>
              <span className="rounded-lg bg-stone-800/90 px-3 py-1.5 border border-stone-700">
                ✓ Single vs. Double Gatefold Weight Math
              </span>
              <span className="rounded-lg bg-stone-800/90 px-3 py-1.5 border border-stone-700">
                ✓ {allArticles.length.toLocaleString()}+ Published Storage &amp; Organization Guides
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Empirical Calculator */}
      <div className="mx-auto -mt-8 max-w-6xl px-4 sm:px-6 relative z-10">
        <RecordShelfCalculator />
      </div>

      {/* Featured Transactional Buyer's Guides WITH Real WebP Photos */}
      {featuredTx.length > 0 && (
        <section
          data-reveal
          className="mx-auto max-w-6xl px-4 pt-16 pb-8 sm:px-6"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-800">
                Hands-On Gear Comparisons
              </span>
              <h2 className="mt-1 font-serif text-3xl font-bold text-stone-950">
                Tested Vinyl Shelving, Cases, Dividers &amp; Archival Sleeves
              </h2>
              <p className="mt-1 text-sm text-stone-600 max-w-2xl">
                Every buyer&apos;s guide compares real internal clearances,
                gatefold compatibility, load ratings, and sleeved LP capacity.
              </p>
            </div>
            <Link
              href="/vinyl-storage-furniture-shelving/"
              className="text-sm font-semibold text-amber-900 hover:underline"
            >
              Browse all gear reviews →
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredTx.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.cluster}/${art.slug}/`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm transition hover:-translate-y-0.5 hover:border-amber-400 hover:shadow-md"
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
                  <h3 className="mt-1.5 font-serif text-lg font-bold text-stone-950 group-hover:text-amber-900 leading-snug">
                    {art.title}
                  </h3>
                  <p className="mt-2 text-xs leading-relaxed text-stone-600 line-clamp-3 flex-1">
                    {art.metaDescription}
                  </p>
                  <span className="mt-4 inline-flex items-center text-xs font-semibold text-amber-900">
                    Read full comparison →
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 8 Thematic Category Hubs (1-click access -> 2-click total depth for all 1,550 guides) */}
      <section data-reveal className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-wider text-amber-800">
            Complete Archival Knowledge Base
          </span>
          <h2 className="mt-1 font-serif text-3xl font-bold text-stone-950">
            Explore All 8 Vinyl Storage &amp; Space Planning Hubs
          </h2>
          <p className="mt-2 text-sm text-stone-600">
            Structured around real collector workflows—from sample thickness
            calculations and single/double LP sorting to shelving load safety.
          </p>
        </div>

        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CLUSTERS.map((c) => (
            <Link
              key={c.slug}
              href={`/${c.slug}/`}
              className="group flex flex-col rounded-2xl border border-stone-200 bg-white p-5 shadow-sm transition hover:border-amber-500 hover:shadow-md"
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl" aria-hidden="true">
                  {c.icon}
                </span>
                <span className="rounded-full bg-stone-100 px-2.5 py-0.5 text-[11px] font-semibold text-stone-700">
                  {(countByCluster.get(c.slug) || c.targetTransactional + c.targetInformational).toLocaleString()} guides
                </span>
              </div>
              <h3 className="mt-3 font-serif text-base font-bold text-stone-950 group-hover:text-amber-900">
                {c.shortName}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-stone-600 flex-1">
                {c.description}
              </p>
              <span className="mt-4 text-xs font-semibold text-amber-800">
                Open hub →
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* Empirical Measurement Story Block (prunex1.com-inspired storytelling) */}
      <section
        data-reveal
        className="border-y border-stone-200 bg-stone-950 text-stone-200 py-16"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Why Universal Averages Fail Collectors
            </span>
            <h2 className="mt-2 font-serif text-3xl font-bold text-white">
              Three Real Measurements Beat Every Generic Chart
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-stone-800 bg-stone-900/70 p-6">
              <span className="text-xs font-bold text-amber-400">01 · SAMPLE STACK</span>
              <h3 className="mt-2 font-serif text-xl font-bold text-white">
                Measure 15–25 Sleeved Albums
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-400">
                Pull a representative slice containing your real mix of single
                LPs, double gatefolds, outer poly sleeves, and rice-paper
                inners. Measure lightly compressed width without crushing the
                spines.
              </p>
            </div>
            <div className="rounded-2xl border border-stone-800 bg-stone-900/70 p-6">
              <span className="text-xs font-bold text-amber-400">02 · GROWTH + SLACK</span>
              <h3 className="mt-2 font-serif text-xl font-bold text-white">
                Reserve 12% Slack + Future Hauls
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-400">
                Buying just 4 records per month adds 96 albums over two years—
                requiring 22 to 32 extra linear inches. Planning empty growth
                bays now prevents constant re-alphabetizing later.
              </p>
            </div>
            <div className="rounded-2xl border border-stone-800 bg-stone-900/70 p-6">
              <span className="text-xs font-bold text-amber-400">03 · LOAD &amp; HARDWARE</span>
              <h3 className="mt-2 font-serif text-xl font-bold text-white">
                Match Shelf Span to Weight
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-stone-400">
                At 28–36 lbs per linear foot, vinyl bends wide unsupported MDF
                shelves within months. Use 13-inch vertical dividers, rear
                spacer rods, and anti-warp bookends on half-filled bays.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Informational Technical Guides */}
      {featuredInfo.length > 0 && (
        <section data-reveal className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-amber-800">
                Deep-Dive Space &amp; Organization Playbooks
              </span>
              <h2 className="mt-1 font-serif text-3xl font-bold text-stone-950">
                Recent Technical Vinyl Planning Guides
              </h2>
            </div>
            <Link
              href="/sample-shelf-space-measurement/"
              className="text-sm font-semibold text-amber-900 hover:underline"
            >
              Explore sample math guides →
            </Link>
          </div>
          <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredInfo.map((art) => (
              <Link
                key={art.slug}
                href={`/${art.cluster}/${art.slug}/`}
                className="group rounded-2xl border border-stone-200 bg-white p-5 transition hover:border-amber-400 hover:shadow-sm"
              >
                <span className="text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                  Technical Guide · {art.readTimeMinutes} min read
                </span>
                <h3 className="mt-1.5 font-serif text-base font-bold text-stone-950 group-hover:text-amber-900">
                  {art.title}
                </h3>
                <p className="mt-2 text-xs text-stone-600 line-clamp-2">
                  {art.metaDescription}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Curated Amazon Essential + FAQs */}
      <section className="mx-auto max-w-4xl px-4 pb-16 sm:px-6">
        <AmazonProductCard
          cluster="vinyl-storage-furniture-shelving"
          productFocus="heavy duty vinyl record storage shelf 13 inch cube"
        />

        <div className="mt-12">
          <h2 className="font-serif text-2xl font-bold text-stone-950">
            Vinyl Shelf Planning — Frequently Asked Questions
          </h2>
          <div className="mt-5 space-y-4">
            {HOME_FAQS.map((f) => (
              <div
                key={f.q}
                className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm"
              >
                <h3 className="font-serif text-lg font-bold text-stone-900">
                  {f.q}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-stone-700">
                  {f.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
