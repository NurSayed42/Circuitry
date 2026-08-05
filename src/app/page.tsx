import Hero from "@/components/Hero";
import ServicesShowcase from "@/components/ServicesShowcase";
import SolutionsWeBuild from "@/components/SolutionsWeBuild";
import WhyChooseUs from "@/components/WhyChooseUs";
import EngineeringStandards from "@/components/EngineeringStandards";
import IndustriesSection from "@/components/IndustriesSection";
import TechnologiesSection from "@/components/TechnologiesSection";
import ProcessSection from "@/components/ProcessSection";
import WhatYouReceive from "@/components/WhatYouReceive";
import MeetTheTeam from "@/components/MeetTheTeam";
import PartnerSection from "@/components/PartnerSection";
import ProjectCard from "@/components/ProjectCard";
import FaqSection from "@/components/FaqSection";
import FinalCta from "@/components/FinalCta";
import Reveal from "@/components/Reveal";
import Link from "next/link";
import { Lock } from "lucide-react";
import { getFeaturedProjects } from "@/lib/sanity-projects";

export default async function Home() {
  const featured = await getFeaturedProjects(3);

  return (
    <>
      <Hero />

      <ServicesShowcase />

      <SolutionsWeBuild />

      <WhyChooseUs />

      <EngineeringStandards />

      <section className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-lg">
              <div className="font-mono text-[12px] uppercase tracking-widest text-blue">
                Featured Work
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink">
                Systems we&apos;ve actually shipped.
              </h2>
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
          <Reveal>
            <div className="card mx-auto max-w-xl p-10 text-center md:p-14">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-blue-soft text-blue">
                <Lock className="h-5 w-5" strokeWidth={1.7} />
              </div>
              <h3 className="mt-4 font-display text-xl font-semibold text-ink">
                Selected Internal &amp; Client Projects
              </h3>
              <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-ink-soft">
                Most of our work is covered by client NDAs. Get in touch and we&apos;ll
                walk you through case studies relevant to your industry.
              </p>
              <Link
                href="/start-a-project"
                className="mt-6 inline-block font-mono text-[13px] uppercase tracking-wide text-blue hover:underline"
              >
                Discuss Your Project →
              </Link>
            </div>
          </Reveal>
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

      <IndustriesSection />

      <TechnologiesSection />

      <ProcessSection />

      <WhatYouReceive />

      <MeetTheTeam />

      <PartnerSection />

      <FaqSection />

      <FinalCta />
    </>
  );
}
