import Hero from "@/components/Hero";
import ServicesShowcase from "@/components/ServicesShowcase";
import WhyChooseUs from "@/components/WhyChooseUs";
import EngineeringApproach from "@/components/EngineeringApproach";
import TechnologiesSection from "@/components/TechnologiesSection";
import ProcessSection from "@/components/ProcessSection";
import ProjectCard from "@/components/ProjectCard";
import FaqSection from "@/components/FaqSection";
import FinalCta from "@/components/FinalCta";
import Reveal from "@/components/Reveal";
import Link from "next/link";
import { Database, Monitor, Server } from "lucide-react";
import { services } from "@/lib/site";
import { getFeaturedProjects } from "@/lib/sanity-projects";

const engagementDeliverables = [
  "Complete Source Code",
  "Technical Documentation",
  "30–90 Day Warranty",
  "Maintenance Options",
];

// Shown only when Sanity has zero featured projects. Grounded in the real
// problem/solution content from `services[].cases` — not fabricated client
// work — so we never claim a delivery that didn't happen.
const webService = services.find((s) => s.key === "web")!;
const aiService = services.find((s) => s.key === "ai")!;
const enterpriseService = services.find((s) => s.key === "enterprise")!;

const scenarios = [
  {
    title: "B2B Client Portal",
    industry: "B2B SaaS",
    overview:
      "A concurrent-login B2B portal architecture, designed so backend performance doesn't degrade as traffic grows.",
    stack: webService.stack.slice(0, 3).map((s) => s.name),
  },
  {
    title: "AI Support Assistant",
    industry: "Healthcare & Support Teams",
    overview:
      "An AI assistant trained on internal documentation to resolve repetitive support questions automatically.",
    stack: aiService.stack.slice(0, 3).map((s) => s.name),
  },
  {
    title: "High-Availability Commerce Backend",
    industry: "E-commerce & High-Traffic Platforms",
    overview: "A load-tested backend architecture built to stay online through peak-traffic spikes.",
    stack: enterpriseService.stack.slice(0, 3).map((s) => s.name),
  },
];

function ArchitecturePreview() {
  const layers = [
    { label: "Client", icon: Monitor },
    { label: "Service", icon: Server },
    { label: "Data", icon: Database },
  ];
  return (
    <div className="mt-4 flex items-center gap-2 rounded-xl border border-line bg-paper-alt px-3 py-3">
      {layers.map((l, i) => (
        <div key={l.label} className="flex items-center gap-2">
          <div className="flex flex-col items-center gap-1">
            <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-soft text-blue">
              <l.icon className="h-4 w-4" strokeWidth={1.7} />
            </span>
            <span className="font-mono text-[10px] uppercase tracking-wide text-ink-soft/70">
              {l.label}
            </span>
          </div>
          {i < layers.length - 1 && <span className="text-ink-soft/40">→</span>}
        </div>
      ))}
    </div>
  );
}

export default async function Home() {
  const featured = await getFeaturedProjects(3);

  return (
    <>
      <Hero />

      <ServicesShowcase />

      <section className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-lg">
              <div className="font-mono text-[12px] uppercase tracking-widest text-blue">
                Featured Systems
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink">
                {featured.length === 0
                  ? "The kind of systems we build."
                  : "Systems we've actually shipped."}
              </h2>
              {featured.length === 0 && (
                <p className="mt-2 text-sm text-ink-soft">
                  Representative engineering scenarios — specific client work is under NDA.
                </p>
              )}
            </div>
            <Link
              href="/work"
              className="font-mono text-[14px] uppercase tracking-wide text-blue hover:underline"
            >
              View all work →
            </Link>
          </div>
        </Reveal>

        {featured.length === 0 ? (
          <div className="grid gap-6 md:grid-cols-3">
            {scenarios.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.08}>
                <Link href="/work" className="card card-hover block h-full p-6">
                  <span className="rounded-full bg-blue-soft px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-blue">
                    {s.industry}
                  </span>

                  <h3 className="mt-4 font-display text-lg font-semibold text-ink">{s.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.overview}</p>

                  <ArchitecturePreview />

                  <div className="mt-4 flex flex-wrap gap-x-1 gap-y-1">
                    {s.stack.map((t, ti) => (
                      <span key={t} className="font-mono text-sm text-ink-soft">
                        {t}
                        {ti < s.stack.length - 1 && " · "}
                      </span>
                    ))}
                  </div>

                  <span className="mt-4 inline-block font-mono text-[13px] uppercase tracking-wide text-blue hover:underline">
                    View Case Study →
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        ) : (
          <div className="grid gap-6 md:grid-cols-3">
            {featured.map((p, i) => (
              <Reveal key={p._id} delay={i * 0.08}>
                <ProjectCard project={p} />
              </Reveal>
            ))}
          </div>
        )}
      </section>

      <WhyChooseUs
        eyebrow="Why Businesses Choose Us"
        heading="Built to earn trust, not just close deals."
        deliverables={engagementDeliverables}
      />

      <EngineeringApproach />

      <TechnologiesSection categorized />

      <ProcessSection />

      <FaqSection />

      <FinalCta />
    </>
  );
}
