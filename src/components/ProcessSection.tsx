const steps = [
  {
    stage: "DISCOVER",
    title: "Scope & architecture",
    description: "We map the real requirement, pick the right stack, and scope an MVP that's actually shippable.",
  },
  {
    stage: "BUILD",
    title: "Design & development",
    description: "Backend, frontend, and mobile move in parallel against a shared API contract — no surprises at integration time.",
  },
  {
    stage: "SHIP",
    title: "Test & deploy",
    description: "Deployed to real infrastructure, not a local demo — with monitoring and a handover doc.",
  },
  {
    stage: "SUPPORT",
    title: "Maintain & extend",
    description: "Bug fixes, new features, and scaling support after launch — on retainer or as-needed.",
  },
];

export default function ProcessSection() {
  return (
    <section className="border-y border-line bg-paper-raised">
      <div className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-12 max-w-lg">
          <div className="font-mono text-[11px] uppercase tracking-widest text-blue">
            How it runs
          </div>
          <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink">
            A pipeline, not a favor.
          </h2>
        </div>

        <div className="grid gap-8 md:grid-cols-4">
          {steps.map((s, i) => (
            <div key={s.stage} className="relative">
              <div className="font-mono text-[11px] tracking-widest text-amber">{s.stage}</div>
              <h3 className="mt-2 font-display text-lg font-semibold text-ink">{s.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.description}</p>
              {i < steps.length - 1 && (
                <div className="mt-6 hidden h-px w-full bg-line md:block" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
