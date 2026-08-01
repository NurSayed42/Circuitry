import { getProjectBySlug, getProjects } from "@/lib/db";
import { notFound } from "next/navigation";
import Link from "next/link";

export async function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export default async function ProjectDetail({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return notFound();

  return (
    <article className="mx-auto max-w-3xl px-6 py-20">
      <Link href="/work" className="font-mono text-[12px] uppercase tracking-wide text-blue">
        ← All work
      </Link>

      <div className="mt-6 flex items-center gap-3">
        <span className="rounded-full bg-blue-soft px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-blue">
          {project.category}
        </span>
        <span className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">
          {project.status}
        </span>
      </div>

      <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-ink md:text-4xl">
        {project.title}
      </h1>

      <p className="mt-6 text-base leading-relaxed text-ink-soft">{project.description}</p>

      {project.confidential && (
        <div className="mt-6 rounded-lg border border-amber/40 bg-amber-soft px-4 py-3 font-mono text-[12px] text-ink">
          Client details withheld under confidentiality. Full technical scope available on request.
        </div>
      )}

      <div className="mt-8 border-t border-line pt-6">
        <div className="font-mono text-[11px] uppercase tracking-widest text-ink-soft">
          Stack
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {project.stack.map((t) => (
            <span
              key={t}
              className="rounded-full border border-line px-3 py-1 font-mono text-[12px] text-ink-soft"
            >
              {t}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-12 rounded-xl border border-line bg-paper-raised p-6">
        <p className="text-sm text-ink-soft">Building something similar?</p>
        <Link href="/contact" className="mt-2 inline-block font-display text-lg font-semibold text-blue">
          Let's talk about your project →
        </Link>
      </div>
    </article>
  );
}
