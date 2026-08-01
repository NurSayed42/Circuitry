import Hero from "@/components/Hero";
import ServiceGrid from "@/components/ServiceGrid";
import ProcessSection from "@/components/ProcessSection";
import ProjectCard from "@/components/ProjectCard";
import CtaBand from "@/components/CtaBand";
import Reveal from "@/components/Reveal";
import Link from "next/link";
import { getFeaturedProjects } from "@/lib/sanity-projects";

export default async function Home() {
  const featured = await getFeaturedProjects(3);

  return (
    <>
      <Hero />

      <CtaBand heading="Know roughly what you need? Let's scope it." />

      <ServiceGrid />

      <CtaBand heading="Need one of these, or all five under one team?" />

      <ProcessSection />

      <section className="mx-auto max-w-6xl px-6 py-24">
        <Reveal>
          <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-lg">
              <div className="font-mono text-[11px] uppercase tracking-widest text-blue">
                Case Studies
              </div>
              <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink">
                Systems we&apos;ve actually shipped.
              </h2>
            </div>
            <Link
              href="/work"
              className="font-mono text-[13px] uppercase tracking-wide text-blue hover:underline"
            >
              View all work →
            </Link>
          </div>
        </Reveal>

        {featured.length === 0 ? (
          <p className="text-ink-soft">Case studies are being added — check back shortly.</p>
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

      <CtaBand heading="Like what you see? Let's talk about yours." />

      <section className="bg-dark-band py-20 text-dark-band-ink">
        <Reveal className="mx-auto max-w-6xl px-6 text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
            Have a web, mobile, or AI system to build?
          </h2>
          <p className="mx-auto mt-4 max-w-md text-dark-band-ink-soft">
            Tell us the scope. We&apos;ll tell you honestly what it takes to ship it.
          </p>
          <Link
            href="/contact"
            className="btn-primary mt-8 inline-block px-7 py-3 font-mono text-[13px] uppercase tracking-wide transition hover:opacity-90"
          >
            Start a Project
          </Link>
        </Reveal>
      </section>
    </>
  );
}
