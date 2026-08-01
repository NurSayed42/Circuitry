import { site } from "@/lib/site";

const team = [
  {
    role: "Founder & Full-Stack / AI Engineer",
    focus: "Architecture, backend systems (Spring Boot), AI integration, delivery.",
  },
  {
    role: "Frontend & Mobile Engineer",
    focus: "Web UI, Android/iOS apps.",
  },
  {
    role: "Backend / QA Engineer",
    focus: "APIs, database design, testing & deployment.",
  },
];

export default function AboutPage() {
  return (
    <section className="mx-auto max-w-4xl px-6 py-20">
      <div className="font-mono text-[11px] uppercase tracking-widest text-blue">About</div>
      <h1 className="mt-3 font-display text-4xl font-semibold tracking-tight text-ink">
        A small team that ships whole systems.
      </h1>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-soft">
        {site.name} is a lean development studio based in {site.location}. We take
        a project from architecture through to a deployed website, mobile app, or
        piece of software — and the AI features that genuinely belong in it,
        rather than bolted on for a pitch deck.
      </p>

      <div className="mt-14">
        <div className="font-mono text-[11px] uppercase tracking-widest text-ink-soft">
          The team
        </div>
        <div className="mt-6 grid gap-6 md:grid-cols-3">
          {team.map((m) => (
            <div key={m.role} className="rounded-xl border border-line bg-paper-raised p-6">
              <h3 className="font-display text-base font-semibold text-ink">{m.role}</h3>
              <p className="mt-2 text-sm text-ink-soft">{m.focus}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-14 rounded-xl border border-line bg-navy p-8 text-paper">
        <div className="font-mono text-[11px] uppercase tracking-widest text-paper/50">
          How we work
        </div>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-paper/75">
          Every engagement starts with an honest scoping conversation — what's
          actually achievable in the timeline and budget, not a padded feature
          list. We'd rather deliver a tight MVP that works than an ambitious
          spec that stalls.
        </p>
      </div>
    </section>
  );
}
