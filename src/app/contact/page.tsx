import type { Metadata } from "next";
import {
  OWNER_EMAIL,
  OWNER_LOCATION,
  OWNER_NAME,
  SITE_DOMAIN,
  SITE_URL,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description: `Contact the editorial and measurement team at ${SITE_DOMAIN}.`,
  alternates: { canonical: `${SITE_URL}/contact/` },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 space-y-6 text-sm leading-relaxed text-stone-700">
      <h1 className="font-serif text-3xl font-bold text-stone-950">
        Contact {SITE_DOMAIN}
      </h1>
      <p>
        Have a question about measuring a mixed collection of single LPs and
        double gatefolds, spotted a furniture dimension update, or need to reach
        the site owner regarding legal or privacy matters?
      </p>
      <div className="rounded-2xl border border-stone-200 bg-white p-6 space-y-2">
        <p>
          <strong>Site Owner:</strong> {OWNER_NAME}
        </p>
        <p>
          <strong>Location:</strong> {OWNER_LOCATION}
        </p>
        <p>
          <strong>Email:</strong>{" "}
          <a href={`mailto:${OWNER_EMAIL}`} className="font-semibold text-amber-900 underline">
            {OWNER_EMAIL}
          </a>
        </p>
      </div>
      <p>
        For instant help sizing your vinyl shelf bays or choosing outer and
        inner sleeves, you can also open the <strong>Vinyl Shelf AI</strong>{" "}
        assistant in the bottom-right corner of any page.
      </p>
    </div>
  );
}
