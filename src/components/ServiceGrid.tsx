import { services } from "@/lib/site";
import Reveal from "@/components/Reveal";

export default function ServiceGrid() {
  return (
    <section id="services" className="mx-auto max-w-6xl px-6 py-24">
      <Reveal>
        <div className="mb-12 max-w-lg">
          <div className="font-mono text-[11px] uppercase tracking-widest text-blue">
            What we build
          </div>
          <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink">
            Our Services
          </h2>
        </div>
      </Reveal>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s, i) => (
          <Reveal key={s.key} delay={i * 0.06}>
            <div className="card card-hover h-full p-8">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-blue-soft font-mono text-[12px] font-semibold text-blue">
                {String(i + 1).padStart(2, "0")}
              </div>
              <div className="mt-4 font-mono text-[11px] uppercase tracking-widest text-ink-soft">
                MODULE: {s.label}
              </div>
              <h3 className="mt-2 font-display text-xl font-semibold text-ink">{s.title}</h3>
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
          </Reveal>
        ))}
      </div>
    </section>
  );
}
