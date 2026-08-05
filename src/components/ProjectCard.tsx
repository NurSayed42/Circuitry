import Image from "next/image";
import Link from "next/link";
import type { SanityProject } from "@/lib/sanity-projects";
import { urlFor } from "@/lib/sanityImage";
import CursorTarget from "@/components/CursorTarget";

const categoryLabel: Record<string, string> = {
  web: "WEB",
  mobile: "MOBILE",
  software: "SOFTWARE",
  ai: "AI",
};

export default function ProjectCard({ project }: { project: SanityProject }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="card card-hover group block overflow-hidden"
    >
      {project.screenshot && (
        <CursorTarget variant="play">
          <div className="relative aspect-video w-full overflow-hidden border-b border-line bg-paper-alt">
            <Image
              src={urlFor(project.screenshot).width(640).height(360).url()}
              alt={project.title}
              fill
              className="object-cover"
            />
          </div>
        </CursorTarget>
      )}
      <div className="p-6">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-blue-soft px-3 py-1 font-mono text-[11px] uppercase tracking-widest text-blue">
            {categoryLabel[project.category] ?? project.category}
          </span>
          <span className="font-mono text-[11px] uppercase tracking-wide text-ink-soft">
            {project.status}
          </span>
        </div>

        <h3 className="mt-4 font-display text-lg font-semibold text-ink transition-colors group-hover:text-blue">
          {project.title}
        </h3>
        {project.industry && (
          <p className="mt-1 font-mono text-[11px] uppercase tracking-widest text-ink-soft/70">
            {project.industry}
          </p>
        )}
        <p className="mt-2 text-sm leading-relaxed text-ink-soft">
          {project.problem || project.summary}
        </p>
        {project.outcome && (
          <p className="mt-2 font-mono text-sm text-amber">→ {project.outcome}</p>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          {project.stack?.slice(0, 3)?.map((t) => (
            <span key={t} className="font-mono text-sm text-ink-soft">
              {t}
              {" · "}
            </span>
          ))}
        </div>

        {project.storeLink && (
          <span className="mt-2 inline-block font-mono text-sm uppercase tracking-wide text-blue">
            View on App/Play Store →
          </span>
        )}

        {project.confidential && (
          <div className="mt-3 font-mono text-xs uppercase tracking-widest text-amber">
            Details limited — confidential client work
          </div>
        )}
      </div>
    </Link>
  );
}
