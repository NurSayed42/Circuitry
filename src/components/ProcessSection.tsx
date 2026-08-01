import Reveal from "@/components/Reveal";

const steps = [
  {
    stage: "DISCOVER",
    title: "Discovery & Scoping",
    description: "A short intro call. We map the real requirement — no commitment either way.",
  },
  {
    stage: "PROPOSE",
    title: "Architecture & Proposal",
    description: "We decide the tech stack and hand back a timeline and a fixed quote.",
  },
  {
    stage: "BUILD",
    title: "Build & Weekly Check-ins",
    description: "Sprints, with direct communication with the person actually building it — not an account-manager relay.",
  },
  {
    stage: "SUPPORT",
    title: "Deploy & Support",
    description: "Launched to real infrastructure, with a defined support window — 30 days included.",
  },
];

export default function ProcessSection() {
  return (
    <section className="bg-paper-alt py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="mb-12 max-w-lg">
            <div className="font-mono text-[11px] uppercase tracking-widest text-blue">
              How it runs
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink">
              A pipeline, not a favor.
            </h2>
          </div>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-4">
          {steps.map((s, i) => (
            <Reveal key={s.stage} delay={i * 0.08}>
              <div className="card h-full p-6">
                <div className="flex h-8 w-8 items-center justify-center rounded-full bg-blue-soft font-mono text-[11px] font-semibold text-blue">
                  {i + 1}
                </div>
                <div className="mt-3 font-mono text-[11px] tracking-widest text-amber">{s.stage}</div>
                <h3 className="mt-1 font-display text-lg font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
