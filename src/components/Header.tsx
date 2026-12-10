"use client";

import Link from "next/link";
import { useState } from "react";
import { CLUSTERS, SITE_DOMAIN } from "@/lib/site";
import { openChat } from "@/lib/chat-constants";

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[#faf8f4]/92 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link
          href="/"
          className="flex items-center gap-2.5 text-stone-900 group"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-stone-900 text-amber-400 font-bold text-sm shadow-sm transition group-hover:scale-105">
            LP
          </span>
          <div className="leading-tight">
            <span className="block font-serif text-base font-bold tracking-tight text-stone-900">
              {SITE_DOMAIN}
            </span>
            <span className="block text-[11px] font-medium text-stone-500">
              Empirical Vinyl Shelf Calculator
            </span>
          </div>
        </Link>

        <nav className="hidden lg:flex items-center gap-5 text-sm font-medium text-stone-700">
          <Link href="/#calculator" className="hover:text-amber-800 transition">
            Calculator
          </Link>
          <Link
            href="/vinyl-storage-furniture-shelving/"
            className="hover:text-amber-800 transition"
          >
            Shelving
          </Link>
          <Link
            href="/record-carrying-cases-crates/"
            className="hover:text-amber-800 transition"
          >
            Crates &amp; Cases
          </Link>
          <Link
            href="/vinyl-record-dividers-organization/"
            className="hover:text-amber-800 transition"
          >
            Dividers
          </Link>
          <Link
            href="/outer-record-sleeves-gatefold/"
            className="hover:text-amber-800 transition"
          >
            Outer Sleeves
          </Link>
          <Link
            href="/anti-static-inner-sleeves/"
            className="hover:text-amber-800 transition"
          >
            Inner Sleeves
          </Link>
          <Link href="/about/" className="hover:text-amber-800 transition">
            Methodology
          </Link>
          <button
            type="button"
            onClick={() => openChat()}
            className="rounded-full bg-stone-900 px-3.5 py-1.5 text-xs font-semibold text-amber-300 shadow-sm transition hover:bg-stone-800 cursor-pointer"
          >
            Ask Shelf AI
          </button>
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((v) => !v)}
          aria-label="Toggle navigation menu"
          className="lg:hidden rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-800"
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
      </div>

      {menuOpen && (
        <div className="lg:hidden border-t border-stone-200 bg-white px-4 py-4 space-y-2">
          <Link
            href="/#calculator"
            onClick={() => setMenuOpen(false)}
            className="block rounded-lg px-3 py-2 text-sm font-semibold text-amber-800 bg-amber-50"
          >
            Sample-Based Shelf Calculator
          </Link>
          {CLUSTERS.map((c) => (
            <Link
              key={c.slug}
              href={`/${c.slug}/`}
              onClick={() => setMenuOpen(false)}
              className="block rounded-lg px-3 py-2 text-sm text-stone-700 hover:bg-stone-100"
            >
              {c.icon} {c.shortName}
            </Link>
          ))}
          <div className="pt-2 border-t border-stone-100 flex items-center gap-3">
            <Link
              href="/about/"
              onClick={() => setMenuOpen(false)}
              className="text-sm text-stone-600 px-3 py-1.5"
            >
              About &amp; Methodology
            </Link>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                openChat();
              }}
              className="rounded-full bg-stone-900 px-4 py-1.5 text-xs font-semibold text-amber-300"
            >
              Ask Shelf AI
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
