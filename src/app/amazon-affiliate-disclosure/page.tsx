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
  title: "Amazon Affiliate Disclosure",
  description: `Official Amazon Associates affiliate disclosure for ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/amazon-affiliate-disclosure/` },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-6 text-sm leading-relaxed text-stone-700">
      <h1 className="font-serif text-3xl font-bold text-stone-950">
        Amazon Affiliate Disclosure
      </h1>
      <p className="text-xs text-stone-500">
        Last updated: {LAST_DATA_VERIFIED_LABEL}
      </p>
      <p>
        <strong>As an Amazon Associate, {SITE_DOMAIN} earns from qualifying purchases.</strong>
      </p>
      <p>
        {SITE_DOMAIN}, owned and operated by <strong>{OWNER_NAME}</strong>{" "}
        (domiciled in {OWNER_LOCATION}; contact:{" "}
        <a href={`mailto:${OWNER_EMAIL}`} className="underline text-amber-900">
          {OWNER_EMAIL}
        </a>
        ), participates in the Amazon Services LLC Associates Program (United
        States, <code>amazon.com</code>) and the Amazon EU Associates Programme
        (Spain, <code>amazon.es</code>), affiliate advertising programs designed
        to provide a means for sites to earn advertising fees by advertising and
        linking to Amazon properties.
      </p>
      <p>
        When you click a product button or contextual recommendation card on
        this website—marked with <code>rel=&quot;nofollow sponsored&quot;</code>—and
        complete a purchase on Amazon, we may receive a small referral
        commission at <strong>zero additional cost to you</strong>. Product
        prices, stock availability, and shipping terms are set exclusively by
        Amazon and third-party sellers and may change at any time.
      </p>
      <p>
        Our editorial evaluations of vinyl shelving furniture, carrying cases,
        record dividers, outer sleeves, and anti-static inner sleeves are based
        on measured dimensions, load specifications, and archival collector
        usability. Affiliate relationships never dictate our rankings or
        calculations.
      </p>
    </div>
  );
}
