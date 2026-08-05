"use client";

import Link from "next/link";
import { useState } from "react";
import { site } from "@/lib/site";
import CursorTarget from "@/components/CursorTarget";

const links = [
  { href: "/services", label: "Services" },
  { href: "/work", label: "Work" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-paper/90 backdrop-blur">
      <div className="mx-auto flex h-[var(--header-h)] max-w-6xl items-center justify-between px-6">
        <CursorTarget variant="link">
          <Link href="/">
            <span className="font-display text-lg font-bold tracking-tight text-ink transition-colors duration-300 hover:text-blue">
              {site.name}
            </span>
          </Link>
        </CursorTarget>

        <nav className="hidden items-center gap-10 md:flex">
          {links.map((l) => (
            <CursorTarget key={l.href} variant="link">
              <Link
                href={l.href}
                className="group relative block py-2 font-mono text-[14px] uppercase tracking-wide"
              >
                <span className="block h-4.5 overflow-hidden">
                  <span className="flex flex-col transition-transform duration-300 ease-out group-hover:-translate-y-1/2">
                    <span className="block leading-4.5 text-ink-soft">{l.label}</span>
                    <span className="block leading-4.5 text-ink">{l.label}</span>
                  </span>
                </span>
              </Link>
            </CursorTarget>
          ))}
          <CursorTarget variant="link">
            <Link
              href="/start-a-project"
              className="rounded-full border border-line px-5 py-2.5 font-mono text-[14px] uppercase tracking-wide text-ink transition-all duration-300 ease-out hover:-translate-y-0.5 hover:border-blue hover:text-blue"
            >
              Discuss Your Project
            </Link>
          </CursorTarget>
        </nav>

        <button
          className="md:hidden"
          aria-label="Toggle menu"
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          <div className="space-y-1.5">
            <span className="block h-0.5 w-6 bg-ink" />
            <span className="block h-0.5 w-6 bg-ink" />
          </div>
        </button>
      </div>

      {open && (
        <nav className="flex flex-col gap-1 border-t border-line bg-paper px-3 py-4 md:hidden">
          {links.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={() => setOpen(false)}
              className="py-2 font-mono text-sm uppercase tracking-wide text-ink-soft transition-colors duration-300 hover:text-ink"
            >
              {l.label}
            </Link>
          ))}
          <Link
            href="/start-a-project"
            onClick={() => setOpen(false)}
            className="mt-2 rounded-full border border-line px-5 py-2 text-center font-mono text-[14px] uppercase tracking-wide text-ink transition-all duration-300 hover:-translate-y-0.5 hover:border-blue hover:text-blue"
          >
            Discuss Your Project
          </Link>
        </nav>
      )}
    </header>
  );
}
