"use client";

import { useEffect, useState } from "react";
import {
  buildAmazonSearchUrl,
  detectUserAmazonRegion,
  type AmazonStoreRegion,
} from "@/lib/amazon";

interface AmazonButtonProps {
  queryUS: string;
  queryES: string;
  label?: string;
  className?: string;
}

export default function AmazonButton({
  queryUS,
  queryES,
  label = "Check Price on Amazon",
  className = "",
}: AmazonButtonProps) {
  const [region, setRegion] = useState<AmazonStoreRegion>("US");

  useEffect(() => {
    setRegion(detectUserAmazonRegion());
  }, []);

  const href = buildAmazonSearchUrl(queryUS, queryES, region);

  return (
    <a
      href={href}
      target="_blank"
      rel="nofollow sponsored"
      className={
        className ||
        "inline-flex items-center justify-center gap-2 rounded-lg bg-amber-700 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-amber-800 focus:outline-none focus:ring-2 focus:ring-amber-600 focus:ring-offset-2"
      }
    >
      <span>{label}</span>
      <span className="text-xs opacity-85">({region === "ES" ? "Amazon.es" : "Amazon.com"})</span>
      <span aria-hidden="true">→</span>
    </a>
  );
}
