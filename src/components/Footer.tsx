import Link from "next/link";
import {
  CLUSTERS,
  OWNER_EMAIL,
  OWNER_LOCATION,
  OWNER_NAME,
  SITE_DOMAIN,
} from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-stone-950 text-stone-300">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 md:grid-cols-3">
          <div>
            <Link href="/" className="inline-flex items-center gap-2 text-white">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-amber-500 text-stone-950 font-bold text-xs">
                LP
              </span>
              <span className="font-serif text-lg font-bold">{SITE_DOMAIN}</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-stone-400">
              Empirical vinyl record shelf planning built around real measured
              samples of your sleeved single LPs, double gatefolds, and future
              buying pace—never generic averages.
            </p>
            <p className="mt-4 text-xs text-stone-500 leading-relaxed">
              Amazon Associates Disclosure: As an Amazon Associate,{" "}
              {SITE_DOMAIN} earns from qualifying purchases made through links
              to Amazon.com and Amazon.es.
            </p>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              Vinyl Storage Hubs
            </h2>
            <ul className="mt-3 grid grid-cols-1 gap-2 text-sm">
              {CLUSTERS.map((cluster) => (
                <li key={cluster.slug}>
                  <Link
                    href={`/${cluster.slug}/`}
                    className="text-stone-300 hover:text-amber-300 transition"
                  >
                    {cluster.shortName}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xs font-semibold uppercase tracking-wider text-amber-400">
              Editorial &amp; Legal
            </h2>
            <ul className="mt-3 space-y-2 text-sm">
              <li>
                <Link href="/about/" className="hover:text-amber-300 transition">
                  About Us &amp; Testing Methodology
                </Link>
              </li>
              <li>
                <Link
                  href="/amazon-affiliate-disclosure/"
                  className="hover:text-amber-300 transition"
                >
                  Amazon Affiliate Disclosure
                </Link>
              </li>
              <li>
                <Link
                  href="/privacy-policy/"
                  className="hover:text-amber-300 transition"
                >
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link
                  href="/terms-of-service/"
                  className="hover:text-amber-300 transition"
                >
                  Terms of Service
                </Link>
              </li>
              <li>
                <Link
                  href="/legal-notice/"
                  className="hover:text-amber-300 transition"
                >
                  Legal Notice
                </Link>
              </li>
              <li>
                <Link
                  href="/contact/"
                  className="hover:text-amber-300 transition"
                >
                  Contact
                </Link>
              </li>
            </ul>
            <p className="mt-5 text-xs text-stone-500">
              Published by {OWNER_NAME} · {OWNER_LOCATION} ·{" "}
              <a
                href={`mailto:${OWNER_EMAIL}`}
                className="underline hover:text-stone-300"
              >
                {OWNER_EMAIL}
              </a>
            </p>
          </div>
        </div>

        <div className="mt-10 border-t border-stone-800 pt-6 flex flex-wrap items-center justify-between gap-4 text-xs text-stone-500">
          <p>
            © {new Date().getFullYear()} {SITE_DOMAIN} — Owned by {OWNER_NAME}.
            All rights reserved.
          </p>
          <p>
            <a
              href="/sitemap-index.xml"
              className="hover:text-stone-300 transition"
            >
              XML Sitemap Index
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
