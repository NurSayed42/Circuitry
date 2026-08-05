import Link from "next/link";
import { Check } from "lucide-react";
import Reveal from "@/components/Reveal";

const groups = [
  {
    title: "Code Quality",
    items: ["Clean Architecture", "Code Reviews", "Git-based Workflow"],
  },
  {
    title: "Security",
    items: ["Secure Authentication", "Automated Testing", "CI/CD Ready"],
  },
  {
    title: "Delivery",
    items: ["API Documentation", "Cloud Deployment", "Knowledge Transfer"],
  },
];

export default function EngineeringStandards({ condensed = false }: { condensed?: boolean }) {
  if (condensed) {
    return (
      <section className="bg-neutral-50 py-14">
        <div className="mx-auto max-w-6xl px-6">
          <Reveal>
            <div className="flex flex-col gap-6 rounded-2xl border border-zinc-200 bg-white p-6 md:flex-row md:items-center md:justify-between md:p-8">
              <div>
                <div className="font-mono text-[12px] uppercase tracking-widest text-blue">
                  Engineering Standards
                </div>
                <p className="mt-2 max-w-lg text-sm text-zinc-600">
                  Every service follows the same standard — {groups.map((g) => g.title).join(", ")}.
                </p>
              </div>
              <Link
                href="/#engineering-standards"
                className="shrink-0 font-mono text-[13px] uppercase tracking-wide text-blue hover:underline"
              >
                See full engineering standards →
              </Link>
            </div>
          </Reveal>
        </div>
      </section>
    );
  }

  return (
    <section id="engineering-standards" className="bg-neutral-50 py-20 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <div className="max-w-xl">
            <div className="font-mono text-[12px] uppercase tracking-widest text-blue">
              Engineering Standards
            </div>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-zinc-900 md:text-4xl">
              Built the way serious engineering teams expect.
            </h2>
            <p className="mt-4 text-zinc-600">
              The same practices your own engineers — or your clients&apos; — would
              look for, on every project we ship.
            </p>
          </div>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {groups.map((g, gi) => (
            <Reveal key={g.title} delay={gi * 0.1}>
              <div className="h-full rounded-2xl border border-zinc-200 bg-white p-6">
                <div className="font-mono text-[12px] uppercase tracking-widest text-zinc-500">
                  {g.title}
                </div>
                <div className="mt-4 flex flex-col gap-3">
                  {g.items.map((item) => (
                    <div key={item} className="flex items-center gap-2.5">
                      <span className="flex h-5.5 w-5.5 shrink-0 items-center justify-center rounded-full bg-blue-soft text-blue">
                        <Check className="h-3 w-3" strokeWidth={2.5} />
                      </span>
                      <span className="font-display text-sm font-medium text-zinc-900">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
