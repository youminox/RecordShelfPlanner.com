import type { Metadata } from "next";
import Link from "next/link";
import { OWNER_LOCATION, OWNER_NAME, SITE_DOMAIN, SITE_URL } from "@/lib/site";

const PAGE_URL = `${SITE_URL}/carlos-eden-lingan-borja/`;

export const metadata: Metadata = {
  title: "Carlos Eden Lingan Borja (Charlie Lingan) — Site Owner",
  description: `Official ownership statement, editorial direction, business background, and direct contact for CARLOS EDEN LINGAN BORJA (Charlie Lingan), owner of ${SITE_DOMAIN}.`,
  alternates: { canonical: PAGE_URL },
  openGraph: {
    type: "profile",
    url: PAGE_URL,
    title: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_DOMAIN}`,
    description: `Meet CARLOS EDEN LINGAN BORJA (Charlie Lingan), founder, legal owner, and editorial director of ${SITE_DOMAIN}.`,
    siteName: SITE_DOMAIN,
    locale: "en_US",
  },
};

const profileJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${PAGE_URL}#profilepage`,
  url: PAGE_URL,
  name: `Carlos Eden Lingan Borja (Charlie Lingan) — Owner of ${SITE_DOMAIN}`,
  inLanguage: "en-US",
  mainEntity: {
    "@type": "Person",
    "@id": `${PAGE_URL}#person`,
    name: "Carlos Eden Lingan Borja",
    alternateName: "Charlie Lingan",
    email: "info@charlielingan.com",
    url: "https://charlielingan.com",
    sameAs: ["https://charlielingan.com"],
    jobTitle: "Founder, Legal Owner & Editorial Director",
  },
};

export default function CarlosEdenLinganBorjaPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 space-y-10">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(profileJsonLd) }}
      />

      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="flex flex-wrap items-center gap-2 text-xs font-medium text-stone-500"
      >
        <Link href="/" className="hover:text-amber-800 transition">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <span className="text-stone-900 font-semibold">
          Carlos Eden Lingan Borja
        </span>
      </nav>

      {/* Variant 1: Classic Editorial Header + Verification Card */}
      <header className="rounded-3xl border border-stone-200 bg-white p-7 sm:p-10 shadow-sm">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-amber-500 text-stone-950 font-bold text-[11px]">
            LP
          </span>
          <span className="text-xs font-bold uppercase tracking-wider text-amber-800">
            Official Publisher Profile · {SITE_DOMAIN}
          </span>
        </div>

        <h1 className="mt-4 font-serif text-3xl font-bold tracking-tight text-stone-950 sm:text-4xl">
          Carlos Eden Lingan Borja (Charlie Lingan) — Owner of RecordShelfPlanner.com
        </h1>

        <p className="mt-4 text-base leading-relaxed text-stone-600">
          Transparent legal ownership, editorial accountability, and direct
          contact information for the founder who builds and maintains the
          empirical vinyl record shelf space calculator and archival storage
          guides on RecordShelfPlanner.com.
        </p>

        <dl className="mt-7 grid gap-4 border-t border-stone-200 pt-6 sm:grid-cols-2 lg:grid-cols-4 text-sm">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-stone-500">
              Legal Owner
            </dt>
            <dd className="mt-1 font-bold text-stone-950">{OWNER_NAME}</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-stone-500">
              Known As
            </dt>
            <dd className="mt-1 font-bold text-stone-950">Charlie Lingan</dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-stone-500">
              Editorial Role
            </dt>
            <dd className="mt-1 text-stone-800">
              Founder, Legal Owner &amp; Editorial Director
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-wider text-stone-500">
              Official Email
            </dt>
            <dd className="mt-1">
              <a
                href="mailto:info@charlielingan.com"
                className="font-semibold text-amber-900 underline decoration-amber-500/60 underline-offset-2 hover:text-stone-950"
              >
                info@charlielingan.com
              </a>
            </dd>
          </div>
        </dl>
      </header>

      {/* Section 1: Legal Ownership & Compliance */}
      <section className="rounded-3xl border border-stone-200 bg-white p-7 sm:p-9 space-y-4">
        <span className="block text-xs font-bold uppercase tracking-wider text-amber-800">
          Ownership &amp; Publishing Transparency
        </span>
        <h2 className="font-serif text-2xl font-bold text-stone-950">
          Legal Ownership &amp; Editorial Responsibility for RecordShelfPlanner.com
        </h2>
        <p className="text-sm sm:text-base leading-relaxed text-stone-700">
          RecordShelfPlanner.com is wholly owned and operated by{" "}
          <strong>
            CARLOS EDEN LINGAN BORJA, better known as Charlie Lingan
          </strong>
          , based in {OWNER_LOCATION}. He is the founder, legal owner, and
          editorial director responsible for our shelf-length formulas,
          structural weight guidance, product evaluations, and legal disclosures.
        </p>
        <p className="text-sm sm:text-base leading-relaxed text-stone-700">
          Maintaining a clear public ownership profile aligns directly with{" "}
          <strong>Google AdSense</strong> publisher standards, the{" "}
          <strong>Amazon Associates Operating Agreement</strong>, and Google{" "}
          <strong>E-E-A-T</strong> guidelines. Readers always know exactly who
          stands behind every measurement formula, cube-capacity chart, and
          archival sleeve comparison published on this site.
        </p>
        <div className="pt-2 flex flex-wrap gap-3 text-xs font-semibold">
          <Link
            href="/about/"
            className="rounded-full border border-stone-200 bg-stone-50 px-4 py-2 text-stone-800 hover:border-amber-500 hover:text-amber-900 transition"
          >
            Testing Methodology
          </Link>
          <Link
            href="/amazon-affiliate-disclosure/"
            className="rounded-full border border-stone-200 bg-stone-50 px-4 py-2 text-stone-800 hover:border-amber-500 hover:text-amber-900 transition"
          >
            Amazon Affiliate Disclosure
          </Link>
          <Link
            href="/legal-notice/"
            className="rounded-full border border-stone-200 bg-stone-50 px-4 py-2 text-stone-800 hover:border-amber-500 hover:text-amber-900 transition"
          >
            Legal Notice
          </Link>
        </div>
      </section>

      {/* Section 2: Niche Purpose */}
      <section className="rounded-3xl border border-stone-200 bg-amber-50/60 p-7 sm:p-9 space-y-4">
        <span className="block text-xs font-bold uppercase tracking-wider text-amber-800">
          Vinyl Collector Purpose
        </span>
        <h2 className="font-serif text-2xl font-bold text-stone-950">
          Why RecordShelfPlanner.com Focuses on Empirical Vinyl Shelf Width &amp; Load Math
        </h2>
        <p className="text-sm sm:text-base leading-relaxed text-stone-700">
          Record collectors quickly discover that generic rules of thumb—like
          assuming every cube holds 70 LPs—fail as soon as you mix vintage
          single-jacket pressings with thick 180-gram double gatefolds, box
          sets, and 4 mil protective outer sleeves. Buying undersized shelving
          or overloading particleboard bays costs both money and damaged record
          spines.
        </p>
        <p className="text-sm sm:text-base leading-relaxed text-stone-700">
          RecordShelfPlanner.com solves that problem by letting you measure a
          small sample of your own sleeved vinyl records to compute exact linear
          shelf length, cube count, projected growth room, and realistic weight
          load per linear foot. Alongside the calculator, our hardware and
          archival guides compare modular vinyl shelving, turntable consoles,
          flight cases, A–Z dividers, outer sleeves, and anti-static inner
          liners with practical, honest data so collectors buy the right gear
          once.
        </p>
      </section>

      {/* Section 3: Business Trajectory Credential Card */}
      <section className="rounded-3xl bg-stone-950 p-7 sm:p-9 text-stone-200">
        <span className="block text-xs font-bold uppercase tracking-wider text-amber-400">
          Business Trajectory &amp; Brands
        </span>
        <h2 className="mt-2 font-serif text-2xl font-bold text-white">
          Entrepreneurial Track Record &amp; Established Brands Behind RecordShelfPlanner.com
        </h2>
        <p className="mt-3 text-sm sm:text-base leading-relaxed text-stone-300">
          Beyond vinyl storage tools, Charlie Lingan is a digital entrepreneur
          and builder of established commercial brands. The operational
          standards, user-first product research, and long-term reliability
          applied across RecordShelfPlanner.com draw on his track record with:
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-stone-800 bg-stone-900/90 p-5">
            <h3 className="font-serif text-lg font-bold text-amber-400">
              You Minox
            </h3>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-stone-300">
              Digital commerce and brand development built around transparent
              product specifications, buyer clarity, and sustainable online
              growth.
            </p>
          </div>
          <div className="rounded-2xl border border-stone-800 bg-stone-900/90 p-5">
            <h3 className="font-serif text-lg font-bold text-amber-400">
              Venzzio
            </h3>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-stone-300">
              Consumer-focused digital brand operations emphasizing practical
              merchandising, structured content, and dependable customer
              guidance.
            </p>
          </div>
          <div className="rounded-2xl border border-stone-800 bg-stone-900/90 p-5">
            <h3 className="font-serif text-lg font-bold text-amber-400">
              Proflimsa
            </h3>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed text-stone-300">
              Established business and operational management experience
              grounded in technical precision, accountability, and durable
              commercial trust.
            </p>
          </div>
        </div>
      </section>

      {/* Section 4 & 5: Founder Website Reference (SINGLE dofollow external link) + Direct Contact */}
      <div className="grid gap-6 md:grid-cols-2">
        <section className="rounded-3xl border border-stone-200 bg-white p-7 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <span className="block text-xs font-bold uppercase tracking-wider text-amber-800">
              Founder Website
            </span>
            <h2 className="font-serif text-xl font-bold text-stone-950">
              Explore the Founder&apos;s Digital Portfolio Beyond RecordShelfPlanner.com
            </h2>
            <p className="text-sm leading-relaxed text-stone-700">
              RecordShelfPlanner.com belongs to a wider family of specialized
              planning tools and independent research publications directed by
              Carlos Eden Lingan Borja. To review his full entrepreneurial
              background, published projects, and editorial philosophy, visit his
              official personal hub at{" "}
              <a
                href="https://charlielingan.com"
                className="font-semibold text-amber-900 underline decoration-amber-600 decoration-2 underline-offset-4 hover:text-stone-950"
              >
                charlielingan.com
              </a>
              .
            </p>
          </div>
          <p className="text-xs text-stone-500 border-t border-stone-100 pt-3">
            Independent publisher verification for {SITE_DOMAIN}.
          </p>
        </section>

        <section className="rounded-3xl border border-amber-300/70 bg-gradient-to-br from-amber-50 to-white p-7 flex flex-col justify-between space-y-4">
          <div className="space-y-3">
            <span className="block text-xs font-bold uppercase tracking-wider text-amber-800">
              Direct Contact
            </span>
            <h2 className="font-serif text-xl font-bold text-stone-950">
              Write to the Owner of RecordShelfPlanner.com About Measurements, Corrections &amp; Inquiries
            </h2>
            <p className="text-sm leading-relaxed text-stone-700">
              Whether you have a question about measuring double gatefold box
              sets, spotted an updated shelving bay dimension, or want to reach
              the publisher for an editorial correction or commercial inquiry,
              send an email directly to Carlos Eden Lingan Borja:
            </p>
          </div>
          <div>
            <a
              href="mailto:info@charlielingan.com"
              className="inline-flex w-full items-center justify-center rounded-full bg-stone-950 px-5 py-3 text-sm font-semibold text-amber-400 shadow-sm transition hover:bg-amber-600 hover:text-stone-950"
            >
              info@charlielingan.com
            </a>
          </div>
        </section>
      </div>
    </div>
  );
}
