import type { Metadata } from "next";
import {
  OWNER_EMAIL,
  OWNER_LOCATION,
  OWNER_NAME,
  SITE_DOMAIN,
  SITE_URL,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Legal Notice",
  description: `Legal ownership and publisher identification for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/legal-notice/` },
};

export default function LegalNoticePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-6 text-sm leading-relaxed text-stone-700">
      <h1 className="font-serif text-3xl font-bold text-stone-950">
        Legal Notice
      </h1>
      <div className="rounded-2xl border border-stone-200 bg-white p-6 space-y-2">
        <p>
          <strong>Website:</strong> {SITE_DOMAIN} ({SITE_URL})
        </p>
        <p>
          <strong>Owner &amp; Publisher:</strong> {OWNER_NAME}
        </p>
        <p>
          <strong>Domicile:</strong> {OWNER_LOCATION}
        </p>
        <p>
          <strong>Contact Email:</strong>{" "}
          <a href={`mailto:${OWNER_EMAIL}`} className="underline text-amber-900">
            {OWNER_EMAIL}
          </a>
        </p>
      </div>
      <p>
        {SITE_DOMAIN} is an independent editorial publication providing
        empirical vinyl record shelf space calculators, collection organization
        guides, and consumer comparisons of record storage furniture, carrying
        cases, dividers, and archival sleeves.
      </p>
    </div>
  );
}
