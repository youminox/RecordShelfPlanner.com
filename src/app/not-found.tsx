import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-20 text-center">
      <p className="text-xs font-bold uppercase tracking-wider text-amber-800">
        404 — Page Not Found
      </p>
      <h1 className="mt-2 font-serif text-3xl font-bold text-stone-950">
        We couldn&apos;t find that vinyl storage guide
      </h1>
      <p className="mt-3 text-sm text-stone-600">
        Return to our Empirical Vinyl Record Shelf Calculator or explore one of
        our 8 storage hubs.
      </p>
      <div className="mt-6">
        <Link
          href="/"
          className="inline-flex rounded-lg bg-stone-900 px-5 py-2.5 text-sm font-semibold text-amber-300 hover:bg-stone-800 transition"
        >
          Back to RecordShelfPlanner.com →
        </Link>
      </div>
    </div>
  );
}
