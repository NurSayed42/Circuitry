import {
  Bot,
  Building2,
  Code2,
  FileText,
  GraduationCap,
  Globe,
  LifeBuoy,
  Rocket,
  ShieldCheck,
  Smartphone,
} from "lucide-react";
import { techIcons, fallbackTechIcon } from "@/lib/techIcons";
import { projectDeliverables, type services } from "@/lib/site";
import Reveal from "@/components/Reveal";
import ScenarioAccordion from "@/components/ScenarioAccordion";

type Service = (typeof services)[number];

const icons: Record<string, typeof Building2> = {
  enterprise: Building2,
  web: Globe,
  mobile: Smartphone,
  ai: Bot,
};

const deliverableIcons = [Code2, FileText, Rocket, GraduationCap, ShieldCheck, LifeBuoy];

export default function SolutionDetail({ service, index }: { service: Service; index: number }) {
  const Icon = icons[service.key];
  const alt = index % 2 === 1;

  return (
    <section
      id={service.key}
      className={`scroll-mt-24 py-16 md:py-20 ${alt ? "bg-neutral-50" : "bg-white"}`}
    >
      <div className="mx-auto max-w-5xl px-6">
        <Reveal>
          <div className="flex items-start gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-soft text-blue">
              <Icon className="h-5.5 w-5.5" strokeWidth={1.7} />
            </div>
            <div>
              <h2 className="font-display text-2xl font-bold tracking-tight text-zinc-900 md:text-3xl">
                {service.title}
              </h2>
              <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-600 md:text-base">
                {service.description}
              </p>
            </div>
          </div>
        </Reveal>

        <div className="mt-10 grid gap-8 md:grid-cols-2">
          <Reveal delay={0.05}>
            <div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-blue">
                What We Build
              </div>
              <ul className="mt-3 flex flex-col gap-2.5">
                {service.whatWeBuild.map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm font-medium text-zinc-900">
                    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-blue" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>

          <Reveal delay={0.1}>
            <div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-blue">
                Common Use Cases
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {service.commonUseCases.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-full border border-zinc-200 bg-white px-3 py-1 font-mono text-[11px] uppercase tracking-wide text-zinc-600"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.12}>
          <div className="mt-8">
            <div className="font-mono text-[11px] uppercase tracking-widest text-blue">Technologies</div>
            <div className="mt-3 flex flex-wrap gap-2">
              {service.stack.map((t) => {
                const TechIcon = techIcons[t.name] ?? fallbackTechIcon;
                return (
                  <span
                    key={t.name}
                    className="inline-flex items-center gap-1.5 rounded-md border border-zinc-200 bg-white px-2.5 py-1 text-sm text-zinc-700"
                  >
                    <TechIcon className="h-4 w-4 shrink-0" />
                    {t.name}
                  </span>
                );
              })}
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.15}>
          <div className="mt-8">
            <ScenarioAccordion scenarios={service.cases} />
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="mt-8 border-t border-zinc-200 pt-6">
            <div className="font-mono text-[11px] uppercase tracking-widest text-zinc-500">
              Included In Every Project
            </div>
            <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3 md:grid-cols-6">
              {projectDeliverables.map((d, i) => {
                const DIcon = deliverableIcons[i];
                return (
                  <div key={d} className="flex items-center gap-2">
                    <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-soft text-blue">
                      <DIcon className="h-3 w-3" strokeWidth={2} />
                    </span>
                    <span className="text-xs font-medium text-zinc-700">{d}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
