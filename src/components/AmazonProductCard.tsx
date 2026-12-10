"use client";

import { getCatalogForCluster, type AmazonProductItem } from "@/lib/amazon";
import AmazonButton from "./AmazonButton";

interface AmazonProductCardProps {
  cluster: string;
  productFocus?: string;
  item?: AmazonProductItem;
}

export default function AmazonProductCard({
  cluster,
  productFocus,
  item,
}: AmazonProductCardProps) {
  const catalog = getCatalogForCluster(cluster);
  const chosen = item || catalog[0];

  const queryUS = productFocus ? `${productFocus} vinyl record` : chosen.queryUS;
  const queryES = chosen.queryES;

  return (
    <aside className="my-8 rounded-2xl border border-amber-200/90 bg-gradient-to-br from-amber-50/80 via-white to-stone-50 p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
        <span className="inline-flex items-center rounded-full bg-amber-100 px-3 py-1 text-xs font-semibold tracking-wide text-amber-900">
          {chosen.badge}
        </span>
        <span className="text-xs text-stone-500">
          Affiliate Link · Measured Vinyl Spec Pick
        </span>
      </div>
      <h3 className="text-lg font-bold text-stone-900 font-serif">
        {chosen.title}
      </h3>
      <p className="mt-1.5 text-sm text-stone-600 leading-relaxed">
        {chosen.subtitle}
      </p>
      <ul className="mt-4 space-y-1.5 text-sm text-stone-700">
        {chosen.specs.map((spec) => (
          <li key={spec} className="flex items-start gap-2">
            <span className="text-amber-700 font-bold mt-0.5">✓</span>
            <span>{spec}</span>
          </li>
        ))}
      </ul>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <AmazonButton
          queryUS={queryUS}
          queryES={queryES}
          label={chosen.ctaLabel}
        />
        <span className="text-xs text-stone-500">
          Auto-routes to Amazon.com (US) or Amazon.es (Spain/EU)
        </span>
      </div>
    </aside>
  );
}
