import Link from "next/link";
import { site, services } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-dark-band text-dark-band-ink">
      <div className="mx-auto max-w-6xl px-6 py-14">
        <div className="grid gap-10 sm:grid-cols-2 md:grid-cols-[1.1fr_0.8fr_1fr_0.8fr_1fr]">
          <div>
            <div className="font-display text-lg font-semibold">{site.name}</div>
            <p className="mt-3 max-w-xs text-sm text-dark-band-ink-soft">{site.tagline}</p>
          </div>

          <div>
            <div className="font-mono text-[12px] uppercase tracking-widest text-dark-band-ink-soft">
              Company
            </div>
            <div className="mt-3 flex flex-col gap-2 text-sm text-dark-band-ink-soft">
              <Link href="/about" className="transition hover:text-dark-band-ink">About</Link>
              <Link href="/contact" className="transition hover:text-dark-band-ink">Contact</Link>
            </div>
          </div>

          <div>
            <div className="font-mono text-[12px] uppercase tracking-widest text-dark-band-ink-soft">
              Services
            </div>
            <div className="mt-3 flex flex-col gap-2 text-sm text-dark-band-ink-soft">
              {services.map((s) => (
                <Link key={s.key} href="/services" className="transition hover:text-dark-band-ink">
                  {s.title}
                </Link>
              ))}
            </div>
          </div>

          <div>
            <div className="font-mono text-[12px] uppercase tracking-widest text-dark-band-ink-soft">
              Work
            </div>
            <div className="mt-3 flex flex-col gap-2 text-sm text-dark-band-ink-soft">
              <Link href="/work" className="transition hover:text-dark-band-ink">View All Work</Link>
            </div>
          </div>

          <div>
            <div className="font-mono text-[12px] uppercase tracking-widest text-dark-band-ink-soft">
              Contact
            </div>
            <div className="mt-3 flex flex-col gap-2 text-sm text-dark-band-ink-soft">
              <a href={`mailto:${site.email}`} className="transition hover:text-dark-band-ink">{site.email}</a>
              <span>{site.location}</span>
            </div>
          </div>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 font-mono text-xs text-dark-band-ink-soft">
          Built with Next.js, Spring Boot, React Native & OpenAI
        </div>

        <div className="mt-6 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-dark-band-ink-soft sm:flex-row sm:items-center sm:justify-between">
          <span>© {new Date().getFullYear()} {site.name}. Building reliable software for modern businesses.</span>
          <span>Business-first software engineering. Built in Bangladesh.</span>
        </div>
      </div>
    </footer>
  );
}
