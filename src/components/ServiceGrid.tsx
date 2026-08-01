import { services } from "@/lib/site";

export default function ServiceGrid() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-24">
      <div className="mb-12 max-w-lg">
        <div className="font-mono text-[11px] uppercase tracking-widest text-blue">
          What we build
        </div>
        <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink">
          Four surfaces, one engineering team.
        </h2>
      </div>

      <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-2">
        {services.map((s) => (
          <div key={s.key} className="bg-paper-raised p-8 transition hover:bg-blue-soft/40">
            <div className="flex items-baseline justify-between">
              <span className="font-mono text-[11px] uppercase tracking-widest text-ink-soft">
                MODULE: {s.label}
              </span>
            </div>
            <h3 className="mt-4 font-display text-xl font-semibold text-ink">{s.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.description}</p>
            <div className="mt-5 flex flex-wrap gap-2">
              {s.stack.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-ink-soft"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
