import Reveal from "@/components/Reveal";

const steps = [
  {
    tag: "01",
    heading: "Discovery",
    description: "We learn your business and lock scope and milestones before any code is written.",
  },
  {
    tag: "02",
    heading: "Planning",
    description: "Technical design and wireframes, reviewed with you before development starts.",
  },
  {
    tag: "03",
    heading: "Build",
    description: "Web, mobile, and AI workflows built under one codebase, with testing and security checks in every sprint.",
  },
  {
    tag: "04",
    heading: "Launch & Support",
    description: "We ship to production with full documentation, a 30–90 day warranty, and optional ongoing maintenance.",
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="bg-neutral-50 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="max-w-2xl">
            <div className="font-mono text-[12px] uppercase tracking-widest text-blue">
              Delivery Process
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
              How a client engagement actually runs.
            </h2>
            <p className="mt-4 text-zinc-600">
              A structured approach that takes your web, mobile, and AI vision from
              discovery to production, then keeps it running.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4 md:gap-6">
          {steps.map((s, i) => (
            <Reveal key={s.tag} delay={i * 0.08}>
              <div className="h-full rounded-2xl border border-zinc-200 bg-zinc-50/80 p-6 transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-lg">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-soft font-mono text-xs font-bold text-blue ring-4 ring-blue-soft/50">
                  {s.tag}
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-zinc-900">
                  {s.heading}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{s.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
