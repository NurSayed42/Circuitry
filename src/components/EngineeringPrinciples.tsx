import { Handshake, Layers, Lock, MessageSquareText, Notebook, Target } from "lucide-react";
import Reveal from "@/components/Reveal";

const principles = [
  {
    title: "Business Before Technology",
    description: "We start with what your business actually needs, not with the tech stack that's trendy.",
    icon: Target,
  },
  {
    title: "Maintainable Architecture",
    description: "Code built to be understood and extended by whoever maintains it next — including future you.",
    icon: Layers,
  },
  {
    title: "Security by Default",
    description: "Authentication and data protection built in from the first commit, not bolted on later.",
    icon: Lock,
  },
  {
    title: "Documentation Matters",
    description: "Every system ships with documentation your team can actually use.",
    icon: Notebook,
  },
  {
    title: "Direct Communication",
    description: "You talk to the engineers building your system — not an account manager relaying messages.",
    icon: MessageSquareText,
  },
  {
    title: "Long-Term Partnership",
    description: "A project isn't done at deployment — it's done when it's running reliably in production.",
    icon: Handshake,
  },
];

export default function EngineeringPrinciples() {
  return (
    <section className="bg-neutral-50 py-16 md:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="max-w-xl">
            <div className="font-mono text-[12px] uppercase tracking-widest text-blue">
              Our Engineering Principles
            </div>
          </div>
        </Reveal>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-3">
          {principles.map((p, i) => (
            <Reveal key={p.title} delay={i * 0.06}>
              <div className="h-full rounded-2xl border border-zinc-200 bg-white p-6">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-soft text-blue">
                  <p.icon className="h-5 w-5" strokeWidth={1.7} />
                </div>
                <h3 className="mt-4 font-display text-base font-semibold text-zinc-900">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-600">{p.description}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
