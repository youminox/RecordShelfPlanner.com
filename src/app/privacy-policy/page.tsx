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
  title: "Privacy Policy",
  description: `Privacy Policy for ${SITE_DOMAIN}, operated by ${OWNER_NAME}.`,
  alternates: { canonical: `${SITE_URL}/privacy-policy/` },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-6 text-sm leading-relaxed text-stone-700">
      <h1 className="font-serif text-3xl font-bold text-stone-950">
        Privacy Policy
      </h1>
      <p className="text-xs text-stone-500">
        Effective date: {LAST_DATA_VERIFIED_LABEL}
      </p>
      <p>
        {SITE_DOMAIN} is owned and operated by <strong>{OWNER_NAME}</strong>,
        domiciled in <strong>{OWNER_LOCATION}</strong>, contact email{" "}
        <a href={`mailto:${OWNER_EMAIL}`} className="underline text-amber-900">
          {OWNER_EMAIL}
        </a>
        . This Privacy Policy explains how information is collected and used
        when you visit {SITE_DOMAIN}.
      </p>
      <h2 className="font-serif text-xl font-bold text-stone-950">
        1. Calculator Inputs &amp; Local Storage
      </h2>
      <p>
        Sample measurements entered into our interactive Vinyl Record Shelf
        Calculator run directly in your browser. If you use our optional online
        AI Shelf Assistant, your anonymous session identifier and chat messages
        are stored securely in Supabase to provide continuity and improve
        support quality. Please do not share sensitive personal or financial
        information in the chat widget.
      </p>
      <h2 className="font-serif text-xl font-bold text-stone-950">
        2. Advertising (Google AdSense) &amp; Affiliate Cookies
      </h2>
      <p>
        We use Google AdSense to display advertisements and participate in the
        Amazon Associates Program (Amazon.com and Amazon.es). Third-party
        vendors, including Google and Amazon, may use cookies to serve ads or
        track qualifying affiliate referrals based on your visits to this and
        other websites. You can manage personalized advertising preferences via
        Google Ad Settings.
      </p>
      <h2 className="font-serif text-xl font-bold text-stone-950">
        3. Data Inquiries &amp; Deletion Requests
      </h2>
      <p>
        To request access to or deletion of any chat log associated with your
        visitor ID, email{" "}
        <a href={`mailto:${OWNER_EMAIL}`} className="underline text-amber-900">
          {OWNER_EMAIL}
        </a>
        .
      </p>
    </div>
  );
}
