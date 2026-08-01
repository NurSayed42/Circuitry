import Link from "next/link";
import { site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-navy text-paper">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 md:grid-cols-[1.3fr_1fr_1fr]">
          <div>
            <div className="font-display text-lg font-semibold">{site.name}</div>
            <p className="mt-3 max-w-xs text-sm text-paper/60">{site.tagline}</p>
          </div>

          <div>
            <div className="font-mono text-[11px] uppercase tracking-widest text-paper/40">
              Sitemap
            </div>
            <div className="mt-3 flex flex-col gap-2 text-sm text-paper/70">
              <Link href="/work">Work</Link>
              <Link href="/about">About</Link>
              <Link href="/contact">Contact</Link>
            </div>
          </div>

          <div>
            <div className="font-mono text-[11px] uppercase tracking-widest text-paper/40">
              Contact
            </div>
            <div className="mt-3 flex flex-col gap-2 text-sm text-paper/70">
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <span>{site.phone}</span>
              <span>{site.location}</span>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-paper/10 pt-6 text-xs text-paper/40 md:flex-row md:items-center md:justify-between">
          <span>© {new Date().getFullYear()} {site.name}. All systems operational.</span>
          <Link href="/admin" className="hover:text-paper/70">
            Studio login
          </Link>
        </div>
      </div>
    </footer>
  );
}
