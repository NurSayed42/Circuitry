import { getProjectBySlug, getProjectSlugs } from "@/lib/sanity-projects";
import { notFound } from "next/navigation";
import Link from "next/link";

export async function generateStaticParams() {
  return getProjectSlugs();
}

export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return notFound();

  return (
    <article className="mx-auto max-w-3xl px-6 py-20">
      <Link href="/work" className="font-mono text-[13px] uppercase tracking-wide text-blue">
        ← All work
      </Link>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        <span className="rounded-full bg-blue-soft px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-blue">
          {project.category}
        </span>
        <span className="font-mono text-[12px] uppercase tracking-wide text-ink-soft">
          {project.status}
        </span>
        {project.industry && (
          <span className="font-mono text-[12px] uppercase tracking-wide text-ink-soft/70">
            · {project.industry}
          </span>
        )}
      </div>

      <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-ink md:text-4xl">
        {project.title}
      </h1>

      {project.confidential && (
        <div className="mt-6 rounded-lg border border-amber/40 bg-amber-soft px-4 py-3 font-mono text-[13px] text-ink">
          Client details withheld under confidentiality. Scope-level description only —
          no internal business logic. Full technical scope available on request.
        </div>
      )}

      {project.problem && (
        <div className="mt-8">
          <div className="font-mono text-[12px] uppercase tracking-widest text-ink-soft">
            Challenge
          </div>
          <p className="mt-3 text-base leading-relaxed text-ink-soft">{project.problem}</p>
        </div>
      )}

      <div className="mt-8">
        <div className="font-mono text-[12px] uppercase tracking-widest text-ink-soft">
          Solution
        </div>
        <p className="mt-3 text-base leading-relaxed text-ink-soft">{project.description}</p>
      </div>

      {project.outcome && (
        <div className="mt-8 rounded-lg border border-amber/30 bg-amber-soft px-4 py-3">
          <div className="font-mono text-[12px] uppercase tracking-widest text-amber">
            Business Result
          </div>
          <p className="mt-2 text-sm leading-relaxed text-ink">{project.outcome}</p>
        </div>
      )}

      <div className="mt-8 border-t border-line pt-6">
        <div className="font-mono text-[12px] uppercase tracking-widest text-ink-soft">
          Technology
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.stack?.map((t) => (
            <span
              key={t}
              className="rounded-full border border-line px-3 py-1 font-mono text-[13px] text-ink-soft"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      {project.storeLink && (
        <a
          href={project.storeLink}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-8 inline-block rounded-full border border-line px-5 py-2 font-mono text-[13px] uppercase tracking-wide text-ink hover:border-blue hover:text-blue"
        >
          View on App Store / Play Store →
        </a>
      )}

      <div className="card mt-12 p-6">
        <p className="text-sm text-ink-soft">Building something similar?</p>
        <Link href="/start-a-project" className="mt-2 inline-block font-display text-lg font-semibold text-blue">
          Let&apos;s talk about your project →
        </Link>
      </div>
    </article>
  );
}
