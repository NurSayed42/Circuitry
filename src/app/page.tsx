import Hero from "@/components/Hero";
import ServiceGrid from "@/components/ServiceGrid";
import ProcessSection from "@/components/ProcessSection";
import ProjectCard from "@/components/ProjectCard";
import Link from "next/link";
import { getProjects } from "@/lib/db";

export default function Home() {
  const featured = getProjects().filter((p) => p.featured).slice(0, 3);

  return (
    <>
      <Hero />
      <ServiceGrid />
      <ProcessSection />

      <section className="mx-auto max-w-6xl px-6 py-24">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-lg">
            <div className="font-mono text-[11px] uppercase tracking-widest text-blue">
              Selected work
            </div>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-ink">
              Systems we've actually shipped.
            </h2>
          </div>
          <Link
            href="/work"
            className="font-mono text-[13px] uppercase tracking-wide text-blue hover:underline"
          >
            View all work →
          </Link>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {featured.map((p) => (
            <ProjectCard key={p.id} project={p} />
          ))}
        </div>
      </section>

      <section className="border-t border-line bg-navy py-20 text-paper">
        <div className="mx-auto max-w-6xl px-6 text-center">
          <h2 className="font-display text-3xl font-semibold tracking-tight md:text-4xl">
            Have a web, mobile, or AI system to build?
          </h2>
          <p className="mx-auto mt-4 max-w-md text-paper/65">
            Tell us the scope. We'll tell you honestly what it takes to ship it.
          </p>
          <Link
            href="/contact"
            className="mt-8 inline-block rounded-full bg-blue px-7 py-3 font-mono text-[13px] uppercase tracking-wide text-white transition hover:bg-blue-soft hover:text-ink"
          >
            Start a project
          </Link>
        </div>
      </section>
    </>
  );
}
