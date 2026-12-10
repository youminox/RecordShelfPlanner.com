import type { Metadata } from "next";
import {
  LAST_DATA_VERIFIED_LABEL,
  OWNER_EMAIL,
  OWNER_LOCATION,
  OWNER_NAME,
  SITE_DOMAIN,
  SITE_URL,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: `Terms of Service governing the use of ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/terms-of-service/` },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-6 text-sm leading-relaxed text-stone-700">
      <h1 className="font-serif text-3xl font-bold text-stone-950">
        Terms of Service
      </h1>
      <p className="text-xs text-stone-500">
        Effective date: {LAST_DATA_VERIFIED_LABEL}
      </p>
      <p>
        By accessing {SITE_DOMAIN}, operated by <strong>{OWNER_NAME}</strong>{" "}
        ({OWNER_LOCATION}, {OWNER_EMAIL}), you agree to these Terms of Service.
      </p>
      <h2 className="font-serif text-xl font-bold text-stone-950">
        1. Informational &amp; Planning Purpose
      </h2>
      <p>
        All shelf space estimates, weight load guidelines, and hardware
        comparisons on {SITE_DOMAIN} are provided for informational and planning
        purposes. Always verify exact furniture manufacturer load ratings, wall
        stud anchoring instructions, and floor structural capacity before
        loading heavy vinyl record collections.
      </p>
      <h2 className="font-serif text-xl font-bold text-stone-950">
        2. Intellectual Property
      </h2>
      <p>
        All original calculators, guides, comparison tables, and visual assets
        published on {SITE_DOMAIN} are the property of {OWNER_NAME} and may not
        be reproduced or scraped commercially without prior written consent.
      </p>
      <h2 className="font-serif text-xl font-bold text-stone-950">
        3. External Retail Links
      </h2>
      <p>
        {SITE_DOMAIN} links to third-party merchants including Amazon.com and
        Amazon.es. We are not responsible for merchant pricing, shipping,
        warranty coverage, or product availability.
      </p>
    </div>
  );
}
