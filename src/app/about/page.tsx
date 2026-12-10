import type { Metadata } from "next";
import Link from "next/link";
import {
  LAST_DATA_VERIFIED_LABEL,
  OWNER_EMAIL,
  OWNER_LOCATION,
  OWNER_NAME,
  SITE_DOMAIN,
  SITE_URL,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "About Us & Empirical Measurement Methodology",
  description: `How ${SITE_DOMAIN} measures sleeved single and double gatefold vinyl samples and evaluates storage furniture, crates, dividers, and sleeves.`,
  alternates: { canonical: `${SITE_URL}/about/` },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-8">
      <header>
        <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
          E-E-A-T · Editorial &amp; Testing Standard
        </p>
        <h1 className="mt-2 font-serif text-3xl font-bold text-stone-950 sm:text-4xl">
          About {SITE_DOMAIN} &amp; How We Research Products
        </h1>
        <p className="mt-3 text-sm text-stone-600">
          Last methodology review: {LAST_DATA_VERIFIED_LABEL}
        </p>
      </header>

      <section className="space-y-4 text-sm leading-relaxed text-stone-700">
        <h2 className="font-serif text-2xl font-bold text-stone-950">
          Why We Built an Empirical Sample-Based Calculator
        </h2>
        <p>
          Most vinyl storage guides repeat a single generic claim—&ldquo;one
          shelf cube holds 60 to 70 records.&rdquo; In real collections, that
          assumption breaks immediately. Thin 1970s single LPs without outer
          sleeves average roughly 0.17 inches per album, whereas modern 180g
          double gatefold pressings stored in 4 mil outer sleeves with
          anti-static rice-paper inners can exceed 0.33 inches per album.
        </p>
        <p>
          {SITE_DOMAIN} replaces guesswork with empirical sampling: measure 10
          to 25 sleeved albums straight off your own shelf, enter that width
          alongside your collection size and planned monthly purchases, and
          calculate exact linear inches, bay counts, divider allowances, and
          structural weight loads.
        </p>
      </section>

      <section className="space-y-4 text-sm leading-relaxed text-stone-700">
        <h2 className="font-serif text-2xl font-bold text-stone-950">
          How We Research &amp; Evaluate Products
        </h2>
        <ul className="list-disc pl-5 space-y-2">
          <li>
            <strong>Verified Internal Clearances:</strong> We check internal bay
            height and depth against 12.75-inch to 13.0-inch outer-sleeved
            gatefold jackets and protruding A–Z divider tabs.
          </li>
          <li>
            <strong>Load &amp; Deflection Math:</strong> Because vinyl averages
            26 to 38 pounds per linear foot, we evaluate panel thickness,
            vertical partition spacing, backstop stability, and floor load
            distribution.
          </li>
          <li>
            <strong>Archival Material Safety:</strong> Outer and inner sleeves
            are evaluated on mil thickness, seam durability, static dissipation,
            and acid-free archival polymers (BOPP, CPP, LDPE, and HDPE rice
            paper).
          </li>
          <li>
            <strong>Editorial Independence:</strong> Our comparisons are
            monetized via the Amazon Associates program (Amazon.com and
            Amazon.es) and Google AdSense without accepting paid placements
            from manufacturers.
          </li>
        </ul>
      </section>

      <section className="rounded-2xl border border-stone-200 bg-white p-6 text-sm text-stone-700">
        <h2 className="font-serif text-xl font-bold text-stone-950">
          Publisher &amp; Ownership
        </h2>
        <p className="mt-2">
          {SITE_DOMAIN} is independently owned and published by{" "}
          <strong>{OWNER_NAME}</strong>, domiciled in{" "}
          <strong>{OWNER_LOCATION}</strong>. For editorial corrections,
          measurement feedback, or legal inquiries, contact{" "}
          <a href={`mailto:${OWNER_EMAIL}`} className="font-semibold text-amber-900 underline">
            {OWNER_EMAIL}
          </a>
          .
        </p>
        <p className="mt-3">
          <Link href="/#calculator" className="font-semibold text-amber-900 underline">
            Return to the Empirical Vinyl Shelf Calculator →
          </Link>
        </p>
      </section>
    </div>
  );
}
