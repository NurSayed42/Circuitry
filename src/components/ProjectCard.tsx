import Link from "next/link";
import type { Project } from "@/lib/db";

const categoryLabel: Record<string, string> = {
  web: "WEB",
  mobile: "MOBILE",
  software: "SOFTWARE",
  ai: "AI",
};

export default function ProjectCard({ project }: { project: Project }) {
  return (
    <Link
      href={`/work/${project.slug}`}
      className="group block rounded-xl border border-line bg-paper-raised p-6 transition hover:border-blue"
    >
      <div className="flex items-center justify-between">
        <span className="rounded-full bg-blue-soft px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-blue">
          {categoryLabel[project.category] ?? project.category}
        </span>
        <span className="font-mono text-[10px] uppercase tracking-wide text-ink-soft">
          {project.status}
        </span>
      </div>
      <h3 className="mt-4 font-display text-lg font-semibold text-ink group-hover:text-blue">
        {project.title}
      </h3>
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">{project.summary}</p>
      <div className="mt-4 flex flex-wrap gap-2">
        {project.stack.slice(0, 3).map((t) => (
          <span key={t} className="font-mono text-[11px] text-ink-soft">
            {t}
            {" · "}
          </span>
        ))}
      </div>
      {project.confidential && (
        <div className="mt-3 font-mono text-[10px] uppercase tracking-widest text-amber">
          Details limited — confidential client work
        </div>
      )}
    </Link>
  );
}
