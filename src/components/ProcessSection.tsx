import Reveal from "@/components/Reveal";

const steps = [
  {
    tag: "01",
    heading: "Discovery",
    description: "We learn your business and map what the system actually needs to do.",
  },
  {
    tag: "02",
    heading: "Planning",
    description: "Scope, milestones, and dates get fixed before any code is written.",
  },
  {
    tag: "03",
    heading: "Design",
    description: "Wireframes and technical design, reviewed with you before we build.",
  },
  {
    tag: "04",
    heading: "Development",
    description: "Web, mobile, and AI workflows built under one consistent codebase.",
  },
  {
    tag: "05",
    heading: "Quality Assurance",
    description: "Automated testing and security checks, reviewed live in sprint demos.",
  },
  {
    tag: "06",
    heading: "Deployment",
    description: "We ship to production and hand over full source code and documentation.",
  },
  {
    tag: "07",
    heading: "Warranty",
    description: "A 30–90 day warranty window covers fixes after launch at no extra cost.",
  },
  {
    tag: "08",
    heading: "Maintenance",
    description: "Ongoing support plans for teams who want us to keep looking after the system.",
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="bg-neutral-50 py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="max-w-2xl">
            <div className="font-mono text-[12px] uppercase tracking-widest text-blue">
              Our Process
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
              A mature, 8-step process from discovery to long-term support.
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
